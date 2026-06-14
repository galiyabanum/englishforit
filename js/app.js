/* =========================================================
   IT English Trainer — Application Entry Points v2
   ========================================================= */

/* =========================================================
   LOGIN PAGE
   ========================================================= */
function initLoginPage() {
  Auth.init();

  let selectedRole = 'student';

  document.querySelectorAll('.role-toggle').forEach(group => {
    group.querySelectorAll('.role-toggle-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('.role-toggle-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedRole = btn.dataset.role;
        // Class invite code field is only relevant for students
        const ccg = document.getElementById('reg-class-code-group');
        if (ccg) ccg.style.display = selectedRole === 'student' ? 'block' : 'none';
      });
    });
  });

  document.querySelectorAll('.demo-account-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('login-email').value = btn.dataset.email;
      document.getElementById('login-password').value = 'demo123';
      const role = btn.dataset.role;
      document.querySelectorAll('.role-toggle-btn').forEach(b => b.classList.toggle('active', b.dataset.role === role));
      selectedRole = role;
    });
  });

  document.getElementById('login-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email    = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    const errorEl  = document.getElementById('login-error');
    const btn      = e.target.querySelector('button[type=submit]');
    if (errorEl) errorEl.style.display = 'none';

    btn.disabled = true;
    btn.innerHTML = '<span class="loading-spinner" style="width:14px;height:14px;border-width:2px"></span> Signing in...';

    const result = await Auth.login(email, password);
    if (result.success) {
      Utils.toast(`Welcome back, ${result.user.name}! 👋`, 'success');
      setTimeout(() => { window.location.href = result.role === 'teacher' ? 'teacher.html' : 'student.html'; }, 600);
    } else {
      if (errorEl) { errorEl.textContent = result.error; errorEl.style.display = 'block'; }
      btn.disabled = false; btn.innerHTML = 'Sign In →';
    }
  });

  document.getElementById('register-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name     = document.getElementById('reg-name').value;
    const email    = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;
    const role     = document.querySelector('#register-section .role-toggle-btn.active')?.dataset.role || selectedRole;
    const code     = document.getElementById('reg-class-code')?.value;
    const errorEl  = document.getElementById('register-error');
    const btn      = e.target.querySelector('button[type=submit]');
    if (errorEl) errorEl.style.display = 'none';

    btn.disabled = true;
    btn.innerHTML = '<span class="loading-spinner" style="width:14px;height:14px;border-width:2px"></span> Creating…';

    const result = await Auth.register({ name, email, password, role, classCode: code });
    if (result.success) {
      Utils.toast('Account created!', 'success');
      window.location.href = role === 'teacher' ? 'teacher.html' : 'student.html';
    } else {
      if (errorEl) { errorEl.textContent = result.error; errorEl.style.display = 'block'; }
      btn.disabled = false; btn.innerHTML = 'Create Account →';
    }
  });

  document.getElementById('show-register')?.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('login-section').style.display = 'none';
    document.getElementById('register-section').style.display = 'block';
  });

  document.getElementById('show-login')?.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('login-section').style.display = 'block';
    document.getElementById('register-section').style.display = 'none';
  });
}

/* =========================================================
   STUDENT DASHBOARD
   ========================================================= */
function initStudentPage() {
  const user = Auth.requireAuth('student');
  if (!user) return;

  Utils.setText('#user-display-name', user.name);
  Utils.setText('#nav-user-name', user.name);
  document.querySelectorAll('.user-avatar').forEach(el => { el.textContent = Utils.initials(user.name); });
  Utils.setText('#welcome-name', user.name.split(' ')[0]);
  Utils.setText('#streak-count', user.streak || 0);

  // XP bar with game levels
  const xp = user.xp || 0;
  const lvlInfo = getGameLevel(xp);
  const xpInLevel = xp - lvlInfo.min;
  const xpForLevel = lvlInfo.next ? (lvlInfo.next - lvlInfo.min) : 1;
  const xpPct = lvlInfo.next ? Utils.clamp(Math.round((xpInLevel / xpForLevel) * 100), 0, 100) : 100;
  document.getElementById('xp-bar') && (document.getElementById('xp-bar').style.width = xpPct + '%');
  Utils.setText('#xp-label', lvlInfo.next ? `${xp} / ${lvlInfo.next} XP` : `${xp} XP — Max Level!`);
  Utils.setText('#level-name', lvlInfo.label);

  // Stats
  const stats = Progress.getStats(user.id);
  Utils.setText('#stat-tasks',    stats.total);
  Utils.setText('#stat-accuracy', stats.accuracy + '%');
  Utils.setText('#stat-streak',   (user.streak || 0) + ' days');
  Utils.setText('#stat-vocab',    (Utils.load(`vocab_${user.id}`, [])).length);

  renderModules(user);
  renderVocabPreview(user);
  renderProgressPage(user);
  renderBadges(user);
  renderProfilePage(user);
  renderAssignmentsPage(user);

  // Sidebar + navbar navigation
  document.querySelectorAll('a[data-page]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = link.dataset.page;
      document.querySelectorAll('.content-page').forEach(p => p.classList.remove('active'));
      document.getElementById(`page-${page}`)?.classList.add('active');
      document.querySelectorAll('a[data-page]').forEach(a => a.classList.remove('active'));
      document.querySelectorAll(`a[data-page="${page}"]`).forEach(a => a.classList.add('active'));
    });
  });

  document.getElementById('logout-btn')?.addEventListener('click', () => Auth.logout());
}

function renderModules(user) {
  const missionsEl   = document.getElementById('missions-grid');
  const modulesEl    = document.getElementById('modules-list');

  const moduleHTML = CourseData.MODULES.map(mod => {
    const progress = Progress.getModuleProgress(user.id, mod.id);
    const units = mod.units || mod.lessons || [];
    const unitsHTML = units.map(unit => {
      const done = Progress.isLessonCompleted(user.id, unit.id);
      const pct  = Progress.getLessonProgress(user.id, unit.id);
      return `
        <div class="lesson-item" onclick="startLesson('${unit.id}')">
          <div class="lesson-item-icon ${done ? 'done' : pct > 0 ? 'current' : ''}">
            ${done ? '✓' : pct > 0 ? '▶' : '○'}
          </div>
          <span class="lesson-item-title">${Utils.escapeHTML(unit.title)}</span>
          <div class="lesson-item-meta">
            <span>⏱ ${unit.duration || '20 min'}</span>
            <span>⚡ ${unit.xpReward || 60} XP</span>
            ${Utils.levelBadge(mod.level)}
          </div>
        </div>`;
    }).join('');

    return `
      <div class="module-row" id="module-row-${mod.id}">
        <div class="module-row-header" onclick="toggleModule('${mod.id}')">
          <div class="module-row-icon" style="background:${mod.color}18">${mod.icon}</div>
          <div class="module-row-info">
            <div class="module-row-title">${Utils.escapeHTML(mod.title)}</div>
            <div class="module-row-meta">${units.length} units · ${Utils.capitalize(mod.level)}</div>
          </div>
          <div class="module-row-right">
            <div class="module-row-progress">
              <div class="progress-bar-wrap" style="width:80px">
                <div class="progress-bar-fill" style="width:${progress}%;background:${mod.color}"></div>
              </div>
              <span style="font-size:12px;color:var(--color-text-muted)">${progress}%</span>
            </div>
            <span class="module-row-chevron">›</span>
          </div>
        </div>
        <div class="module-row-lessons">${unitsHTML}</div>
      </div>`;
  }).join('');

  if (modulesEl) modulesEl.innerHTML = moduleHTML;

  if (missionsEl) {
    missionsEl.innerHTML = CourseData.MODULES.map(mod => {
      const progress = Progress.getModuleProgress(user.id, mod.id);
      const modUnits = mod.units || mod.lessons || [];
      return `
        <div class="mission-card" style="--mission-color:${mod.color};cursor:pointer"
          onclick="document.querySelector('a[data-page=modules]')?.click();setTimeout(()=>toggleModule('${mod.id}'),100)">
          <div class="mission-card-top">
            <div class="mission-icon" style="background:${mod.color}18">${mod.icon}</div>
            <div class="mission-status">
              ${progress === 100 ? '<span class="badge badge-success">✓ Done</span>' : Utils.levelBadge(mod.level)}
            </div>
          </div>
          <h3>${Utils.escapeHTML(mod.title)}</h3>
          <p class="mission-desc">${Utils.escapeHTML(Utils.truncate(mod.description, 80))}</p>
          <div class="mission-meta">
            <span>📚 ${modUnits.length} units</span>
            <span>⚡ ${modUnits.reduce((s,u)=>s+(u.xpReward||0),0)} XP</span>
          </div>
          <div class="mission-progress-row">
            <div class="progress-bar-wrap flex-1">
              <div class="progress-bar-fill" style="width:${progress}%;background:${mod.color}"></div>
            </div>
            <span class="mission-progress-label">${progress}%</span>
          </div>
        </div>`;
    }).join('');
  }
}

function toggleModule(id) {
  const row = document.getElementById(`module-row-${id}`);
  if (row) row.classList.toggle('expanded');
}

function startLesson(lessonId) {
  window.location.href = `lesson.html?lesson=${lessonId}`;
}

function renderVocabPreview(user) {
  const words = Utils.load(`vocab_${user.id}`, []).slice(0, 6);
  const container = document.getElementById('vocab-preview');
  if (!container) return;
  if (!words.length) {
    container.innerHTML = '<p class="text-muted text-sm" style="padding:12px 0">No words added yet. Start reading documentation and hover over words to collect vocabulary!</p>';
    return;
  }
  container.innerHTML = words.map(w => `
    <div class="vocab-preview-card" onclick="window.location.href='vocabulary.html'">
      <div class="vocab-preview-word">${Utils.escapeHTML(w.word)}</div>
      <div class="vocab-preview-trans">${Utils.escapeHTML(w.translation_ru)}</div>
      <div style="margin-top:4px">${VocabSystem.masteryBadge(w.masteryLevel)}</div>
    </div>`).join('');
}

function renderProgressPage(user) {
  const stats  = Progress.getStats(user.id);
  const weekly = Progress.getWeeklyActivity(user.id);
  const maxCnt = Math.max(...weekly.map(d => d.count), 1);

  Utils.setText('#progress-total',    stats.total);
  Utils.setText('#progress-accuracy', stats.accuracy + '%');
  Utils.setText('#progress-lessons',  stats.completedLessons);

  // My Stats (moved here from the Profile page)
  const myStatsEl = document.getElementById('progress-mystats');
  if (myStatsEl) {
    myStatsEl.innerHTML = `
      <div class="stat-card"><div class="stat-value">${user.xp || 0}</div><div class="stat-label">Total XP</div></div>
      <div class="stat-card"><div class="stat-value">${user.streak || 0}</div><div class="stat-label">Day Streak</div></div>
      <div class="stat-card"><div class="stat-value">${stats.total}</div><div class="stat-label">Tasks Done</div></div>
      <div class="stat-card"><div class="stat-value">${Utils.load(`vocab_${user.id}`, []).length}</div><div class="stat-label">Words Saved</div></div>`;
  }

  const barsEl = document.getElementById('weekly-bars');
  if (barsEl) {
    barsEl.innerHTML = weekly.map(d => `
      <div class="chart-bar-item">
        <div class="chart-bar" style="height:${Utils.percent(d.count, maxCnt)}%;min-height:4px"></div>
        <div class="chart-bar-label">${d.label}</div>
      </div>`).join('');
  }

  const skillsEl = document.getElementById('skills-list');
  if (skillsEl) {
    const skills = [
      { name: 'Documentation', pct: Math.min(stats.accuracy, 100) },
      { name: 'Vocabulary',    pct: Math.min((Utils.load(`vocab_${user.id}`,[]).length / 30) * 100, 100) },
      { name: 'Error Reading', pct: stats.total > 0 ? Math.min(stats.accuracy * 0.8, 100) : 0 },
      { name: 'Code Tasks',    pct: stats.total > 3 ? Math.min(stats.accuracy * 0.7, 100) : 0 },
    ];
    skillsEl.innerHTML = skills.map(s => `
      <div class="skill-row">
        <span class="skill-name">${s.name}</span>
        <div class="skill-bar-wrap"><div class="skill-bar-fill" style="width:${Math.round(s.pct)}%"></div></div>
        <span class="skill-pct">${Math.round(s.pct)}%</span>
      </div>`).join('');
  }
}

function renderBadges(user) {
  const earned = Progress.getEarnedBadges(user.id);
  const container = document.getElementById('badges-grid');
  if (!container) return;

  const earnedIds = new Set(earned.map(e => e.id));
  const total = Progress.BADGES.length;
  const got   = earned.length;

  const tierLabel = { bronze: 'Bronze', silver: 'Silver', gold: 'Gold', special: 'Special' };

  container.innerHTML = `
    <div class="badges-summary">
      <span class="badges-summary-count">🏆 ${got} / ${total} badges earned</span>
      <div class="progress-bar-wrap" style="flex:1;max-width:280px">
        <div class="progress-bar-fill" style="width:${Math.round(got / total * 100)}%"></div>
      </div>
    </div>
    <p style="color:var(--color-text-muted);font-size:13px;margin:-6px 0 18px">
      Earn badges by learning every day, mastering vocabulary and completing modules. Each card shows how to unlock it.
    </p>
    <div class="badges-grid-inner">
      ${Progress.BADGES.map(b => {
        const isEarned = earnedIds.has(b.id);
        return `
          <div class="badge-card badge-tier-${b.tier} ${isEarned ? 'badge-earned' : 'badge-locked'}">
            <div class="badge-shine"></div>
            <div class="badge-tier-tag">${tierLabel[b.tier] || ''}</div>
            <div class="badge-emoji">${b.emoji}</div>
            <div class="badge-name">${Utils.escapeHTML(b.name)}</div>
            <div class="badge-desc">${Utils.escapeHTML(b.desc)}</div>
            <div class="badge-status">${isEarned ? '✓ Earned' : '🔒 How to earn ↑'}</div>
          </div>`;
      }).join('')}
    </div>`;
}

/* --- Profile Page --- */
function renderProfilePage(user) {
  const container = document.getElementById('page-profile');
  if (!container) return;

  const userClass = Utils.load('classes', []).find(c => c.id === user.classId);

  container.innerHTML = `
    <div style="max-width:600px">
      <h2 style="margin-bottom:24px">My Profile</h2>

      <!-- Avatar & info -->
      <div class="card" style="margin-bottom:20px">
        <div class="card-body">
          <div style="display:flex;align-items:center;gap:20px;margin-bottom:20px">
            <div class="user-avatar" style="width:64px;height:64px;font-size:24px;font-weight:700;border-radius:50%;background:linear-gradient(135deg,var(--color-primary),var(--color-purple));color:white;display:flex;align-items:center;justify-content:center">
              ${Utils.initials(user.name)}
            </div>
            <div>
              <h3 style="margin-bottom:4px">${Utils.escapeHTML(user.name)}</h3>
              <div style="color:var(--color-text-muted);font-size:13px">${Utils.escapeHTML(user.email)}</div>
              <div style="margin-top:6px">
                <span class="badge badge-primary">${getGameLevel(user.xp || 0).label}</span>
                <span class="badge badge-warning" style="margin-left:4px">⚡ ${user.xp || 0} XP</span>
              </div>
            </div>
          </div>

          <!-- Edit form -->
          <form id="profile-edit-form">
            <div class="form-group">
              <label class="form-label">Display Name</label>
              <input type="text" class="form-input" id="edit-name" value="${Utils.escapeHTML(user.name)}">
            </div>
            <div class="form-group">
              <label class="form-label">Email</label>
              <input type="email" class="form-input" id="edit-email" value="${Utils.escapeHTML(user.email)}">
            </div>
            <div class="form-group">
              <label class="form-label">✨ My life motto (a phrase you love)</label>
              <input type="text" class="form-input" id="edit-motto" placeholder="e.g. Every expert was once a beginner." value="${Utils.escapeHTML(user.motto || '')}">
            </div>
            <div class="form-group">
              <label class="form-label">🎨 My hobbies</label>
              <input type="text" class="form-input" id="edit-hobbies" placeholder="e.g. chess, drawing, football" value="${Utils.escapeHTML(user.hobbies || '')}">
            </div>
            <div id="profile-save-msg" style="display:none;color:var(--color-success);font-size:13px;margin-bottom:10px">✓ Profile updated!</div>
            <button type="submit" class="btn btn-primary">Save Changes</button>
          </form>
        </div>
      </div>

      <!-- Class membership -->
      <div class="card" style="margin-bottom:20px">
        <div class="card-header"><h4>Class Membership</h4></div>
        <div class="card-body">
          ${userClass ? `
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px">
              <div style="font-size:32px">🏫</div>
              <div>
                <div style="font-weight:600">${Utils.escapeHTML(userClass.title)}</div>
                <div style="font-size:12px;color:var(--color-text-muted)">Invite code: ${userClass.inviteCode}</div>
              </div>
            </div>
            <div style="border-top:1px solid var(--color-border-soft);padding-top:14px">
              <label class="form-label" style="display:block;margin-bottom:6px">Switch to a different class</label>
              <div style="display:flex;gap:8px">
                <input type="text" class="form-input" id="join-class-code" placeholder="New class code" style="text-transform:uppercase;max-width:220px">
                <button class="btn btn-secondary" onclick="joinClassFromProfile('${user.id}')">Change Class</button>
              </div>
              <div id="join-class-msg" style="display:none;font-size:12px;margin-top:8px"></div>
            </div>
          ` : `
            <p style="color:var(--color-text-muted);font-size:13px;margin-bottom:16px">You are not in any class yet. Enter your teacher's invite code to join.</p>
            <div style="display:flex;gap:8px">
              <input type="text" class="form-input" id="join-class-code" placeholder="Enter class code (e.g. ITLAB9A)" style="text-transform:uppercase;max-width:220px">
              <button class="btn btn-primary" onclick="joinClassFromProfile('${user.id}')">Join Class</button>
            </div>
            <div id="join-class-msg" style="display:none;font-size:12px;margin-top:8px"></div>
            <div style="margin-top:12px;border-top:1px solid var(--color-border-soft);padding-top:12px">
              <div style="font-size:12px;color:var(--color-text-muted)">Ask your teacher for the class invite code.</div>
            </div>
          `}
        </div>
      </div>

      <!-- Data & backup (cross-device) -->
      <div class="card">
        <div class="card-header"><h4>Data &amp; Backup</h4></div>
        <div class="card-body">
          ${(window.Cloud && Cloud.enabled()) ? `
            <div style="background:var(--color-success-bg);border:1px solid #a6efc6;border-radius:10px;padding:14px;margin-bottom:14px">
              <div style="font-weight:600;font-size:14px;margin-bottom:4px">☁️ Cloud sync is on — automatic</div>
              <p style="font-size:12px;color:var(--color-text-muted);margin:0">
                Your progress saves to the cloud by itself and loads automatically when you sign in on any device.
                Nothing to press.
              </p>
            </div>
            <details>
              <summary style="font-size:12px;color:var(--color-text-muted);cursor:pointer">Manual options</summary>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
                <button class="btn btn-secondary btn-sm" onclick="Cloud.pullAll()">⬇️ Reload from cloud</button>
                <button class="btn btn-secondary btn-sm" onclick="Utils.exportAllData()">📦 Download backup file</button>
                <label class="btn btn-secondary btn-sm" style="cursor:pointer">
                  Import backup
                  <input type="file" accept="application/json" style="display:none"
                    onchange="if(this.files[0]) Utils.importAllData(this.files[0])">
                </label>
              </div>
            </details>
          ` : `
            <p style="color:var(--color-text-muted);font-size:13px;margin-bottom:14px">
              Your progress is saved on <strong>this device</strong>. To move it to another phone or computer,
              download a backup here and import it on the other device.
            </p>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn btn-secondary" onclick="Utils.exportAllData()">⬇️ Download backup</button>
              <label class="btn btn-secondary" style="cursor:pointer">
                ⬆️ Import backup
                <input type="file" accept="application/json" style="display:none"
                  onchange="if(this.files[0]) Utils.importAllData(this.files[0])">
              </label>
            </div>
          `}
        </div>
      </div>
    </div>`;

  document.getElementById('profile-edit-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name    = document.getElementById('edit-name')?.value.trim();
    const email   = document.getElementById('edit-email')?.value.trim();
    const motto   = document.getElementById('edit-motto')?.value.trim() || '';
    const hobbies = document.getElementById('edit-hobbies')?.value.trim() || '';
    if (!name || !email) return;
    // Keep the stored initials in sync with the new name, then persist
    Auth.updateUser(user.id, { name, email, motto, hobbies, avatar: Utils.initials(name) });
    Utils.toast('Profile updated!', 'success');
    // Refresh every place the name/initials appear, then re-render the
    // profile card so its heading shows the new name immediately.
    refreshUserIdentity(Auth.getUserById(user.id));
    renderProfilePage(Auth.getUserById(user.id));
  });
}

/* Update all global places that show the current user's name / initials */
function refreshUserIdentity(user) {
  if (!user) return;
  Utils.setText('#user-display-name', user.name);
  Utils.setText('#nav-user-name', user.name);
  Utils.setText('#welcome-name', user.name.split(' ')[0]);
  document.querySelectorAll('.user-avatar').forEach(el => { el.textContent = Utils.initials(user.name); });
}

/* --- Assignments page (teacher-assigned tasks + recommendations) --- */
function renderAssignmentsPage(user) {
  renderStudentRecommendations(user);
  renderStudentAssignments(user);
}

function renderStudentRecommendations(user) {
  const banner = document.getElementById('student-recommendations-banner');
  if (!banner) return;

  const recs = Utils.load('recommendations', [])
    .filter(r => r.studentId === user.id && r.status === 'sent');

  if (!recs.length) { banner.innerHTML = ''; return; }

  banner.innerHTML = recs.map(rec => {
    const lessonInfo = rec.lessonId ? CourseData.getLesson(rec.lessonId) : null;
    const lessonLabel = lessonInfo
      ? `<span class="badge badge-primary" style="margin-left:8px">📚 ${Utils.escapeHTML(lessonInfo.lesson.title)}</span>`
      : '<span class="badge badge-gray" style="margin-left:8px">General</span>';
    return `
      <div class="card" style="margin-bottom:16px;border-left:4px solid var(--color-primary)">
        <div class="card-header" style="padding-bottom:8px">
          <div style="display:flex;align-items:center;gap:8px">
            <span style="font-size:20px">💬</span>
            <strong>Recommendation from your teacher</strong>
            ${lessonLabel}
          </div>
          <span style="font-size:11px;color:var(--color-text-muted)">${Utils.formatDate(rec.createdAt)}</span>
        </div>
        <div class="card-body" style="white-space:pre-wrap;font-size:14px;line-height:1.6">
          ${Utils.escapeHTML(rec.editedText || rec.generatedText || '')}
        </div>
      </div>`;
  }).join('');
}

function renderStudentAssignments(user) {
  const container = document.getElementById('student-assignments-list');
  if (!container) return;

  const allAssignments = Utils.load('assignments', []);
  const userClass = Utils.load('classes', []).find(c => c.id === user.classId);
  const myAssignments = userClass
    ? allAssignments.filter(a => a.classId === userClass.id)
    : [];

  if (!myAssignments.length) {
    container.innerHTML = `
      <div style="text-align:center;padding:60px 20px;color:var(--color-text-muted)">
        <div style="font-size:48px;margin-bottom:16px">📭</div>
        <h3>No assignments yet</h3>
        <p style="margin-top:8px">Your teacher hasn't assigned any tasks yet. Check back later!</p>
        ${!userClass ? '<p style="margin-top:8px;font-size:13px">Join a class first via My Profile → Class Membership.</p>' : ''}
      </div>`;
    return;
  }

  container.innerHTML = myAssignments.map(a => {
    const mod = CourseData.getModule(a.moduleId);
    const isOverdue = a.deadline && new Date(a.deadline) < new Date();
    const types = Array.isArray(a.types) ? a.types : (a.type ? [a.type] : []);
    const progress = mod ? Progress.getModuleProgress(user.id, a.moduleId) : 0;

    return `
      <div class="card" style="margin-bottom:16px">
        <div class="card-body">
          <div style="display:flex;align-items:flex-start;gap:16px">
            <div style="font-size:32px">${mod?.icon || '📋'}</div>
            <div style="flex:1">
              <div style="font-weight:700;font-size:15px;margin-bottom:4px">${Utils.escapeHTML(mod?.title || 'Module')}</div>
              <div style="font-size:12px;color:var(--color-text-muted);margin-bottom:8px">
                📅 Deadline: <span style="color:${isOverdue ? 'var(--color-danger)' : 'var(--color-text)'};font-weight:500">${Utils.formatDate(a.deadline)}</span>
                ${isOverdue ? '&nbsp;<span class="badge badge-danger">Overdue</span>' : ''}
              </div>
              ${types.length ? `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">${types.map(t => `<span class="badge badge-primary">${Utils.taskTypeLabel(t)}</span>`).join('')}</div>` : ''}
              ${a.instructions ? `<div style="font-size:13px;background:var(--color-surface-alt);border-radius:8px;padding:8px 12px;margin-bottom:10px;border-left:3px solid var(--color-primary)">📝 ${Utils.escapeHTML(a.instructions)}</div>` : ''}
              <div style="display:flex;align-items:center;gap:10px">
                <div class="progress-bar-wrap" style="flex:1">
                  <div class="progress-bar-fill" style="width:${progress}%;background:${mod?.color || 'var(--color-primary)'}"></div>
                </div>
                <span style="font-size:12px;font-weight:600">${progress}%</span>
                <button class="btn btn-primary btn-sm" onclick="document.querySelector('a[data-page=modules]')?.click();setTimeout(()=>toggleModule('${a.moduleId}'),100)">
                  Open Module →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>`;
  }).join('');
}

/* --- Game level helper --- */
function getGameLevel(xp) {
  const levels = [
    { level: 1, min: 0,    max: 100,  label: '🥉 Level 1',  next: 100  },
    { level: 2, min: 101,  max: 250,  label: '🥈 Level 2',  next: 250  },
    { level: 3, min: 251,  max: 500,  label: '🥇 Level 3',  next: 500  },
    { level: 4, min: 501,  max: 900,  label: '🏅 Level 4',  next: 900  },
    { level: 5, min: 901,  max: 1500, label: '🎖️ Level 5',  next: 1500 },
    { level: 6, min: 1501, max: 2500, label: '🏆 Level 6',  next: 2500 },
    { level: 7, min: 2501, max: 4000, label: '💎 Level 7',  next: 4000 },
    { level: 8, min: 4001, max: 6000, label: '⭐ Level 8',  next: 6000 },
    { level: 9, min: 6001, max: 9000, label: '🌟 Level 9',  next: 9000 },
    { level: 10, min: 9001, max: Infinity, label: '👑 Level 10', next: null }
  ];
  return levels.find(l => xp >= l.min && xp <= l.max) || levels[0];
}

/* --- Assignments page --- */
function renderAssignmentsPage(user) {
  const listEl  = document.getElementById('student-assignments-list');
  const recBanner = document.getElementById('student-recommendations-banner');

  /* Recommendations from teacher */
  if (recBanner) {
    const recs = Utils.load('recommendations', [])
      .filter(r => r.studentId === user.id && r.status === 'sent');
    if (recs.length) {
      recBanner.innerHTML = recs.map(r => `
        <div class="card" style="margin-bottom:16px;border-left:4px solid var(--color-primary)">
          <div class="card-body">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
              <span style="font-size:18px">💬</span>
              <strong>Recommendation from your teacher</strong>
              ${r.lessonTitle ? `<span class="badge badge-primary" style="margin-left:auto">📖 ${Utils.escapeHTML(r.lessonTitle)}</span>` : '<span class="badge badge-gray" style="margin-left:auto">General</span>'}
            </div>
            <p style="font-size:13px;line-height:1.7;color:var(--color-text)">${Utils.escapeHTML(r.editedText || r.generatedText || '')}</p>
            <div style="font-size:11px;color:var(--color-text-muted);margin-top:8px">${Utils.formatDate(r.createdAt)}</div>
          </div>
        </div>`).join('');
    } else {
      recBanner.innerHTML = '';
    }
  }

  /* Filter assignments addressed to THIS student */
  if (!listEl) return;
  const all = Utils.load('assignments', []);
  const userClass = Utils.load('classes', []).find(c => c.students && c.students.includes(user.id));
  const assignments = all.filter(a => {
    if (a.targetType === 'students') return (a.targetStudentIds || []).includes(user.id);
    if (a.targetType === 'class')    return userClass && a.targetClassId === userClass.id;
    if (a.targetType === 'all-classes') return !!userClass;
    // Legacy: targetLevel-based — show all
    return true;
  });

  if (!assignments.length) {
    listEl.innerHTML = `
      <div style="text-align:center;padding:60px 20px;color:var(--color-text-muted)">
        <div style="font-size:48px;margin-bottom:16px">📭</div>
        <h3>No assignments yet</h3>
        <p style="margin-top:8px">Your teacher hasn't assigned you any tasks yet.</p>
      </div>`;
    return;
  }

  listEl.innerHTML = assignments.map(a => {
    const mod   = CourseData.getModule(a.moduleId);
    const isOverdue = a.deadline && new Date(a.deadline) < new Date();
    const types = Array.isArray(a.taskTypes) ? a.taskTypes : (a.type ? [a.type] : []);
    const units = (a.unitIds || [])
      .map(uid => mod?.lessons.find(l => l.id === uid))
      .filter(Boolean);

    // Per-unit progress (so the student sees whether they've submitted)
    const unitStatus = units.map(u => {
      const total = u.tasks.length;
      const done  = Progress.getUserProgress(user.id)
        .filter(r => r.lessonId === u.id && r.isCorrect !== undefined).length;
      const correct = Progress.getUserProgress(user.id)
        .filter(r => r.lessonId === u.id && r.isCorrect).length;
      const isSubmitted = done >= total;
      const scorePct = total ? Math.round((correct / total) * 100) : 0;
      return { unit: u, isSubmitted, scorePct, done, total };
    });
    const fullySubmitted = unitStatus.length && unitStatus.every(s => s.isSubmitted);
    const overallScore = unitStatus.length
      ? Math.round(unitStatus.reduce((acc, s) => acc + s.scorePct, 0) / unitStatus.length)
      : 0;

    return `
      <div class="card" style="margin-bottom:16px">
        <div class="card-body">
          <div style="display:flex;align-items:flex-start;gap:16px">
            <div style="font-size:32px">${mod?.icon || '📋'}</div>
            <div style="flex:1">
              <div style="font-weight:700;font-size:15px;margin-bottom:4px">${Utils.escapeHTML(mod?.title || 'Assignment')}</div>
              <div style="font-size:12px;color:var(--color-text-muted);margin-bottom:8px">
                📅 Deadline: <span style="color:${isOverdue ? 'var(--color-danger)' : 'var(--color-text)'};font-weight:500">${a.deadline ? Utils.formatDate(a.deadline) : 'No deadline'}</span>
                ${isOverdue ? '&nbsp;<span class="badge badge-danger">Overdue</span>' : ''}
              </div>
              ${types.length ? `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">${types.map(t => `<span class="badge badge-primary">${Utils.taskTypeLabel(t)}</span>`).join('')}</div>` : ''}
              ${a.instructions ? `<div style="font-size:13px;background:var(--color-surface-alt);padding:8px 12px;border-radius:8px;border-left:3px solid var(--color-primary);margin-bottom:10px">📝 ${Utils.escapeHTML(a.instructions)}</div>` : ''}
              ${units.length ? `
                <div style="display:flex;flex-direction:column;gap:6px">
                  ${unitStatus.map(s => `
                    <div style="display:flex;align-items:center;gap:10px;padding:8px 12px;background:var(--color-surface-alt);border-radius:8px;font-size:13px">
                      <span>${s.isSubmitted ? '✅' : '○'}</span>
                      <span style="flex:1">${Utils.escapeHTML(s.unit.title)}</span>
                      ${s.isSubmitted
                        ? `<span class="badge badge-success">Score ${s.scorePct}%</span>
                           <button class="btn btn-secondary btn-sm" onclick="startLesson('${s.unit.id}')">👁️ View</button>`
                        : `<span class="badge">${s.done}/${s.total}</span>
                           <button class="btn btn-primary btn-sm" onclick="startLesson('${s.unit.id}')">▶ Start</button>`}
                    </div>`).join('')}
                </div>` : ''}
              ${fullySubmitted ? `
                <div style="margin-top:10px;padding:10px 12px;background:var(--color-success-bg);border-left:3px solid var(--color-success);border-radius:8px;font-size:13px">
                  ✅ <strong>Assignment submitted</strong> · Your overall score: <strong>${overallScore}%</strong>
                </div>` : ''}
            </div>
          </div>
        </div>
      </div>`;
  }).join('');
}

async function joinClassFromProfile(userId) {
  const code = document.getElementById('join-class-code')?.value.trim().toUpperCase();
  const msg  = document.getElementById('join-class-msg');
  if (!code) return;
  const user = Auth.getUserById(userId);
  const switching = !!user?.classId;

  if (Auth.usingDB()) {
    try {
      if (switching) await DB.leaveClass(user.classId, userId);  // single-class model
      const cls = await DB.joinClassByCode(code);
      await DB.bootstrap();
      if (msg) { msg.textContent = `✓ ${switching ? 'Switched to' : 'Joined'} "${cls.title}"!`; msg.style.display = 'block'; msg.style.color = 'var(--color-success)'; }
      Utils.toast(`${switching ? 'Switched to' : 'Joined'} class: ${cls.title}!`, 'success');
      setTimeout(() => renderProfilePage(Auth.getUserById(userId)), 400);
    } catch (e) {
      if (msg) { msg.textContent = '❌ ' + (e.message || 'Class not found. Check the code with your teacher.'); msg.style.display = 'block'; msg.style.color = 'var(--color-danger)'; }
    }
    return;
  }

  // offline fallback
  const classes = Utils.load('classes', []);
  const cls = classes.find(c => c.inviteCode === code);
  if (!cls) {
    if (msg) { msg.textContent = '❌ Class not found. Check the code with your teacher.'; msg.style.display = 'block'; msg.style.color = 'var(--color-danger)'; }
    return;
  }
  if (user?.classId === cls.id) {
    if (msg) { msg.textContent = 'ℹ️ You are already in this class.'; msg.style.display = 'block'; msg.style.color = 'var(--color-text-muted)'; }
    return;
  }
  if (user?.classId) { const old = classes.find(c => c.id === user.classId); if (old) old.students = old.students.filter(id => id !== userId); }
  if (!cls.students.includes(userId)) cls.students.push(userId);
  Utils.save('classes', classes);
  Auth.updateUser(userId, { classId: cls.id });
  if (msg) { msg.textContent = `✓ ${switching ? 'Switched to' : 'Joined'} "${cls.title}"!`; msg.style.display = 'block'; msg.style.color = 'var(--color-success)'; }
  Utils.toast(`${switching ? 'Switched to' : 'Joined'} class: ${cls.title}!`, 'success');
  setTimeout(() => renderProfilePage(Auth.getUserById(userId)), 500);
}

/* =========================================================
   LESSON PAGE
   ========================================================= */
function initLessonPage() {
  // Both students and teachers may open a lesson
  const user = Auth.requireAuth();
  if (!user) return;

  const lessonId = new URLSearchParams(window.location.search).get('lesson');
  if (!lessonId) { window.location.href = 'student.html'; return; }

  Utils.setText('#nav-user-name', user.name);
  document.querySelectorAll('.user-avatar').forEach(el => { el.textContent = Utils.initials(user.name); });
  document.getElementById('logout-btn')?.addEventListener('click', () => Auth.logout());

  // AI panel tabs (chat + vocab only, hints removed)
  document.querySelectorAll('.ai-panel-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.ai-panel-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.ai-panel-section').forEach(s => s.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(`ai-section-${tab.dataset.tab}`)?.classList.add('active');
    });
  });

  // Chat
  document.getElementById('chat-send-btn')?.addEventListener('click', sendChatMessage);
  document.getElementById('chat-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendChatMessage(); }
  });

  TaskEngine.init(lessonId, user.id);
}

/* --- Format AI text (markdown-light → HTML) --- */
function formatAIResponse(text) {
  if (!text) return '';
  const escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return escaped
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code style="background:rgba(0,0,0,0.08);padding:1px 4px;border-radius:3px;font-family:monospace;font-size:0.9em">$1</code>')
    .replace(/\n\n+/g, '<br><br>')
    .replace(/\n/g, '<br>');
}

async function sendChatMessage() {
  const input = document.getElementById('chat-input');
  if (!input) return;
  const message = input.value.trim();
  if (!message) return;
  input.value = '';
  input.disabled = true;

  const messagesEl = document.getElementById('chat-messages');
  if (!messagesEl) return;

  messagesEl.innerHTML += `
    <div class="chat-msg user">
      <div class="chat-bubble">${Utils.escapeHTML(message)}</div>
      <div class="chat-avatar user-av">👤</div>
    </div>`;

  const thinkingId = 'thinking-' + Utils.uid();
  messagesEl.innerHTML += `
    <div class="chat-msg ai" id="${thinkingId}">
      <div class="chat-avatar ai">🤖</div>
      <div class="chat-bubble chat-thinking">
        <div class="chat-thinking-dot"></div>
        <div class="chat-thinking-dot"></div>
        <div class="chat-thinking-dot"></div>
      </div>
    </div>`;
  messagesEl.scrollTop = messagesEl.scrollHeight;

  const lesson = TaskEngine.currentLesson;
  const task   = TaskEngine._currentTask;
  const user   = Auth.getCurrentUser();

  try {
    const reply = await AIAgent.chat(message, {
      lessonTitle:  lesson?.title || '',
      taskPrompt:   task?.prompt || '',
      docFragment:  (lesson?.docSource?.fragment || '').replace(/<[^>]+>/g, '').slice(0, 1000),
      studentLevel: user?.level || 'beginner'
    });

    document.getElementById(thinkingId)?.remove();
    messagesEl.innerHTML += `
      <div class="chat-msg ai">
        <div class="chat-avatar ai">🤖</div>
        <div class="chat-bubble">${formatAIResponse(reply)}</div>
      </div>`;
  } catch {
    document.getElementById(thinkingId)?.remove();
    messagesEl.innerHTML += `
      <div class="chat-msg ai">
        <div class="chat-avatar ai">🤖</div>
        <div class="chat-bubble" style="color:var(--color-danger)">Connection error. Please try again. 🔌</div>
      </div>`;
  }

  messagesEl.scrollTop = messagesEl.scrollHeight;
  input.disabled = false;
  input.focus();
}

/* =========================================================
   VOCABULARY PAGE
   ========================================================= */
function initVocabPage() {
  const user = Auth.requireAuth('student');
  if (!user) return;

  Utils.setText('#nav-user-name', user.name);
  document.querySelectorAll('.user-avatar').forEach(el => { el.textContent = Utils.initials(user.name); });
  document.getElementById('logout-btn')?.addEventListener('click', () => Auth.logout());

  let currentFilter = 'all';
  let currentMode   = 'list';

  const refreshStats = () => {
    const stats = VocabSystem.getStats(user.id);
    Utils.setText('#vocab-total',    stats.total);
    Utils.setText('#vocab-new',      stats.new);
    Utils.setText('#vocab-learning', stats.learning);
    Utils.setText('#vocab-mastered', stats.mastered);
    Utils.setText('#vocab-due',      stats.due);
  };

  const renderCurrent = () => {
    const words = VocabSystem.getFilteredWords(user.id, currentFilter);
    VocabSystem._currentFilterWords = words;
    if      (currentMode === 'flashcard') VocabSystem.renderFlashcardMode('study-area', words, user.id);
    else if (currentMode === 'match')     VocabSystem.renderMatchMode('study-area', words, user.id);
    else if (currentMode === 'test')      VocabSystem.renderMiniTest('study-area', words, user.id);
    else                                  VocabSystem.renderWordList('study-area', words, user.id);
    refreshStats();
  };

  // Build topic filter tabs
  const topics    = VocabSystem.getModuleTopics(user.id);
  const topicArea = document.getElementById('topic-tabs-area');
  if (topicArea && topics.length) {
    topicArea.innerHTML = topics.map(t =>
      `<button class="tab-btn" data-filter="${t.id}">${Utils.escapeHTML(t.name)}</button>`
    ).join('');
  }

  // Filter tabs
  document.querySelectorAll('#vocab-filter-tabs .tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#vocab-filter-tabs .tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderCurrent();
    });
  });

  // Study mode cards
  document.querySelectorAll('.mode-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.mode-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      currentMode = card.dataset.mode;
      renderCurrent();
    });
  });

  renderCurrent();
}

/* =========================================================
   TEACHER PAGE
   ========================================================= */
function initTeacherPage() {
  TeacherDashboard.init();
  document.getElementById('logout-btn')?.addEventListener('click', () => Auth.logout());
}

/* =========================================================
   AUTO-INIT
   ========================================================= */
document.addEventListener('DOMContentLoaded', async () => {
  // Load the current user's data from the relational DB into the local cache
  // BEFORE rendering, so every page has fresh data across devices.
  if (window.DB) {
    DB.init();
    if (DB.enabled()) {
      try { await DB.bootstrap(); } catch (e) { console.warn('DB bootstrap failed', e); }
    }
  } else if (window.Cloud && Cloud.enabled()) {
    try { await Cloud.bootstrap(); } catch (e) { /* offline — carry on with local data */ }
  }

  const page = document.body.dataset.page;
  if      (page === 'login')   initLoginPage();
  else if (page === 'student') initStudentPage();
  else if (page === 'lesson')  initLessonPage();
  else if (page === 'vocab')   initVocabPage();
  else if (page === 'teacher') initTeacherPage();

  // Close modals on overlay click
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) Utils.hideModal(overlay.id);
    });
  });
});
