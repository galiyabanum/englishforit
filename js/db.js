/* =========================================================
   English for Python — Relational data layer (Supabase)
   ---------------------------------------------------------
   Real authentication (Supabase Auth) + relational tables.

   Strategy: the DB is the source of truth. On page load we pull the
   current user's data and mirror it into localStorage in the SAME shapes
   the synchronous app already reads (iet_accounts, iet_classes,
   iet_progress_<id>, iet_vocab_<id>, iet_assignments, iet_recommendations).
   Every write goes to the DB *and* updates that local cache so the UI
   updates instantly.

   If Supabase isn't configured / the SDK didn't load, DB.enabled() is
   false and the app falls back to its old local-only behaviour.
   ========================================================= */
window.DB = {
  sb: null,
  ready: false,

  init() {
    const c = window.SUPABASE_CONFIG || {};
    if (!c.url || !c.anonKey || !window.supabase) return false;
    this.sb = window.supabase.createClient(c.url, c.anonKey, {
      auth: { persistSession: true, autoRefreshToken: true, storageKey: 'efp-auth' }
    });
    this.ready = true;
    return true;
  },

  enabled() { return this.ready && !!this.sb; },

  /* =======================================================
     AUTHENTICATION
     ======================================================= */
  async signUp({ name, email, password, role }) {
    const em = email.trim().toLowerCase();
    const { data, error } = await this.sb.auth.signUp({
      email: em, password, options: { data: { name: name.trim(), role } }
    });
    if (error) return { success: false, error: error.message };
    // With "Confirm email" OFF, sign-up returns a session immediately.
    // If it doesn't, try to sign in so the rest of the flow has a session.
    if (!data.session) {
      const { error: e2 } = await this.sb.auth.signInWithPassword({ email: em, password });
      if (e2) {
        return { success: false, error:
          'Account created, but the project still requires email confirmation. ' +
          'In Supabase → Authentication → Sign In / Providers → Email, turn OFF "Confirm email", then sign in.' };
      }
    }
    return { success: true, userId: data.user ? data.user.id : null };
  },

  async signIn(email, password) {
    const { data, error } = await this.sb.auth.signInWithPassword({
      email: email.trim().toLowerCase(), password
    });
    if (error) return { success: false, error: error.message };
    return { success: true, userId: data.user ? data.user.id : null };
  },

  async signOut() { try { await this.sb.auth.signOut(); } catch (_) {} },

  async currentSession() {
    const { data } = await this.sb.auth.getSession();
    return data ? data.session : null;
  },

  /* =======================================================
     MAPPERS  (DB row  ⇄  app shape)
     ======================================================= */
  _level(xp) { return xp >= 1000 ? 'advanced' : xp >= 400 ? 'intermediate' : 'beginner'; },

  _profileToUser(p, classId = null) {
    return {
      id: p.id, name: p.name || '', email: p.email || '', role: p.role,
      motto: p.motto || '', hobbies: p.hobbies || '', about: p.about || '',
      xp: p.xp || 0, streak: p.streak || 0, level: this._level(p.xp || 0),
      avatar: Utils.initials(p.name || ''), classId
    };
  },

  _assignmentToApp(a, studentIds = []) {
    return {
      id: a.id, teacherId: a.teacher_id, moduleId: a.module_id,
      unitIds: a.unit_ids || [], taskTypes: a.task_types || [], type: (a.task_types || [])[0],
      targetType: a.target_type, targetClassId: a.target_class_id,
      targetStudentIds: studentIds, deadline: a.deadline, instructions: a.instructions || '',
      createdAt: a.created_at
    };
  },

  _progressToApp(r) {
    return {
      moduleId: r.module_id, lessonId: r.lesson_id, taskId: r.task_id,
      score: r.score, isCorrect: r.is_correct, hintsUsed: r.hints_used,
      timeSpent: r.time_spent, xpAwarded: r.xp_awarded, completedAt: r.completed_at
    };
  },

  _vocabToApp(v) {
    return {
      id: v.id, word: v.word, definition_en: v.definition_en || '', translation_ru: v.translation_ru || '',
      example: v.example || '', source: v.source || '', moduleId: v.module_id || '', moduleName: v.module_name || '',
      masteryLevel: v.mastery_level || 0, reviewCount: v.review_count || 0,
      isFavorite: !!v.is_favorite, nextReviewDate: v.next_review_date, addedAt: v.added_at
    };
  },

  _recToApp(r) {
    return {
      id: r.id, teacherId: r.teacher_id, studentId: r.student_id,
      lessonId: r.lesson_id, lessonTitle: r.lesson_title, targetType: r.target_type,
      generatedText: r.text, editedText: r.text, status: r.status, createdAt: r.created_at
    };
  },

  /* helper: write straight to a localStorage key without re-triggering cloud push */
  _cache(key, value) { localStorage.setItem('iet_' + key, JSON.stringify(value)); },

  /* =======================================================
     BOOTSTRAP — pull everything for the logged-in user
     ======================================================= */
  async bootstrap() {
    if (!this.enabled()) return null;
    const session = await this.currentSession();
    if (!session) return null;
    const uid = session.user.id;

    const { data: prof, error } = await this.sb.from('profiles').select('*').eq('id', uid).single();
    if (error || !prof) { console.warn('No profile row yet', error); return null; }

    let me;
    if (prof.role === 'teacher') me = await this._loadTeacher(uid, prof);
    else                         me = await this._loadStudent(uid, prof);

    this._cache('session', { userId: uid, role: prof.role, loginAt: Date.now() });
    return me;
  },

  async _loadStudent(uid, prof) {
    // membership → my class
    const { data: mem } = await this.sb.from('class_members').select('class_id').eq('student_id', uid);
    const classIds = (mem || []).map(m => m.class_id);
    let classId = classIds[0] || null;

    // my class rows
    let classes = [];
    if (classIds.length) {
      const { data: cls } = await this.sb.from('classes').select('*').in('id', classIds);
      classes = (cls || []).map(c => ({
        id: c.id, teacherId: c.teacher_id, title: c.title, grade: c.grade,
        inviteCode: c.invite_code, students: [uid], createdAt: c.created_at
      }));
    }

    const me = this._profileToUser(prof, classId);

    // assignments addressed to me (RLS filters)
    const { data: asg } = await this.sb.from('assignments').select('*');
    const assignments = (asg || []).map(a => this._assignmentToApp(a));

    // my progress + vocab + recommendations
    const { data: prog } = await this.sb.from('progress').select('*').eq('student_id', uid);
    const { data: voc }  = await this.sb.from('vocabulary').select('*').eq('student_id', uid);
    const { data: rec }  = await this.sb.from('recommendations').select('*').eq('student_id', uid);

    this._cache('accounts', [me]);
    this._cache('classes', classes);
    this._cache('assignments', assignments);
    this._cache('progress_' + uid, (prog || []).map(r => this._progressToApp(r)));
    this._cache('vocab_' + uid, (voc || []).map(this._vocabToApp.bind(this)));
    this._cache('recommendations', (rec || []).map(this._recToApp.bind(this)));
    return me;
  },

  async _loadTeacher(uid, prof) {
    const me = this._profileToUser(prof);

    // my classes
    const { data: cls } = await this.sb.from('classes').select('*').eq('teacher_id', uid);
    const classes = cls || [];
    const classIds = classes.map(c => c.id);

    // members of my classes
    let members = [];
    if (classIds.length) {
      const { data: m } = await this.sb.from('class_members').select('*').in('class_id', classIds);
      members = m || [];
    }
    const studentIds = [...new Set(members.map(m => m.student_id))];

    // student profiles (RLS: teacher read)
    let students = [];
    if (studentIds.length) {
      const { data: sp } = await this.sb.from('profiles').select('*').in('id', studentIds);
      students = (sp || []).map(p => {
        const myMem = members.find(m => m.student_id === p.id);
        return this._profileToUser(p, myMem ? myMem.class_id : null);
      });
    }

    // app-shaped classes with student id arrays
    const appClasses = classes.map(c => ({
      id: c.id, teacherId: c.teacher_id, title: c.title, grade: c.grade, inviteCode: c.invite_code,
      students: members.filter(m => m.class_id === c.id).map(m => m.student_id), createdAt: c.created_at
    }));

    // my assignments + their per-student targets
    const { data: asg } = await this.sb.from('assignments').select('*').eq('teacher_id', uid);
    const assignmentRows = asg || [];
    let asgStudents = [];
    if (assignmentRows.length) {
      const { data: as } = await this.sb.from('assignment_students')
        .select('*').in('assignment_id', assignmentRows.map(a => a.id));
      asgStudents = as || [];
    }
    const assignments = assignmentRows.map(a =>
      this._assignmentToApp(a, asgStudents.filter(s => s.assignment_id === a.id).map(s => s.student_id)));

    // students' progress + vocab (for analytics)
    if (studentIds.length) {
      const { data: prog } = await this.sb.from('progress').select('*').in('student_id', studentIds);
      const { data: voc }  = await this.sb.from('vocabulary').select('*').in('student_id', studentIds);
      const byStudentP = {}, byStudentV = {};
      (prog || []).forEach(r => { (byStudentP[r.student_id] = byStudentP[r.student_id] || []).push(this._progressToApp(r)); });
      (voc  || []).forEach(v => { (byStudentV[v.student_id] = byStudentV[v.student_id] || []).push(this._vocabToApp(v)); });
      studentIds.forEach(sid => {
        this._cache('progress_' + sid, byStudentP[sid] || []);
        this._cache('vocab_' + sid, byStudentV[sid] || []);
      });
    }

    // my recommendations
    const { data: rec } = await this.sb.from('recommendations').select('*').eq('teacher_id', uid);

    this._cache('accounts', [me, ...students]);
    this._cache('classes', appClasses);
    this._cache('assignments', assignments);
    this._cache('recommendations', (rec || []).map(this._recToApp.bind(this)));
    return me;
  },

  /* =======================================================
     WRITES (DB + local cache)
     ======================================================= */
  async updateProfile(uid, fields) {
    const patch = {};
    ['name','email','motto','hobbies','about','xp','streak'].forEach(k => {
      if (fields[k] !== undefined) patch[k] = fields[k];
    });
    if (!Object.keys(patch).length) return;
    await this.sb.from('profiles').update(patch).eq('id', uid);
  },

  async addXP(uid, amount) {
    // read current xp from cache, bump, persist
    const accounts = JSON.parse(localStorage.getItem('iet_accounts') || '[]');
    const u = accounts.find(a => a.id === uid);
    const newXp = ((u && u.xp) || 0) + amount;
    await this.sb.from('profiles').update({ xp: newXp }).eq('id', uid);
    return newXp;
  },

  async createClass(teacherId, title, grade, inviteCode) {
    const { data, error } = await this.sb.from('classes')
      .insert({ teacher_id: teacherId, title: title.trim(), grade, invite_code: inviteCode })
      .select().single();
    if (error) throw error;
    return { id: data.id, teacherId, title: data.title, grade: data.grade,
             inviteCode: data.invite_code, students: [], createdAt: data.created_at };
  },

  async deleteClass(classId) {
    await this.sb.from('classes').delete().eq('id', classId);   // cascade removes members/assignments
  },

  async joinClassByCode(code) {
    const { data, error } = await this.sb.rpc('join_class_by_code', { p_code: code });
    if (error) throw error;
    return data;   // the class row
  },

  async leaveClass(classId, studentId) {
    await this.sb.from('class_members').delete().eq('class_id', classId).eq('student_id', studentId);
  },

  async addStudentByEmail(classId, email) {
    const { data, error } = await this.sb.rpc('add_student_by_email', { p_class: classId, p_email: email });
    if (error) throw error;
    return data;   // the student profile
  },

  async createAssignment(a) {
    const { data, error } = await this.sb.from('assignments').insert({
      teacher_id: a.teacherId, module_id: a.moduleId, unit_ids: a.unitIds || [],
      task_types: a.taskTypes || [], target_type: a.targetType,
      target_class_id: a.targetClassId || null, deadline: a.deadline || null,
      instructions: a.instructions || ''
    }).select().single();
    if (error) throw error;
    if (a.targetType === 'students' && (a.targetStudentIds || []).length) {
      await this.sb.from('assignment_students').insert(
        a.targetStudentIds.map(sid => ({ assignment_id: data.id, student_id: sid })));
    }
    return data.id;
  },

  async deleteAssignment(id) { await this.sb.from('assignments').delete().eq('id', id); },

  async recordProgress(studentId, r) {
    await this.sb.from('progress').insert({
      student_id: studentId, module_id: r.moduleId, lesson_id: r.lessonId, task_id: r.taskId,
      score: r.score, is_correct: r.isCorrect, hints_used: r.hintsUsed,
      time_spent: r.timeSpent, xp_awarded: r.xpAwarded
    });
  },

  async addVocab(studentId, item) {
    const row = {
      student_id: studentId, word: item.word, definition_en: item.definition_en,
      translation_ru: item.translation_ru, example: item.example, source: item.source,
      module_id: item.moduleId, module_name: item.moduleName,
      mastery_level: item.masteryLevel || 0, review_count: item.reviewCount || 0,
      is_favorite: !!item.isFavorite, next_review_date: item.nextReviewDate
    };
    if (item.id) row.id = item.id;   // keep the same id the UI already cached
    const { error } = await this.sb.from('vocabulary').insert(row);
    if (error) throw error;
    return item.id;
  },

  async removeVocab(id) { await this.sb.from('vocabulary').delete().eq('id', id); },

  async updateVocab(id, fields) {
    const patch = {};
    if (fields.masteryLevel  !== undefined) patch.mastery_level   = fields.masteryLevel;
    if (fields.reviewCount   !== undefined) patch.review_count    = fields.reviewCount;
    if (fields.isFavorite    !== undefined) patch.is_favorite     = fields.isFavorite;
    if (fields.nextReviewDate!== undefined) patch.next_review_date= fields.nextReviewDate;
    if (Object.keys(patch).length) await this.sb.from('vocabulary').update(patch).eq('id', id);
  },

  async saveRecommendation(rec) {
    // one recommendation per (teacher, student): upsert by deleting old then inserting
    await this.sb.from('recommendations').delete()
      .eq('teacher_id', rec.teacherId).eq('student_id', rec.studentId);
    const { data, error } = await this.sb.from('recommendations').insert({
      teacher_id: rec.teacherId, student_id: rec.studentId,
      lesson_id: rec.lessonId || null, lesson_title: rec.lessonTitle || null,
      target_type: rec.targetType || 'general', text: rec.editedText || rec.generatedText || '',
      status: rec.status || 'sent'
    }).select().single();
    if (error) throw error;
    return data.id;
  }
};
