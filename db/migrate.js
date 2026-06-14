#!/usr/bin/env node
/* =============================================================
   One-time migration: OLD project (kv_store) → NEW project
   (Supabase Auth + relational tables).

   Migrates these 5 accounts and ALL their data
   (profiles, classes, memberships, assignments, progress, vocabulary,
   recommendations). Safe to run more than once (it replaces, not duplicates).

   RUN:
     SUPABASE_SERVICE_KEY="<your service_role key>" node db/migrate.js

   Where to get the key:
     Supabase (NEW project) → Settings → API → "service_role" secret → Reveal → copy.
     (Keep it secret — it is NOT stored in any file.)
   ============================================================= */

const OLD_URL  = 'https://wxbqgakmbivnyiyrgauh.supabase.co';
const OLD_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind4YnFnYWttYml2bnlpeXJnYXVoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEyODAzMjgsImV4cCI6MjA5Njg1NjMyOH0.QJwq7WbotYqwGLC_6SlPtihBDcZpCEhiUOFk59xebXo';
const NEW_URL  = 'https://oracpbfcmrzylgfdstpj.supabase.co';
const WS       = 'default';
const PASSWORD = 'demo123';     // all five are demo-derived accounts
const EMAILS   = ['teacher@demo.com', 'student@demo.com', 'maria@demo.com', 'denis@demo.com', 'aysily@demo.com'];

const SVC = process.env.SUPABASE_SERVICE_KEY;
if (!SVC) {
  console.error('\n❌ Missing key. Run it like this:\n   SUPABASE_SERVICE_KEY="<service_role key>" node db/migrate.js\n');
  process.exit(1);
}

const oldH = { apikey: OLD_ANON, Authorization: 'Bearer ' + OLD_ANON };
const svcH = { apikey: SVC, Authorization: 'Bearer ' + SVC, 'Content-Type': 'application/json' };

/* ---------- helpers ---------- */
async function kv(key) {
  const url = `${OLD_URL}/rest/v1/kv_store?ws=eq.${WS}&k=eq.${encodeURIComponent('iet_' + key)}&select=v`;
  const r = await fetch(url, { headers: oldH });
  const rows = await r.json();
  return rows[0] ? rows[0].v : null;
}

async function adminFindUser(email) {
  for (let page = 1; page < 50; page++) {
    const r = await fetch(`${NEW_URL}/auth/v1/admin/users?page=${page}&per_page=200`, { headers: svcH });
    const j = await r.json();
    const users = j.users || [];
    const u = users.find(x => (x.email || '').toLowerCase() === email.toLowerCase());
    if (u) return u.id;
    if (users.length < 200) break;
  }
  return null;
}

async function adminCreateUser(email, name, role) {
  const r = await fetch(`${NEW_URL}/auth/v1/admin/users`, {
    method: 'POST', headers: svcH,
    body: JSON.stringify({ email, password: PASSWORD, email_confirm: true, user_metadata: { name, role } })
  });
  const j = await r.json();
  if (j.id) return j.id;
  const existing = await adminFindUser(email);
  if (existing) return existing;
  throw new Error(`create user "${email}" failed: ${JSON.stringify(j)}`);
}

async function rest(method, path, body, prefer) {
  const headers = { ...svcH };
  if (prefer) headers.Prefer = prefer;
  const r = await fetch(`${NEW_URL}/rest/v1/${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
  if (!r.ok && r.status !== 404) {
    const t = await r.text();
    throw new Error(`${method} ${path} → ${r.status} ${t.slice(0, 200)}`);
  }
  if (method === 'GET' || prefer === 'return=representation') { try { return await r.json(); } catch { return null; } }
  return null;
}

/* ---------- migration ---------- */
(async () => {
  console.log('→ Reading old data…');
  const accounts = (await kv('accounts')) || [];
  const classes  = (await kv('classes')) || [];
  const assignments = (await kv('assignments')) || [];
  const recommendations = (await kv('recommendations')) || [];

  const selected = accounts.filter(a => EMAILS.includes((a.email || '').toLowerCase()));
  if (!selected.length) { console.error('No matching accounts found in the old project.'); process.exit(1); }
  console.log(`→ ${selected.length} accounts to migrate:`, selected.map(a => a.email).join(', '));

  const idMap = {};   // oldUserId → newUserId
  const teacher = selected.find(a => a.role === 'teacher');

  // 1) Auth users + profiles
  for (const a of selected) {
    process.stdout.write(`   • ${a.name} <${a.email}> … `);
    const newId = await adminCreateUser(a.email.toLowerCase(), a.name, a.role);
    idMap[a.id] = newId;
    await rest('PATCH', `profiles?id=eq.${newId}`, {
      name: a.name, motto: a.motto || null, hobbies: a.hobbies || null, about: a.about || null,
      xp: a.xp || 0, streak: a.streak || 0
    });
    console.log('✓');
  }

  // 2) Classes (owned by the migrated teacher) — find-or-create by invite_code
  const classMap = {};   // oldClassId → newClassId
  if (teacher) {
    const myClasses = classes.filter(c => c.teacherId === teacher.id);
    for (const c of myClasses) {
      const found = await rest('GET', `classes?invite_code=eq.${encodeURIComponent(c.inviteCode)}&select=id`);
      let cid = found && found[0] ? found[0].id : null;
      if (!cid) {
        const ins = await rest('POST', 'classes', {
          teacher_id: idMap[teacher.id], title: c.title, grade: c.grade || null, invite_code: c.inviteCode
        }, 'return=representation');
        cid = ins[0].id;
      }
      classMap[c.id] = cid;
      console.log(`   • class "${c.title}" (${c.inviteCode}) ✓`);

      // memberships (only migrated students)
      for (const sid of (c.students || [])) {
        if (idMap[sid]) {
          await rest('POST', 'class_members', { class_id: cid, student_id: idMap[sid] },
            'resolution=ignore-duplicates,return=minimal');
        }
      }
    }
  }

  // 3) Assignments (+ per-student targets)
  if (teacher) {
    const myAsg = assignments.filter(a => a.teacherId === teacher.id);
    // clear any previous migration of this teacher's assignments
    await rest('DELETE', `assignments?teacher_id=eq.${idMap[teacher.id]}`, null, 'return=minimal');
    for (const a of myAsg) {
      const ins = await rest('POST', 'assignments', {
        teacher_id: idMap[teacher.id], module_id: a.moduleId, unit_ids: a.unitIds || [],
        task_types: a.taskTypes || [], target_type: a.targetType || 'all-classes',
        target_class_id: a.targetClassId ? (classMap[a.targetClassId] || null) : null,
        deadline: a.deadline || null, instructions: a.instructions || ''
      }, 'return=representation');
      const aid = ins[0].id;
      for (const sid of (a.targetStudentIds || [])) {
        if (idMap[sid]) await rest('POST', 'assignment_students', { assignment_id: aid, student_id: idMap[sid] }, 'return=minimal');
      }
    }
    console.log(`   • ${myAsg.length} assignment(s) ✓`);
  }

  // 4) Progress + Vocabulary per student (replace to stay idempotent)
  for (const a of selected) {
    const newId = idMap[a.id];
    const prog = (await kv('progress_' + a.id)) || [];
    const voc  = (await kv('vocab_' + a.id)) || [];
    await rest('DELETE', `progress?student_id=eq.${newId}`, null, 'return=minimal');
    await rest('DELETE', `vocabulary?student_id=eq.${newId}`, null, 'return=minimal');
    if (prog.length) {
      await rest('POST', 'progress', prog.map(r => ({
        student_id: newId, module_id: r.moduleId, lesson_id: r.lessonId, task_id: r.taskId,
        score: r.score, is_correct: r.isCorrect, hints_used: r.hintsUsed || 0,
        time_spent: r.timeSpent || 0, xp_awarded: r.xpAwarded || 0, completed_at: r.completedAt
      })), 'return=minimal');
    }
    if (voc.length) {
      await rest('POST', 'vocabulary', voc.map(v => ({
        student_id: newId, word: v.word, definition_en: v.definition_en, translation_ru: v.translation_ru,
        example: v.example, source: v.source, module_id: v.moduleId, module_name: v.moduleName,
        mastery_level: v.masteryLevel || 0, review_count: v.reviewCount || 0,
        is_favorite: !!v.isFavorite, next_review_date: v.nextReviewDate, added_at: v.addedAt
      })), 'return=minimal');
    }
    if (prog.length || voc.length) console.log(`   • ${a.name}: ${prog.length} progress, ${voc.length} words ✓`);
  }

  // 5) Recommendations
  if (teacher) {
    await rest('DELETE', `recommendations?teacher_id=eq.${idMap[teacher.id]}`, null, 'return=minimal');
    const myRecs = recommendations.filter(r => idMap[r.teacherId] && idMap[r.studentId]);
    if (myRecs.length) {
      await rest('POST', 'recommendations', myRecs.map(r => ({
        teacher_id: idMap[r.teacherId], student_id: idMap[r.studentId],
        lesson_id: r.lessonId || null, lesson_title: r.lessonTitle || null,
        target_type: r.targetType || 'general', text: r.editedText || r.generatedText || '',
        status: r.status || 'sent', created_at: r.createdAt
      })), 'return=minimal');
      console.log(`   • ${myRecs.length} recommendation(s) ✓`);
    }
  }

  console.log('\n✅ Migration complete. All five users can log in with password "' + PASSWORD + '".');
})().catch(e => { console.error('\n❌ Migration error:', e.message); process.exit(1); });
