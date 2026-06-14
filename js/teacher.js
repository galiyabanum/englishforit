/* =========================================================
   IT English Trainer — Teacher Dashboard Logic
   ========================================================= */

window.TeacherDashboard = {

  currentUser: null,
  selectedClassId: null,

  init() {
    this.currentUser = Auth.requireAuth('teacher');
    if (!this.currentUser) return;
    this.renderNav();
    this.showPage('modules');
    this.setupNav();
  },

  renderNav() {
    Utils.setText('#teacher-name', this.currentUser.name);
    Utils.setText('#teacher-avatar', Utils.initials(this.currentUser.name));
  },

  setupNav() {
    document.querySelectorAll('.sidebar-nav a[data-page]').forEach(a => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        this.showPage(a.dataset.page);
        document.querySelectorAll('.sidebar-nav a').forEach(x => x.classList.remove('active'));
        a.classList.add('active');
      });
    });
  },

  showPage(page) {
    document.querySelectorAll('.teacher-page').forEach(p => p.classList.remove('active'));
    const el = document.getElementById(`page-${page}`);
    if (el) el.classList.add('active');
    this[`render_${page}`]?.();
  },

  /* -------------------------------------------------------
     CLASSES PAGE
  ------------------------------------------------------- */
  render_classes() {
    const classes = Auth.getClassesForTeacher(this.currentUser.id);
    const container = document.getElementById('classes-grid');
    if (!container) return;

    if (!classes.length) {
      container.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--color-text-muted)">
          <div style="font-size:48px;margin-bottom:16px">🏫</div>
          <h3>No classes yet</h3>
          <p style="margin-top:8px">Create your first class to get started</p>
          <button class="btn btn-primary" style="margin-top:16px" onclick="TeacherDashboard.showCreateClassModal()">+ Create Class</button>
        </div>`;
      return;
    }

    container.innerHTML = classes.map(cls => {
      const analytics = Progress.getClassAnalytics(cls.id);
      const studentInitials = cls.students.slice(0, 5).map(sid => {
        const u = Auth.getUserById(sid);
        return `<div class="class-student-avatar" title="${u?.name || 'Student'}">${Utils.initials(u?.name || 'ST')}</div>`;
      }).join('');

      return `
        <div class="class-card">
          <div class="class-card-title" onclick="TeacherDashboard.openClass('${cls.id}')" style="cursor:pointer">${Utils.escapeHTML(cls.title)}</div>
          <div class="class-card-meta">
            <span>👥 ${cls.students.length} students</span>
            <span>🔑 Code: <strong>${cls.inviteCode}</strong></span>
          </div>
          <div class="class-students" onclick="TeacherDashboard.openClass('${cls.id}')" style="cursor:pointer">
            ${studentInitials}
            ${cls.students.length > 5 ? `<span class="class-more-students">+${cls.students.length - 5} more</span>` : ''}
          </div>
          <div style="display:flex;gap:8px;align-items:center;margin-bottom:10px" onclick="TeacherDashboard.openClass('${cls.id}')" style="cursor:pointer">
            <div style="flex:1">
              <div style="font-size:11px;color:var(--color-text-muted);margin-bottom:4px">Avg. Score: ${analytics?.avgScore || 0}%</div>
              <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${analytics?.accuracy || 0}%"></div></div>
            </div>
            <span class="badge badge-primary">${analytics?.completionRate || 0}% done</span>
          </div>
          <div style="display:flex;gap:8px">
            <button class="btn btn-secondary btn-sm" style="flex:1" onclick="TeacherDashboard.openClass('${cls.id}')">📊 Analytics</button>
            <button class="btn btn-primary btn-sm" style="flex:1" onclick="event.stopPropagation();TeacherDashboard.showAddStudentModal('${cls.id}')">⊕ Add Student</button>
          </div>
        </div>`;
    }).join('');
  },

  openClass(classId) {
    this.selectedClassId = classId;
    this.showPage('analytics');
    document.querySelectorAll('.sidebar-nav a[data-page]').forEach(a => {
      a.classList.toggle('active', a.dataset.page === 'analytics');
    });
  },

  /* Add student by email — open modal */
  showAddStudentModal(classId) {
    this._addStudentClassId = classId;
    const cls = Utils.load('classes', []).find(c => c.id === classId);
    Utils.setText('#modal-add-student-title', cls ? `Add Student to "${cls.title}"` : 'Add Student');
    const input = document.getElementById('add-student-email');
    if (input) input.value = '';
    const msg = document.getElementById('add-student-msg');
    if (msg) { msg.style.display = 'none'; msg.textContent = ''; }
    Utils.showModal('modal-add-student');
  },

  async addStudentByEmail() {
    const email = document.getElementById('add-student-email')?.value.trim().toLowerCase();
    const msg   = document.getElementById('add-student-msg');
    if (!email) { Utils.toast('Please enter an email', 'error'); return; }
    const classId = this._addStudentClassId;
    const cls = Utils.load('classes', []).find(c => c.id === classId);
    if (!cls) return;

    if (Auth.usingDB()) {
      // Server looks up the student across ALL accounts and adds the membership
      let student;
      try { student = await DB.addStudentByEmail(classId, email); }
      catch (e) {
        if (msg) { msg.textContent = '❌ ' + (e.message || 'No student account with this email.'); msg.style.display = 'block'; msg.className = 'alert alert-danger'; }
        return;
      }
      if (msg) { msg.textContent = `✓ ${student.name} added to the class!`; msg.style.display = 'block'; msg.className = 'alert alert-success'; }
      Utils.toast(`${student.name} added successfully!`, 'success');
      setTimeout(async () => {
        Utils.hideModal('modal-add-student');
        await DB.bootstrap();          // refresh cache so the new student shows up
        this.currentUser = Auth.getCurrentUser();
        this.render_students();
      }, 1000);
      return;
    }

    // offline fallback
    const accounts = Utils.load('accounts', []);
    const student  = accounts.find(u => u.email.toLowerCase() === email && u.role === 'student');
    if (!student) {
      if (msg) { msg.textContent = '❌ No student account found with this email.'; msg.style.display = 'block'; msg.className = 'alert alert-danger'; }
      return;
    }
    if (cls.students.includes(student.id)) {
      if (msg) { msg.textContent = `ℹ️ ${student.name} is already in this class.`; msg.style.display = 'block'; msg.className = 'alert alert-info'; }
      return;
    }
    cls.students.push(student.id);
    Utils.save('classes', Utils.load('classes', []).map(c => c.id === classId ? cls : c));
    Auth.updateUser(student.id, { classId: cls.id });
    if (msg) { msg.textContent = `✓ ${student.name} added to the class!`; msg.style.display = 'block'; msg.className = 'alert alert-success'; }
    Utils.toast(`${student.name} added successfully!`, 'success');
    setTimeout(() => { Utils.hideModal('modal-add-student'); this.render_students(); }, 1200);
  },

  showCreateClassModal() {
    Utils.showModal('modal-create-class');
  },

  async createClass() {
    const title = document.getElementById('new-class-title')?.value.trim();
    const grade = document.getElementById('new-class-grade')?.value.trim();
    if (!title) { Utils.toast('Please enter a class title', 'error'); return; }
    let cls;
    try { cls = await Auth.createClass(this.currentUser.id, title, grade); }
    catch (e) { Utils.toast('Could not create class: ' + (e.message || e), 'error'); return; }
    Utils.toast(`Class "${cls.title}" created! Invite code: ${cls.inviteCode}`, 'success', 5000);
    Utils.hideModal('modal-create-class');
    document.getElementById('new-class-title').value = '';
    document.getElementById('new-class-grade').value = '';
    this.render_students();
  },

  async deleteClass(classId) {
    const classes = Utils.load('classes', []);
    const cls = classes.find(c => c.id === classId);
    if (!cls) return;
    if (!confirm(`Delete the class "${cls.title}"?\n\nStudents will be removed from it (their progress is kept). Assignments addressed to this class will also be removed.`)) return;

    // DB: a single delete cascades to members + class-targeted assignments
    if (Auth.usingDB()) {
      try { await DB.deleteClass(classId); }
      catch (e) { Utils.toast('Could not delete class: ' + (e.message || e), 'error'); return; }
    }

    // Update local cache to match
    (cls.students || []).forEach(sid => {
      const u = Auth.getUserById(sid);
      if (u && u.classId === classId) Auth.updateUser(sid, { classId: null });
    });
    Utils.save('classes', classes.filter(c => c.id !== classId));
    const assignments = Utils.load('assignments', []);
    Utils.save('assignments', assignments.filter(a => a.targetClassId !== classId));

    Utils.toast(`Class "${cls.title}" deleted`, 'info');
    this.render_students();
  },

  /* -------------------------------------------------------
     MODULES PAGE (teacher view — read-only)
  ------------------------------------------------------- */
  render_modules() {
    const container = document.getElementById('teacher-modules-list');
    if (!container) return;

    container.innerHTML = CourseData.MODULES.map(mod => {
      const lessonsHTML = mod.lessons.map(lesson => {
        return `
          <div class="teacher-lesson-row" style="padding:10px 16px;border-top:1px solid var(--color-border-soft);display:flex;align-items:center;gap:12px;cursor:pointer"
            onclick="window.location.href='lesson.html?lesson=${lesson.id}'"
            onmouseover="this.style.background='var(--color-primary-soft)'"
            onmouseout="this.style.background=''">
            <span style="font-size:18px">📄</span>
            <div style="flex:1">
              <div style="font-weight:500;font-size:13px">${Utils.escapeHTML(lesson.title)}</div>
              <div style="font-size:11px;color:var(--color-text-muted);margin-top:2px">
                ⏱ ${lesson.duration} &nbsp;·&nbsp; ⚡ ${lesson.xpReward} XP &nbsp;·&nbsp; ${lesson.tasks.length} exercises
              </div>
            </div>
            <span class="btn btn-primary btn-sm">▶ Open &amp; try</span>
          </div>`;
      }).join('');

      return `
        <div class="card" style="margin-bottom:16px">
          <div class="card-header" style="cursor:pointer" onclick="this.nextElementSibling.classList.toggle('hidden')">
            <div style="display:flex;align-items:center;gap:12px;flex:1">
              <span style="font-size:28px">${mod.icon}</span>
              <div style="flex:1">
                <div style="font-weight:700">${Utils.escapeHTML(mod.title)}</div>
                <div style="font-size:12px;color:var(--color-text-muted)">${Utils.capitalize(mod.level)} · ${mod.lessons.length} lessons</div>
              </div>
              ${Utils.levelBadge(mod.level)}
              <span style="font-size:18px;color:var(--color-text-muted)">›</span>
            </div>
          </div>
          <div class="card-body hidden" style="padding:0">${lessonsHTML}</div>
        </div>`;
    }).join('');
  },

  /* Unified student status — based ONLY on actually completed tasks.
     A student who has done nothing is "Not started" (no phantom XP/streak). */
  studentStatus(userId) {
    const stats = Progress.getStats(userId);
    if (stats.total === 0)        return { label: 'Not started', cls: 'badge-gray' };
    if (stats.accuracy < 50)      return { label: 'Needs help',  cls: 'badge-danger' };
    return { label: 'On track', cls: 'badge-success' };
  },

  /* -------------------------------------------------------
     MY STUDENTS PAGE  (classes + students + feedback)
  ------------------------------------------------------- */
  render_students() {
    const container = document.getElementById('students-container');
    if (!container) return;

    const classes = Auth.getClassesForTeacher(this.currentUser.id);
    const students = Auth.getStudentsForTeacher(this.currentUser.id);

    const classCards = classes.length ? classes.map(cls => {
      const a = Progress.getClassAnalytics(cls.id);
      return `
        <div class="class-card">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px">
            <div class="class-card-title" style="cursor:pointer" onclick="TeacherDashboard.openClass('${cls.id}')">${Utils.escapeHTML(cls.title)}</div>
            <button class="btn btn-ghost btn-sm" title="Delete class"
              onclick="event.stopPropagation();TeacherDashboard.deleteClass('${cls.id}')"
              style="flex-shrink:0;color:var(--color-danger);padding:2px 8px">🗑️</button>
          </div>
          <div class="class-card-meta" style="cursor:pointer" onclick="TeacherDashboard.openClass('${cls.id}')">
            <span>👥 ${cls.students.length} students</span>
            <span>🔑 <strong>${cls.inviteCode}</strong></span>
          </div>
          <div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;cursor:pointer" onclick="TeacherDashboard.openClass('${cls.id}')">
            <span class="badge badge-primary">${a?.completionRate || 0}% completed</span>
            <span class="badge badge-success">${a?.accuracy || 0}% accuracy</span>
          </div>
        </div>`;
    }).join('') : '<p class="text-muted">No classes yet. Use “+ Create Class”, share the invite code with students.</p>';

    const rows = students.map(s => {
      const stats = Progress.getStats(s.id);
      const cls   = classes.find(c => c.students.includes(s.id));
      const words = Utils.load(`vocab_${s.id}`, []).length;
      const st = this.studentStatus(s.id);
      return `
        <tr style="cursor:pointer" onclick="TeacherDashboard.viewStudent('${s.id}')">
          <td><div style="display:flex;align-items:center;gap:8px">
            <div class="user-avatar" style="width:28px;height:28px;font-size:11px">${Utils.initials(s.name)}</div>
            ${Utils.escapeHTML(s.name)}
          </div></td>
          <td>${cls ? Utils.escapeHTML(cls.title) : '<span class="text-muted">—</span>'}</td>
          <td style="text-align:center">${stats.total}</td>
          <td style="text-align:center">${words}</td>
          <td style="text-align:center">🔥 ${s.streak || 0}</td>
          <td style="text-align:center"><span class="badge ${st.cls}">${st.label}</span></td>
        </tr>`;
    }).join('');

    container.innerHTML = `
      <h3 style="margin-bottom:12px">My Classes</h3>
      <div class="grid-3" style="margin-bottom:28px">${classCards}</div>
      <div class="card">
        <div class="card-header"><h4>All Students</h4><span class="text-muted text-sm">Click a student to view work &amp; give feedback</span></div>
        <div class="card-body" style="padding:0">
          ${students.length ? `
          <table class="student-table">
            <thead><tr>
              <th>Student</th><th>Class</th><th>Tasks done</th><th>Words learned</th><th>Streak</th><th>Status</th>
            </tr></thead>
            <tbody>${rows}</tbody>
          </table>` : '<p class="text-muted" style="padding:20px">No students yet. Share a class invite code so students can join.</p>'}
        </div>
      </div>`;
  },

  /* -------------------------------------------------------
     TEACHER PROFILE PAGE
  ------------------------------------------------------- */
  render_profile() {
    const container = document.getElementById('teacher-profile-container');
    if (!container) return;
    const u = this.currentUser;
    const classes = Auth.getClassesForTeacher(u.id);
    const students = Auth.getStudentsForTeacher(u.id);

    container.innerHTML = `
      <div style="max-width:600px">
        <div class="card" style="margin-bottom:20px">
          <div class="card-body">
            <div style="display:flex;align-items:center;gap:20px;margin-bottom:20px">
              <div class="user-avatar" style="width:64px;height:64px;font-size:24px;font-weight:700;border-radius:50%;background:linear-gradient(135deg,var(--color-primary),var(--color-purple));color:white;display:flex;align-items:center;justify-content:center">
                ${Utils.initials(u.name)}
              </div>
              <div>
                <h3 style="margin-bottom:4px">${Utils.escapeHTML(u.name)}</h3>
                <div style="color:var(--color-text-muted);font-size:13px">${Utils.escapeHTML(u.email)}</div>
                <div style="margin-top:6px"><span class="badge badge-purple">👩‍🏫 Teacher</span></div>
              </div>
            </div>
            <form id="teacher-profile-form">
              <div class="form-group">
                <label class="form-label">Display Name</label>
                <input type="text" class="form-input" id="tp-name" value="${Utils.escapeHTML(u.name)}">
              </div>
              <div class="form-group">
                <label class="form-label">Email</label>
                <input type="email" class="form-input" id="tp-email" value="${Utils.escapeHTML(u.email)}">
              </div>
              <div class="form-group">
                <label class="form-label">✨ My life motto (a phrase you love)</label>
                <input type="text" class="form-input" id="tp-motto" placeholder="e.g. Teaching is learning twice." value="${Utils.escapeHTML(u.motto || '')}">
              </div>
              <div class="form-group">
                <label class="form-label">🎨 My hobbies</label>
                <input type="text" class="form-input" id="tp-hobbies" placeholder="e.g. reading, hiking, photography" value="${Utils.escapeHTML(u.hobbies || '')}">
              </div>
              <div class="form-group">
                <label class="form-label">📝 About me</label>
                <textarea class="form-textarea" id="tp-about" rows="3" placeholder="A few words about yourself...">${Utils.escapeHTML(u.about || '')}</textarea>
              </div>
              <div id="tp-msg" style="display:none;color:var(--color-success);font-size:13px;margin-bottom:10px">✓ Profile updated!</div>
              <button type="submit" class="btn btn-primary">Save Changes</button>
            </form>
          </div>
        </div>
        <div class="card" style="margin-bottom:20px">
          <div class="card-header"><h4>My Stats</h4></div>
          <div class="card-body">
            <div class="grid-2" style="gap:12px">
              <div class="stat-card"><div class="stat-value">${classes.length}</div><div class="stat-label">Classes</div></div>
              <div class="stat-card"><div class="stat-value">${students.length}</div><div class="stat-label">Students</div></div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h4>Data &amp; Backup</h4></div>
          <div class="card-body">
            ${(window.Cloud && Cloud.enabled()) ? `
              <div style="background:var(--color-success-bg);border:1px solid #a6efc6;border-radius:10px;padding:14px;margin-bottom:14px">
                <div style="font-weight:600;font-size:14px;margin-bottom:4px">☁️ Cloud sync is on — automatic</div>
                <p style="font-size:12px;color:var(--color-text-muted);margin:0">
                  Classes, assignments and student data save to the cloud automatically and load on any device when you sign in.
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
                Classes, assignments and student data are saved on <strong>this device</strong>.
                Download a backup to move everything to another computer.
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

    document.getElementById('teacher-profile-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const upd = {
        name: document.getElementById('tp-name')?.value.trim(),
        email: document.getElementById('tp-email')?.value.trim(),
        motto: document.getElementById('tp-motto')?.value.trim() || '',
        hobbies: document.getElementById('tp-hobbies')?.value.trim() || '',
        about: document.getElementById('tp-about')?.value.trim() || ''
      };
      if (!upd.name || !upd.email) return;
      upd.avatar = Utils.initials(upd.name);          // keep stored initials in sync
      Auth.updateUser(u.id, upd);
      this.currentUser = Auth.getUserById(u.id);
      Utils.setText('#teacher-name', upd.name);
      document.querySelectorAll('.user-avatar, #teacher-avatar').forEach(el => { el.textContent = Utils.initials(upd.name); });
      Utils.toast('Profile updated!', 'success');
      this.render_profile();                          // re-render so the card heading updates too
    });
  },

  /* -------------------------------------------------------
     ASSIGNMENTS PAGE
  ------------------------------------------------------- */
  render_assignments() {
    const container = document.getElementById('assignments-container');
    if (!container) return;

    const taskTypeOptions = [
      { value: 'multiple-choice',  label: 'Multiple Choice' },
      { value: 'multi-select',     label: 'Multi-select' },
      { value: 'tfng',             label: 'True / False / Not Given' },
      { value: 'fill-blank',       label: 'Fill in the Blank' },
      { value: 'match',            label: 'Matching' },
      { value: 'output-prediction',label: 'Output prediction' },
      { value: 'short-answer',     label: 'Short answer' },
      { value: 'free-text',        label: 'Short writing' },
      { value: 'code-fix',         label: 'Code fix' },
      { value: 'code-writing',     label: 'Code writing' },
      { value: 'reflection',       label: 'Reflection' },
      { value: 'language-focus',   label: 'Language focus' }
    ];

    const classes  = Auth.getClassesForTeacher(this.currentUser.id);
    const students = Auth.getStudentsForTeacher(this.currentUser.id);

    container.innerHTML = `
      <div class="assignment-wizard">
        <div class="wizard-steps">
          <div class="wizard-step active" id="ws1">1. Module &amp; Units</div>
          <div class="wizard-step" id="ws2">2. Task types &amp; assignees</div>
        </div>
        <div class="wizard-body">
          <div id="wizard-step-content">
            <h3 style="margin-bottom:20px">Step 1 · Pick the content</h3>

            <div class="form-group">
              <label class="form-label">Module</label>
              <select class="form-select" id="assign-module" onchange="TeacherDashboard.assignFillUnits()">
                <option value="">-- Select a module --</option>
                ${CourseData.MODULES.map(m => `<option value="${m.id}">${Utils.escapeHTML(m.title)}</option>`).join('')}
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Units <span style="color:var(--color-text-muted);font-weight:400">(check one or more)</span></label>
              <div id="assign-units-list" style="border:1px solid var(--color-border);border-radius:8px;padding:8px;max-height:200px;overflow-y:auto;background:#fafbfc">
                <p class="text-muted" style="font-size:13px;margin:6px">Select a module first…</p>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Task types <span style="color:var(--color-text-muted);font-weight:400">(one or more)</span></label>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:4px">
                ${taskTypeOptions.map(t => `
                  <label style="display:flex;align-items:center;gap:8px;padding:6px 10px;border:1.5px solid var(--color-border);border-radius:8px;cursor:pointer;font-size:13px"
                    onmouseover="this.style.borderColor='var(--color-primary)'"
                    onmouseout="if(!this.querySelector('input').checked)this.style.borderColor='var(--color-border)'">
                    <input type="checkbox" value="${t.value}" class="assign-type-check"
                      onchange="this.closest('label').style.borderColor=this.checked?'var(--color-primary)':'var(--color-border)';this.closest('label').style.background=this.checked?'var(--color-primary-light)':'white'">
                    ${t.label}
                  </label>`).join('')}
              </div>
            </div>

            <h3 style="margin:24px 0 12px">Step 2 · Who gets it</h3>
            <div class="form-group">
              <label class="form-label">Assign to</label>
              <select class="form-select" id="assign-target-type"
                onchange="TeacherDashboard.assignTargetChanged(this.value)">
                <option value="all-classes">All my classes</option>
                <option value="class">A specific class</option>
                <option value="students">Specific student(s)</option>
              </select>
            </div>

            <div class="form-group" id="assign-target-class-group" style="display:none">
              <label class="form-label">Class</label>
              <select class="form-select" id="assign-target-class">
                ${classes.map(c => `<option value="${c.id}">${Utils.escapeHTML(c.title)} (${c.students.length} students)</option>`).join('')}
              </select>
            </div>

            <div class="form-group" id="assign-target-students-group" style="display:none">
              <label class="form-label">Students <span style="color:var(--color-text-muted);font-weight:400">(check one or more)</span></label>
              <div style="border:1px solid var(--color-border);border-radius:8px;padding:8px;max-height:180px;overflow-y:auto;background:#fafbfc">
                ${students.length ? students.map(s => {
                  const cls = classes.find(c => c.students.includes(s.id));
                  return `<label style="display:flex;align-items:center;gap:8px;padding:5px 8px;border-radius:6px;cursor:pointer;font-size:13px"
                    onmouseover="this.style.background='var(--color-primary-soft)'"
                    onmouseout="this.style.background=''">
                    <input type="checkbox" class="assign-student-check" value="${s.id}">
                    <span class="user-avatar" style="width:24px;height:24px;font-size:10px">${Utils.initials(s.name)}</span>
                    <span>${Utils.escapeHTML(s.name)} <span style="color:var(--color-text-muted);font-size:11px">${cls ? `· ${Utils.escapeHTML(cls.title)}` : ''}</span></span>
                  </label>`;
                }).join('') : '<p class="text-muted" style="font-size:13px;margin:6px">No students yet.</p>'}
              </div>
            </div>

            <div class="grid-2" style="gap:16px;margin-top:16px">
              <div class="form-group" style="margin:0">
                <label class="form-label">Deadline</label>
                <input type="date" class="form-input" id="assign-deadline"
                  value="${new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0]}">
              </div>
              <div class="form-group" style="margin:0">
                <label class="form-label">Instructions (optional)</label>
                <input type="text" class="form-input" id="assign-instructions" placeholder="Any special instructions…">
              </div>
            </div>

            <div style="display:flex;gap:8px;margin-top:18px">
              <button class="btn btn-primary" onclick="TeacherDashboard.createAssignmentV2()">✓ Create Assignment</button>
            </div>
          </div>
        </div>
      </div>

      <div class="card" style="margin-top:24px">
        <div class="card-header"><h3>Active Assignments</h3><span class="text-muted text-sm">Click an assignment to preview as student</span></div>
        <div class="card-body">
          ${this.renderAssignmentsList()}
        </div>
      </div>`;
  },

  assignFillUnits() {
    const modId = document.getElementById('assign-module')?.value;
    const mod   = CourseData.getModule(modId);
    const list  = document.getElementById('assign-units-list');
    if (!list) return;
    if (!mod)  { list.innerHTML = '<p class="text-muted" style="font-size:13px;margin:6px">Select a module first…</p>'; return; }
    list.innerHTML = mod.lessons.map(l => `
      <label style="display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:6px;cursor:pointer"
        onmouseover="this.style.background='var(--color-primary-soft)'"
        onmouseout="this.style.background=''">
        <input type="checkbox" class="assign-unit-check" value="${l.id}">
        <span style="font-size:13px">${Utils.escapeHTML(l.title)}
          <span style="color:var(--color-text-muted);font-size:11px">· ${l.tasks.length} exercises · ${l.xpReward} XP</span>
        </span>
      </label>`).join('');
  },

  assignTargetChanged(val) {
    document.getElementById('assign-target-class-group').style.display    = val === 'class'    ? 'block' : 'none';
    document.getElementById('assign-target-students-group').style.display = val === 'students' ? 'block' : 'none';
  },

  async createAssignmentV2() {
    const moduleId = document.getElementById('assign-module')?.value;
    const unitIds  = [...document.querySelectorAll('.assign-unit-check:checked')].map(c => c.value);
    const types    = [...document.querySelectorAll('.assign-type-check:checked')].map(c => c.value);
    const targetType = document.getElementById('assign-target-type')?.value || 'all-classes';
    const targetClassId    = document.getElementById('assign-target-class')?.value || null;
    const targetStudentIds = [...document.querySelectorAll('.assign-student-check:checked')].map(c => c.value);
    const deadline = document.getElementById('assign-deadline')?.value;
    const instructions = document.getElementById('assign-instructions')?.value || '';

    if (!moduleId)        { Utils.toast('Please select a module', 'error'); return; }
    if (!unitIds.length)  { Utils.toast('Please check at least one unit', 'error'); return; }
    if (!types.length)    { Utils.toast('Please check at least one task type', 'error'); return; }
    if (targetType === 'students' && !targetStudentIds.length) {
      Utils.toast('Please pick the student(s) this is for', 'error'); return;
    }

    const assignment = {
      id: Utils.uid(),
      teacherId: this.currentUser.id,
      moduleId, unitIds, taskTypes: types, type: types[0],
      targetType,
      targetClassId: targetType === 'class' ? targetClassId : null,
      targetStudentIds,
      deadline, instructions,
      createdAt: new Date().toISOString()
    };

    if (Auth.usingDB()) {
      try { assignment.id = await DB.createAssignment(assignment); }
      catch (e) { Utils.toast('Could not save assignment: ' + (e.message || e), 'error'); return; }
    }
    const assignments = Utils.load('assignments', []);
    assignments.push(assignment);
    Utils.save('assignments', assignments);
    Utils.toast('Assignment created 🎉', 'success');
    this.render_assignments();
  },

  /* Open an active assignment as a student would see it (first unit) */
  previewAssignment(assignmentId) {
    const a = Utils.load('assignments', []).find(x => x.id === assignmentId);
    if (!a) return;
    const firstUnit = (a.unitIds && a.unitIds[0])
      || CourseData.getModule(a.moduleId)?.lessons[0]?.id;
    if (firstUnit) window.location.href = `lesson.html?lesson=${firstUnit}`;
  },

  renderAssignmentsList() {
    const assignments = Utils.load('assignments', []).filter(a => a.teacherId === this.currentUser.id);
    if (!assignments.length) return '<p class="text-muted">No assignments created yet.</p>';
    const classes = Auth.getClassesForTeacher(this.currentUser.id);
    return assignments.map(a => {
      const mod = CourseData.getModule(a.moduleId);
      const isOverdue = a.deadline && new Date(a.deadline) < new Date();
      const unitNames = (a.unitIds || []).map(uid => mod?.lessons.find(l => l.id === uid)?.title).filter(Boolean);

      // Resolve assignee label
      let assignee = 'All my classes';
      if (a.targetType === 'class') {
        const cls = classes.find(c => c.id === a.targetClassId);
        assignee = cls ? `Class: ${cls.title}` : 'Class';
      } else if (a.targetType === 'students') {
        const n = (a.targetStudentIds || []).length;
        assignee = `${n} student${n === 1 ? '' : 's'}`;
      } else if (a.targetLevel) {
        assignee = a.targetLevel === 'all' ? 'All Levels' : `Level ${a.targetLevel}`;
      }

      return `
        <div style="display:flex;align-items:center;gap:14px;padding:14px 0;border-bottom:1px solid var(--color-border-soft);cursor:pointer"
          onclick="TeacherDashboard.previewAssignment('${a.id}')"
          onmouseover="this.style.background='var(--color-primary-soft)'"
          onmouseout="this.style.background=''">
          <div style="flex:1">
            <div style="font-weight:600;margin-bottom:2px">${Utils.escapeHTML(mod?.title || 'Module')}${unitNames.length ? ` · <span style="color:var(--color-text-muted);font-weight:400">${unitNames.length} unit${unitNames.length === 1 ? '' : 's'}</span>` : ''}</div>
            <div style="font-size:12px;color:var(--color-text-muted)">
              👥 ${Utils.escapeHTML(assignee)} &nbsp;·&nbsp;
              📅 Deadline: <span style="color:${isOverdue ? 'var(--color-danger)' : 'inherit'}">${Utils.formatDate(a.deadline)}</span>
              ${a.instructions ? `&nbsp;·&nbsp; 📝 ${Utils.escapeHTML(Utils.truncate(a.instructions, 40))}` : ''}
            </div>
          </div>
          ${isOverdue ? '<span class="badge badge-danger">Overdue</span>' : '<span class="badge badge-success">Active</span>'}
          <button class="btn btn-ghost btn-sm" onclick="event.stopPropagation();TeacherDashboard.previewAssignment('${a.id}')">👁️ Preview</button>
          <button class="btn btn-ghost btn-sm" onclick="event.stopPropagation();TeacherDashboard.deleteAssignment('${a.id}')">🗑️</button>
        </div>`;
    }).join('');
  },

  /* -------------------------------------------------------
     EDIT ASSIGNMENT
  ------------------------------------------------------- */
  openEditAssignment(assignmentId) {
    const assignments = Utils.load('assignments', []);
    const a = assignments.find(x => x.id === assignmentId);
    if (!a) return;
    this._editAssignmentId = assignmentId;

    const el = id => document.getElementById(id);
    const levels = [['all','All Levels'],['1','Level 1 — Basic'],['2','Level 2 — Intermediate'],['3','Level 3 — Advanced']];
    el('edit-assign-class').innerHTML    = levels.map(([v,t]) => `<option value="${v}" ${v===(a.targetLevel||'all')?'selected':''}>${t}</option>`).join('');
    el('edit-assign-module').innerHTML   = CourseData.MODULES.map(m => `<option value="${m.id}" ${m.id===a.moduleId?'selected':''}>${Utils.escapeHTML(m.title)}</option>`).join('');
    el('edit-assign-deadline').value     = a.deadline || '';
    el('edit-assign-mode').value         = a.mode || 'uniform';
    el('edit-assign-instructions').value = a.instructions || '';

    Utils.showModal('modal-edit-assignment');
  },

  saveEditAssignment() {
    const id = this._editAssignmentId;
    if (!id) return;
    const assignments = Utils.load('assignments', []);
    const idx = assignments.findIndex(a => a.id === id);
    if (idx < 0) return;

    const el = x => document.getElementById(x)?.value;
    assignments[idx] = {
      ...assignments[idx],
      targetLevel:  el('edit-assign-class'),
      moduleId:     el('edit-assign-module'),
      deadline:     el('edit-assign-deadline'),
      mode:         el('edit-assign-mode'),
      instructions: el('edit-assign-instructions'),
      updatedAt:    new Date().toISOString()
    };
    Utils.save('assignments', assignments);
    Utils.toast('Assignment updated!', 'success');
    Utils.hideModal('modal-edit-assignment');
    this.render_assignments();
  },

  async deleteAssignment(assignmentId) {
    if (!confirm('Delete this assignment?')) return;
    if (Auth.usingDB()) { try { await DB.deleteAssignment(assignmentId); } catch (e) { console.warn(e); } }
    const assignments = Utils.load('assignments', []).filter(a => a.id !== assignmentId);
    Utils.save('assignments', assignments);
    Utils.toast('Assignment deleted', 'info');
    this.render_assignments();
  },

  _assignDraft: {},
  selectedMode: 'uniform',

  wizardStep2() {
    const targetLevel = document.getElementById('assign-level')?.value || 'all';
    const moduleId    = document.getElementById('assign-module')?.value;
    const checked     = [...document.querySelectorAll('.assign-type-check:checked')].map(c => c.value);

    if (!moduleId) { Utils.toast('Please select a module', 'error'); return; }
    if (!checked.length) { Utils.toast('Select at least one task type', 'error'); return; }

    const mod = CourseData.getModule(moduleId);
    this._assignDraft = { targetLevel, moduleId, taskTypes: checked };
    this.selectedMode = 'uniform';

    document.getElementById('ws1').classList.add('done');
    document.getElementById('ws2').classList.add('active');
    document.getElementById('ws3').classList.add('active');

    // Build preview cards for each selected task type
    const previewCards = checked.map(type => {
      // Find a real task of this type from the module, or generate a placeholder
      const realTask = mod?.lessons.flatMap(l => l.tasks).find(t => t.type === type);
      const label = Utils.taskTypeLabel(type);
      return `
        <div class="assignment-preview-card" id="preview-${type}" style="border:1.5px solid var(--color-border);border-radius:10px;padding:16px;margin-bottom:12px">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
            <span class="badge badge-primary">${label}</span>
            <span style="font-size:12px;color:var(--color-text-muted);flex:1">${realTask ? Utils.truncate(realTask.prompt, 80) : 'Task will be generated for students'}</span>
            <div style="display:flex;gap:6px">
              <button class="btn btn-ghost btn-sm" title="Keep" onclick="TeacherDashboard.previewKeep('${type}')" style="color:var(--color-success)">✓ Keep</button>
              <button class="btn btn-ghost btn-sm" title="Remove" onclick="TeacherDashboard.previewRemove('${type}')" style="color:var(--color-danger)">✕ Remove</button>
            </div>
          </div>
          ${realTask?.options ? `
            <div style="display:flex;flex-direction:column;gap:4px">
              ${realTask.options.map((o,i)=>`<div style="font-size:12px;padding:4px 8px;background:${o.id===realTask.correct?'var(--color-success-bg)':'var(--color-surface-alt)'};border-radius:6px">${String.fromCharCode(65+i)}. ${Utils.escapeHTML(o.text)} ${o.id===realTask.correct?'✓':''}</div>`).join('')}
            </div>` : ''}
          ${realTask?.pairs ? `
            <div style="font-size:12px;color:var(--color-text-muted)">${realTask.pairs.map(p=>`${Utils.escapeHTML(p.term)} → ${Utils.escapeHTML(p.def)}`).join(' &nbsp;|&nbsp; ')}</div>` : ''}
          ${realTask?.template ? `<div style="font-size:12px;background:var(--color-surface-alt);padding:6px 10px;border-radius:6px">${Utils.escapeHTML(realTask.template)}</div>` : ''}
        </div>`;
    }).join('');

    document.getElementById('wizard-step-content').innerHTML = `
      <h3 style="margin-bottom:4px">Step 2: Preview & Configure</h3>
      <p style="font-size:13px;color:var(--color-text-muted);margin-bottom:20px">Review the selected task types. Keep, remove, or adjust before sending.</p>

      <div id="assignment-preview-area">${previewCards}</div>

      <div class="mode-toggle" style="margin:16px 0">
        <div class="mode-toggle-card selected" id="mode-uniform" onclick="TeacherDashboard.selectMode('uniform')">
          <div style="font-size:24px;margin-bottom:6px">📋</div>
          <h4 style="font-size:13px">Uniform</h4>
          <p style="font-size:11px">Same tasks for all students</p>
        </div>
        <div class="mode-toggle-card" id="mode-individual" onclick="TeacherDashboard.selectMode('individual')">
          <div style="font-size:24px;margin-bottom:6px">🎯</div>
          <h4 style="font-size:13px">Individual</h4>
          <p style="font-size:11px">AI generates unique tasks per student</p>
        </div>
      </div>

      <div class="grid-2" style="gap:12px;margin-bottom:16px">
        <div class="form-group" style="margin:0">
          <label class="form-label">Deadline</label>
          <input type="date" class="form-input" id="assign-deadline" value="${new Date(Date.now() + 7*86400000).toISOString().split('T')[0]}">
        </div>
        <div class="form-group" style="margin:0">
          <label class="form-label">Instructions for students (optional)</label>
          <input type="text" class="form-input" id="assign-instructions" placeholder="Any special instructions...">
        </div>
      </div>

      <div style="display:flex;gap:8px">
        <button class="btn btn-secondary" onclick="TeacherDashboard.render_assignments()">← Back</button>
        <button class="btn btn-primary" onclick="TeacherDashboard.createAssignment()">✓ Create Assignment</button>
      </div>`;
  },

  previewKeep(type) {
    const card = document.getElementById(`preview-${type}`);
    if (card) { card.style.borderColor = 'var(--color-success)'; card.style.background = 'var(--color-success-bg)'; }
  },

  previewRemove(type) {
    const card = document.getElementById(`preview-${type}`);
    if (card) {
      card.style.opacity = '0.35';
      card.style.pointerEvents = 'none';
      this._assignDraft.taskTypes = (this._assignDraft.taskTypes || []).filter(t => t !== type);
    }
  },

  selectMode(mode) {
    this.selectedMode = mode;
    document.getElementById('mode-uniform')?.classList.toggle('selected', mode === 'uniform');
    document.getElementById('mode-individual')?.classList.toggle('selected', mode === 'individual');
  },

  createAssignment() {
    const draft = this._assignDraft || {};
    const types = draft.taskTypes || [];
    if (!types.length) { Utils.toast('No task types selected — restore at least one', 'error'); return; }

    const deadline = document.getElementById('assign-deadline')?.value;
    const assignment = {
      id: Utils.uid(),
      teacherId: this.currentUser.id,
      targetLevel: draft.targetLevel || 'all',
      moduleId: draft.moduleId,
      taskTypes: types,
      type: types[0],  // backward-compat field
      mode: this.selectedMode,
      deadline,
      instructions: document.getElementById('assign-instructions')?.value || '',
      createdAt: new Date().toISOString()
    };
    const assignments = Utils.load('assignments', []);
    assignments.push(assignment);
    Utils.save('assignments', assignments);
    Utils.toast('Assignment created successfully! 🎉', 'success');
    this.render_assignments();
  },

  /* -------------------------------------------------------
     ANALYTICS PAGE
  ------------------------------------------------------- */
  render_analytics() {
    const container = document.getElementById('analytics-container');
    if (!container) return;

    const classes = Auth.getClassesForTeacher(this.currentUser.id);
    if (!classes.length) { container.innerHTML = '<p class="text-muted">Create a class first to see analytics.</p>'; return; }

    const classId  = this.selectedClassId || classes[0].id;
    const analytics = Progress.getClassAnalytics(classId);
    if (!analytics) return;

    container.innerHTML = `
      <div style="display:flex;align-items:center;gap:16px;margin-bottom:24px">
        <h3>Analytics for:</h3>
        <select class="form-select" style="width:auto" onchange="TeacherDashboard.selectedClassId=this.value;TeacherDashboard.render_analytics()">
          ${classes.map(c => `<option value="${c.id}" ${c.id===classId?'selected':''}>${Utils.escapeHTML(c.title)}</option>`).join('')}
        </select>
      </div>

      <div class="analytics-grid">
        <div class="stat-card"><div class="stat-value">${analytics.avgScore}%</div><div class="stat-label">Avg. Score</div></div>
        <div class="stat-card"><div class="stat-value">${analytics.accuracy}%</div><div class="stat-label">Accuracy</div></div>
        <div class="stat-card"><div class="stat-value">${analytics.completionRate}%</div><div class="stat-label">Completion Rate</div></div>
      </div>

      ${analytics.hardestTypes?.length ? `
        <div class="card" style="margin-bottom:16px">
          <div class="card-header"><h4>⚠️ Most Difficult Task Types</h4></div>
          <div class="card-body">
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              ${analytics.hardestTypes.map(t => `<span class="badge badge-warning">${Utils.taskTypeLabel(t)}</span>`).join('')}
            </div>
          </div>
        </div>` : ''}

      <div class="card">
        <div class="card-header">
          <h4>Student Performance</h4>
          <button class="btn btn-primary btn-sm" onclick="TeacherDashboard.generateAllRecommendations('${classId}')">🤖 Generate AI Recommendations</button>
        </div>
        <div class="card-body" style="padding:0">
          <table class="student-table">
            <thead><tr>
              <th>Student</th><th>Level</th><th>Accuracy</th><th>Tasks Done</th><th>Status</th><th>Actions</th>
            </tr></thead>
            <tbody>
              ${analytics.studentSummaries.map(s => `<tr>
                <td><div style="display:flex;align-items:center;gap:8px">
                  <div class="user-avatar" style="width:28px;height:28px;font-size:11px">${Utils.initials(s.name)}</div>
                  ${Utils.escapeHTML(s.name)}
                </div></td>
                <td>${Utils.levelBadge(s.level)}</td>
                <td>
                  <div style="display:flex;align-items:center;gap:8px">
                    <div class="progress-bar-wrap" style="width:80px"><div class="progress-bar-fill" style="width:${s.accuracy}%"></div></div>
                    <span style="font-size:12px">${s.accuracy}%</span>
                  </div>
                </td>
                <td>${s.tasksCompleted}</td>
                <td>${(() => { const st = TeacherDashboard.studentStatus(s.userId); return `<span class="badge ${st.cls}">${st.label}</span>`; })()}</td>
                <td>
                  <button class="btn btn-ghost btn-sm" onclick="TeacherDashboard.viewStudent('${s.userId}')">📊 Details</button>
                </td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`;
  },

  /* -------------------------------------------------------
     STUDENT DETAIL VIEW
  ------------------------------------------------------- */
  viewStudent(userId) {
    const student = Auth.getUserById(userId);
    if (!student) return;

    const stats    = Progress.getStats(userId);
    const vocab    = Utils.load(`vocab_${userId}`, []);
    const attempts = Utils.load(`progress_${userId}`, []);   // correct key
    const earned   = Progress.getEarnedBadges(userId);
    const allTasks = CourseData.getAllTasks ? CourseData.getAllTasks() : [];

    /* --- header --- */
    const headerEl = document.getElementById('sd-header');
    if (headerEl) headerEl.innerHTML = `
      <div style="display:flex;align-items:center;gap:16px">
        <div class="user-avatar" style="width:56px;height:56px;font-size:20px;background:linear-gradient(135deg,var(--color-primary),var(--color-purple));color:white;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;flex-shrink:0">${Utils.initials(student.name)}</div>
        <div>
          <h3 style="margin:0 0 4px">${Utils.escapeHTML(student.name)}</h3>
          <div style="font-size:13px;color:var(--color-text-muted)">${Utils.escapeHTML(student.email)}</div>
          <div style="margin-top:6px;display:flex;gap:8px;flex-wrap:wrap">
            <span class="badge badge-primary">⚡ ${student.xp || 0} XP</span>
            <span class="badge badge-warning">🔥 ${student.streak || 0} day streak</span>
            ${(() => { const st = TeacherDashboard.studentStatus(student.id); return `<span class="badge ${st.cls}">${st.label}</span>`; })()}
          </div>
        </div>
      </div>
      <div class="grid-2" style="gap:12px;margin-top:20px">
        <div class="stat-card"><div class="stat-value">${stats.total}</div><div class="stat-label">Tasks Done</div></div>
        <div class="stat-card"><div class="stat-value">${stats.accuracy}%</div><div class="stat-label">Accuracy</div></div>
        <div class="stat-card"><div class="stat-value">${vocab.length}</div><div class="stat-label">Words Saved</div></div>
        <div class="stat-card"><div class="stat-value">${earned.length}</div><div class="stat-label">Badges</div></div>
      </div>`;

    /* --- module progress tab --- */
    const modEl = document.getElementById('sd-modules');
    if (modEl) modEl.innerHTML = CourseData.MODULES.map(mod => {
      const pct = Progress.getModuleProgress(userId, mod.id);
      const modAttempts = attempts.filter(a => a.moduleId === mod.id);
      const modCorrect  = modAttempts.filter(a => a.isCorrect).length;
      const modAcc      = modAttempts.length ? Math.round(modCorrect / modAttempts.length * 100) : 0;

      const lessonRows = mod.lessons.map(lesson => {
        const lDone  = Progress.isLessonCompleted(userId, lesson.id);
        const lPct   = Progress.getLessonProgress(userId, lesson.id);
        const lAtts  = attempts.filter(a => a.lessonId === lesson.id);
        const lWrong = lAtts.filter(a => !a.isCorrect);

        return `
          <div style="padding:10px 16px;border-top:1px solid var(--color-border-soft)">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">
              <span style="font-size:16px">${lDone ? '✅' : lPct > 0 ? '🔄' : '⭕'}</span>
              <span style="font-weight:500;font-size:13px">${Utils.escapeHTML(lesson.title)}</span>
              <span class="badge ${lDone ? 'badge-success' : lPct > 0 ? 'badge-warning' : ''}" style="margin-left:auto">${lDone ? 'Complete' : lPct > 0 ? lPct + '% done' : 'Not started'}</span>
            </div>
            ${lWrong.length ? `
              <div style="margin-left:26px">
                <div style="font-size:11px;font-weight:600;color:var(--color-danger);margin-bottom:4px">⚠️ ${lWrong.length} incorrect answer${lWrong.length > 1 ? 's' : ''}</div>
                ${lWrong.slice(0, 3).map(w => {
                  const taskData = allTasks.find(t => t.id === w.taskId);
                  return `<div style="font-size:11px;background:var(--color-danger-bg);border-radius:6px;padding:4px 8px;margin-bottom:3px;color:var(--color-text)">
                    <strong>${Utils.escapeHTML(Utils.taskTypeLabel(taskData?.type || '') || 'Task')}:</strong>
                    ${Utils.escapeHTML(Utils.truncate(taskData?.prompt || '', 60))}
                  </div>`;
                }).join('')}
                ${lWrong.length > 3 ? `<div style="font-size:11px;color:var(--color-text-muted)">+${lWrong.length - 3} more mistakes</div>` : ''}
              </div>` : ''}
          </div>`;
      }).join('');

      return `
        <div class="card" style="margin-bottom:12px">
          <div class="card-header" style="cursor:pointer" onclick="this.nextElementSibling.classList.toggle('hidden')">
            <div style="display:flex;align-items:center;gap:12px;flex:1">
              <span style="font-size:22px">${mod.icon}</span>
              <div style="flex:1">
                <div style="font-weight:600">${Utils.escapeHTML(mod.title)}</div>
                <div style="font-size:11px;color:var(--color-text-muted)">${Utils.capitalize(mod.level)} · ${modAttempts.length} attempts · ${modAcc}% accuracy</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                <div class="progress-bar-wrap" style="width:80px"><div class="progress-bar-fill" style="width:${pct}%;background:${mod.color}"></div></div>
                <span style="font-size:12px;font-weight:600">${pct}%</span>
              </div>
            </div>
          </div>
          <div class="card-body" style="padding:0">${lessonRows || '<div style="padding:12px 16px;color:var(--color-text-muted);font-size:13px">No activity yet</div>'}</div>
        </div>`;
    }).join('');

    /* --- task history tab --- */
    const histEl = document.getElementById('sd-history');
    const recent = attempts.slice(-30).reverse();
    if (histEl) histEl.innerHTML = recent.length ? `
      <table style="width:100%;border-collapse:collapse;font-size:13px">
        <thead><tr style="border-bottom:2px solid var(--color-border)">
          <th style="text-align:left;padding:8px 12px;color:var(--color-text-muted);font-weight:600">Task</th>
          <th style="padding:8px 12px;color:var(--color-text-muted);font-weight:600">Type</th>
          <th style="padding:8px 12px;color:var(--color-text-muted);font-weight:600">Score</th>
          <th style="padding:8px 12px;color:var(--color-text-muted);font-weight:600">Result</th>
          <th style="padding:8px 12px;color:var(--color-text-muted);font-weight:600">Date</th>
        </tr></thead>
        <tbody>
          ${recent.map(a => {
            const td = allTasks.find(t => t.id === a.taskId);
            return `<tr style="border-bottom:1px solid var(--color-border-soft)">
              <td style="padding:8px 12px;max-width:200px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis" title="${Utils.escapeHTML(td?.prompt || '')}">${Utils.escapeHTML(Utils.truncate(td?.prompt || '—', 50))}</td>
              <td style="padding:8px 12px;text-align:center"><span class="badge">${Utils.taskTypeLabel(td?.type || '') || '—'}</span></td>
              <td style="padding:8px 12px;text-align:center;font-weight:600">${a.score || 0}%</td>
              <td style="padding:8px 12px;text-align:center">${a.isCorrect ? '<span class="badge badge-success">✓ Correct</span>' : '<span class="badge badge-danger">✗ Wrong</span>'}</td>
              <td style="padding:8px 12px;color:var(--color-text-muted);white-space:nowrap">${Utils.formatDate(a.completedAt)}</td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>` : '<p class="text-muted" style="padding:20px">No task history yet.</p>';

    /* --- vocab tab --- */
    const vocabEl = document.getElementById('sd-vocab');
    const difficult = vocab.filter(w => (w.masteryLevel || 0) < 2);
    if (vocabEl) vocabEl.innerHTML = `
      <div style="margin-bottom:16px">
        <div style="font-size:13px;font-weight:600;margin-bottom:8px;color:var(--color-danger)">⚠️ Words needing review (mastery &lt; 2): ${difficult.length}</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px">
          ${difficult.slice(0, 20).map(w => `<span class="badge badge-danger" style="font-size:12px">${Utils.escapeHTML(w.word)}</span>`).join('') || '<span class="text-muted">None — great job!</span>'}
        </div>
      </div>
      <div>
        <div style="font-size:13px;font-weight:600;margin-bottom:8px;color:var(--color-success)">✅ Mastered words (mastery ≥ 4): ${vocab.filter(w=>(w.masteryLevel||0)>=4).length} of ${vocab.length}</div>
        <div class="progress-bar-wrap" style="height:10px"><div class="progress-bar-fill" style="width:${vocab.length ? Math.round(vocab.filter(w=>(w.masteryLevel||0)>=4).length/vocab.length*100) : 0}%;background:var(--color-success)"></div></div>
      </div>`;

    /* Populate lesson dropdown for recommendation target */
    const lessonSelect = document.getElementById('rec-target-lesson');
    if (lessonSelect) {
      lessonSelect.innerHTML = '<option value="">-- Select lesson --</option>' +
        CourseData.MODULES.flatMap(m => m.lessons).map(l =>
          `<option value="${l.id}">${Utils.escapeHTML(l.title)}</option>`
        ).join('');
    }
    /* Reset target type */
    const targetType = document.getElementById('rec-target-type');
    if (targetType) { targetType.value = 'general'; }
    const lessonGroup = document.getElementById('rec-lesson-group');
    if (lessonGroup) lessonGroup.style.display = 'none';

    /* show modal and switch to overview tab */
    this._viewingStudentId = userId;
    Utils.showModal('modal-student-detail');
    this.sdSwitchTab('overview');
  },

  sdSwitchTab(tab) {
    document.querySelectorAll('.sd-tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    document.querySelectorAll('.sd-tab-content').forEach(c => c.classList.toggle('hidden', c.dataset.tab !== tab));
  },

  async generateStudentRec() {
    const userId = this._viewingStudentId;
    if (!userId) return;
    const student = Auth.getUserById(userId);
    const stats   = Progress.getStats(userId);
    const vocab   = Utils.load(`vocab_${userId}`, []);
    const difficult = vocab.filter(w => (w.masteryLevel || 0) < 2).map(w => w.word).slice(0, 5);

    const recBtn = document.getElementById('sd-gen-rec-btn');
    if (recBtn) { recBtn.disabled = true; recBtn.textContent = '⏳ Generating...'; }

    // Determine target: general or specific lesson
    const targetType   = document.getElementById('rec-target-type')?.value || 'general';
    const targetLesson = document.getElementById('rec-target-lesson')?.value || '';
    const lessonTitle  = targetLesson
      ? CourseData.MODULES.flatMap(m => m.lessons).find(l => l.id === targetLesson)?.title || ''
      : '';

    try {
      const analytics = Progress.getClassAnalytics(this.selectedClassId || '');
      const text = await AIAgent.generateStudentRecommendation({
        name: student.name,
        level: student.level,
        avgScore: stats.accuracy,
        weakAreas: analytics?.hardestTypes || [],
        difficultWords: difficult,
        completedModules: Object.keys(stats.moduleMap || {}),
        targetLesson: lessonTitle || null
      });

      const recs = Utils.load('recommendations', []);
      const existing = recs.findIndex(r => r.studentId === userId && r.teacherId === this.currentUser.id);
      const rec = {
        id: Utils.uid(),
        studentId: userId,
        teacherId: this.currentUser.id,
        generatedText: text,
        editedText: text,
        status: 'draft',
        targetType,
        lessonId: targetLesson || null,
        lessonTitle: lessonTitle || null,
        createdAt: new Date().toISOString()
      };
      if (existing >= 0) recs[existing] = rec; else recs.push(rec);
      Utils.save('recommendations', recs);

      const recArea = document.getElementById('sd-rec-area');
      if (recArea) recArea.innerHTML = `
        <div style="margin-top:16px">
          <div style="font-size:12px;font-weight:600;color:var(--color-text-muted);margin-bottom:8px">AI RECOMMENDATION (editable)</div>
          <textarea class="form-textarea" id="sd-rec-text" rows="5">${Utils.escapeHTML(text)}</textarea>
          <div style="display:flex;gap:8px;margin-top:8px">
            <button class="btn btn-success btn-sm" onclick="TeacherDashboard.sendRecFromDetail()">📤 Send to Student</button>
          </div>
        </div>`;
    } catch (e) {
      Utils.toast('AI error: ' + (e.message || 'Try again'), 'error');
    }
    if (recBtn) { recBtn.disabled = false; recBtn.textContent = '🤖 Generate AI Recommendation'; }
  },

  sendRecFromDetail() {
    const userId = this._viewingStudentId;
    const text   = document.getElementById('sd-rec-text')?.value;
    if (!text) return;
    const recs = Utils.load('recommendations', []);
    const existing = recs.findIndex(r => r.studentId === userId && r.teacherId === this.currentUser.id);
    if (existing >= 0) { recs[existing].editedText = text; recs[existing].status = 'sent'; }
    Utils.save('recommendations', recs);
    if (Auth.usingDB() && existing >= 0) DB.saveRecommendation(recs[existing]).catch(e => console.warn(e));
    Utils.toast('Recommendation sent to student!', 'success');
  },

  async generateAllRecommendations(classId) {
    const analytics = Progress.getClassAnalytics(classId);
    if (!analytics) return;
    Utils.toast('Generating AI recommendations...', 'info');

    for (const s of analytics.studentSummaries) {
      try {
        const user = Auth.getUserById(s.userId);
        const vocab = Utils.load(`vocab_${s.userId}`, []);
        const difficultWords = vocab.filter(w => w.masteryLevel < 2).map(w => w.word).slice(0, 5);

        const text = await AIAgent.generateStudentRecommendation({
          name: user.name,
          level: user.level,
          avgScore: s.avgScore,
          weakAreas: analytics.hardestTypes,
          difficultWords,
          completedModules: Object.keys(Progress.getStats(s.userId).moduleMap)
        });

        const recs = Utils.load('recommendations', []);
        const existing = recs.findIndex(r => r.studentId === s.userId);
        const rec = { id: Utils.uid(), studentId: s.userId, teacherId: this.currentUser.id, generatedText: text, editedText: text, status: 'draft', createdAt: new Date().toISOString() };
        if (existing >= 0) recs[existing] = rec; else recs.push(rec);
        Utils.save('recommendations', recs);
      } catch (e) { console.error('Rec error for', s.userId, e); }
    }
    Utils.toast('Recommendations generated! Open a student to review.', 'success');
    this.showPage('students');
  },

  /* -------------------------------------------------------
     RECOMMENDATIONS PAGE
  ------------------------------------------------------- */
  render_recommendations() {
    const container = document.getElementById('recommendations-container');
    if (!container) return;

    const recs = Utils.load('recommendations', []).filter(r => r.teacherId === this.currentUser.id);
    if (!recs.length) {
      container.innerHTML = `
        <div style="text-align:center;padding:60px;color:var(--color-text-muted)">
          <div style="font-size:48px;margin-bottom:16px">🤖</div>
          <h3>No recommendations yet</h3>
          <p>Go to Analytics → Generate AI Recommendations</p>
        </div>`;
      return;
    }

    container.innerHTML = recs.map(rec => {
      const student = Auth.getUserById(rec.studentId);
      return `
        <div class="recommendation-card">
          <div class="recommendation-card-header">
            <div class="rec-student-info">
              <div class="user-avatar">${Utils.initials(student?.name || 'ST')}</div>
              <div>
                <div style="font-weight:600">${Utils.escapeHTML(student?.name || 'Student')}</div>
                <div style="font-size:12px;color:var(--color-text-muted);margin-top:2px">
                  ${rec.lessonTitle
                    ? `<span class="badge badge-primary">📖 ${Utils.escapeHTML(rec.lessonTitle)}</span>`
                    : '<span class="badge badge-gray">💬 General</span>'}
                </div>
              </div>
            </div>
            <span class="badge ${rec.status === 'sent' ? 'badge-success' : 'badge-warning'}">${rec.status}</span>
          </div>
          <textarea class="rec-edit-area" id="rec-${rec.id}" rows="4">${Utils.escapeHTML(rec.editedText)}</textarea>
          <div style="display:flex;gap:8px;margin-top:8px">
            <button class="btn btn-secondary btn-sm" onclick="TeacherDashboard.saveRec('${rec.id}')">💾 Save</button>
            <button class="btn btn-success btn-sm" onclick="TeacherDashboard.sendRec('${rec.id}')">📤 Send to Student</button>
          </div>
        </div>`;
    }).join('');
  },

  saveRec(recId) {
    const text = document.getElementById(`rec-${recId}`)?.value;
    const recs = Utils.load('recommendations', []);
    const idx = recs.findIndex(r => r.id === recId);
    if (idx >= 0) {
      recs[idx].editedText = text; Utils.save('recommendations', recs);
      if (Auth.usingDB()) DB.saveRecommendation(recs[idx]).catch(e => console.warn(e));
      Utils.toast('Saved!', 'success');
    }
  },

  sendRec(recId) {
    const recs = Utils.load('recommendations', []);
    const idx = recs.findIndex(r => r.id === recId);
    if (idx >= 0) {
      recs[idx].status = 'sent'; Utils.save('recommendations', recs);
      if (Auth.usingDB()) DB.saveRecommendation(recs[idx]).catch(e => console.warn(e));
      Utils.toast('Recommendation sent to student!', 'success');
      this.render_recommendations && this.render_recommendations();
    }
  },

  /* -------------------------------------------------------
     WORKSHEETS PAGE — per-unit, full content, stage-ordered
  ------------------------------------------------------- */
  render_worksheets() {
    const container = document.getElementById('worksheets-container');
    if (!container) return;

    container.innerHTML = `
      <div class="card" style="margin-bottom:24px">
        <div class="card-header"><h3>Generate Worksheet</h3></div>
        <div class="card-body">
          <div class="grid-3" style="gap:16px;margin-bottom:16px">
            <div class="form-group" style="margin:0">
              <label class="form-label">Module</label>
              <select class="form-select" id="ws-module" onchange="TeacherDashboard.wsFillUnits()">
                <option value="">-- Select module --</option>
                ${CourseData.MODULES.map(m => `<option value="${m.id}">${Utils.escapeHTML(m.title)}</option>`).join('')}
              </select>
            </div>
            <div class="form-group" style="margin:0">
              <label class="form-label">Unit</label>
              <select class="form-select" id="ws-unit">
                <option value="">-- Select unit --</option>
              </select>
            </div>
            <div class="form-group" style="margin:0">
              <label class="form-label">Variant</label>
              <select class="form-select" id="ws-type">
                <option value="student">Student worksheet</option>
                <option value="teacher">Teacher answer key</option>
              </select>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-primary" onclick="TeacherDashboard.generateWorksheet()">📄 Generate worksheet</button>
            <button class="btn btn-secondary" onclick="window.print()">🖨️ Print / Save as PDF</button>
            <button class="btn btn-secondary" onclick="TeacherDashboard.downloadWorksheet()">⬇️ Download HTML</button>
          </div>
        </div>
      </div>
      <div id="worksheet-preview-area"></div>`;
  },

  wsFillUnits() {
    const modId = document.getElementById('ws-module')?.value;
    const sel = document.getElementById('ws-unit');
    if (!sel) return;
    const mod = CourseData.getModule(modId);
    sel.innerHTML = '<option value="">-- Select unit --</option>' +
      (mod ? mod.lessons.map(l => `<option value="${l.id}">${Utils.escapeHTML(l.title)}</option>`).join('') : '');
  },

  /* Render a single task in worksheet style — preserves type-specific structure */
  _wsRenderTask(task, n, wsType) {
    const isTeacher = wsType === 'teacher';
    const promptHTML = `<p style="font-size:14px;margin:8px 0;line-height:1.5">${Utils.escapeHTML(task.prompt)}</p>`;
    let body = '';

    switch (task.type) {
      case 'multiple-choice':
      case 'command':
      case 'error-analysis':
        body = `<div class="worksheet-answer-lines">${(task.options || []).map((o, i) =>
          `<div style="padding:4px 0;font-size:13px">☐ ${String.fromCharCode(65 + i)}. ${Utils.escapeHTML(o.text)}${isTeacher && o.id === task.correct ? ' &nbsp;✓' : ''}</div>`
        ).join('')}</div>`;
        break;
      case 'fill-blank':
        body = `<div style="font-size:13px;line-height:1.9;background:#fafbfc;padding:10px 14px;border-radius:6px;border:1px solid #e1e4e8">${Utils.escapeHTML((task.template || '').replace(/\[BLANK\d+\]/g, '_______'))}</div>`;
        if (isTeacher) body += `<div style="background:#f0fff4;border:1px solid #aeefc4;border-radius:6px;padding:8px;margin-top:6px;font-size:12px"><strong>Answers:</strong> ${(task.blanks || []).map(b => `${b.id} = ${Utils.escapeHTML(b.answer || '')}`).join(', ')}</div>`;
        break;
      case 'match':
        body = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:13px">
          <div><strong>Term</strong>${(task.pairs || []).map(p => `<div style="padding:4px 0">• ${Utils.escapeHTML(p.term)}</div>`).join('')}</div>
          <div><strong>Definition</strong>${Utils.shuffle((task.pairs || []).map(p => p.def)).map(d => `<div style="padding:4px 0">• ${Utils.escapeHTML(d)}</div>`).join('')}</div>
        </div>`;
        if (isTeacher) body += `<div style="background:#f0fff4;border:1px solid #aeefc4;border-radius:6px;padding:8px;margin-top:6px;font-size:12px"><strong>Pairs:</strong> ${(task.pairs || []).map(p => `${Utils.escapeHTML(p.term)} → ${Utils.escapeHTML(p.def)}`).join(' &nbsp;|&nbsp; ')}</div>`;
        break;
      case 'free-text':
      case 'short-writing':
      case 'reflection':
      case 'discussion':
        body = isTeacher
          ? `<div style="background:#f0fff4;border:1px solid #aeefc4;border-radius:6px;padding:8px;font-size:12px"><strong>Suggested keywords:</strong> ${(task.correctKeywords || []).join(', ') || '—'}</div>`
          : `<div class="worksheet-answer-lines">${Array.from({ length: 5 }, () => '<div class="answer-line"></div>').join('')}</div>`;
        break;
      case 'code-fix':
        body = `<div style="font-family:monospace;font-size:12px;background:#fafbfc;padding:8px;border:1px solid #e1e4e8;border-radius:6px;white-space:pre-wrap">${Utils.escapeHTML(task.buggyCode || '')}</div>`;
        if (isTeacher) body += `<div style="background:#f0fff4;border:1px solid #aeefc4;border-radius:6px;padding:8px;margin-top:6px;font-size:11px;font-family:monospace;white-space:pre-wrap"><strong>Fix:</strong>\n${Utils.escapeHTML(task.correctCode || '')}</div>`;
        else body += `<div class="worksheet-answer-lines">${Array.from({ length: 4 }, () => '<div class="answer-line"></div>').join('')}</div>`;
        break;
      default:
        body = `<div class="worksheet-answer-lines">${Array.from({ length: 3 }, () => '<div class="answer-line"></div>').join('')}</div>`;
    }
    return `<div class="worksheet-task" style="margin-bottom:18px;page-break-inside:avoid">
      <div class="worksheet-task-num" style="font-weight:700;font-size:13px;color:#333">Exercise ${n}</div>
      ${promptHTML}${body}
    </div>`;
  },

  async generateWorksheet() {
    const moduleId = document.getElementById('ws-module')?.value;
    const unitId   = document.getElementById('ws-unit')?.value;
    const wsType   = document.getElementById('ws-type')?.value;
    const mod = CourseData.getModule(moduleId);
    if (!mod) { Utils.toast('Please select a module', 'error'); return; }

    // Worksheet built per unit. If no unit chosen, use the first unit.
    const unit = unitId ? mod.lessons.find(l => l.id === unitId) : mod.lessons[0];
    if (!unit) { Utils.toast('Please select a unit', 'error'); return; }

    const intro = await AIAgent.generateWorksheetIntro(unit.title, mod.learningObjectives, mod.level).catch(() =>
      `In this worksheet you will work with the text "${unit.title}" from real Python documentation.`
    );

    // Tasks ordered: Pre-text → Text → Post-text
    const ordered = [...unit.tasks].sort((a, b) => {
      const order = { 'pre-text': 0, 'text': 1, 'post-text': 2 };
      return (order[a.stage] ?? 1) - (order[b.stage] ?? 1);
    });
    const grouped = {
      'pre-text':  ordered.filter(t => t.stage === 'pre-text'),
      'text':      ordered.filter(t => t.stage === 'text' || !t.stage),
      'post-text': ordered.filter(t => t.stage === 'post-text')
    };

    const unitVocab = unit.vocabulary || [];
    let n = 0;
    const stageSection = (label, icon, tasks) => tasks.length === 0 ? '' : `
      <div style="margin-bottom:24px">
        <h3 style="font-size:15px;margin:18px 0 10px;border-bottom:2px solid #000;padding-bottom:6px">${icon} ${label}</h3>
        ${tasks.map(t => this._wsRenderTask(t, ++n, wsType)).join('')}
      </div>`;

    document.getElementById('worksheet-preview-area').innerHTML = `
      <div class="worksheet-preview" id="printable-worksheet">
        <div class="worksheet-header">
          <div class="worksheet-module-title">English for Python · ${Utils.escapeHTML(mod.title)}</div>
          <div style="font-size:20px;font-weight:700;margin-top:4px">${Utils.escapeHTML(unit.title)}</div>
          <div class="worksheet-meta">
            Level: ${Utils.capitalize(mod.level)} · Date: __________ · Name: __________
            ${wsType === 'teacher' ? ' · <strong>ANSWER KEY</strong>' : ''}
          </div>
        </div>

        <div style="margin-bottom:18px">
          <strong>Introduction</strong>
          <p style="font-size:13px;margin-top:6px;line-height:1.55">${Utils.escapeHTML(intro)}</p>
        </div>

        <div style="margin-bottom:24px">
          <h3 style="font-size:15px;margin-bottom:10px;border-bottom:2px solid #000;padding-bottom:6px">📖 Reading Text</h3>
          <div style="font-size:13px;line-height:1.6">${unit.docSource?.fragment || ''}</div>
          ${unit.docSource?.url ? `<div style="font-size:11px;color:#666;margin-top:6px">Source: ${Utils.escapeHTML(unit.docSource.url)}</div>` : ''}
        </div>

        <div style="margin-bottom:24px;page-break-inside:avoid">
          <h3 style="font-size:15px;margin-bottom:10px;border-bottom:2px solid #000;padding-bottom:6px">📚 Vocabulary</h3>
          <div class="worksheet-vocab-grid">
            ${unitVocab.map(w => `
              <div class="vocab-box">
                <div class="vocab-box-word">${Utils.escapeHTML(w.word)}</div>
                ${wsType === 'teacher'
                  ? `<div style="font-size:12px;color:#555">${Utils.escapeHTML(w.ru || w.translation_ru || '')} — ${Utils.escapeHTML(w.def || w.definition_en || '')}</div>`
                  : `<div class="vocab-box-line"></div><div class="vocab-box-line"></div>`}
              </div>`).join('')}
          </div>
        </div>

        ${stageSection('Pre-text exercises', '🔍', grouped['pre-text'])}
        ${stageSection('Text exercises',     '📑', grouped['text'])}
        ${stageSection('Post-text exercises','✍️', grouped['post-text'])}

        <div style="margin-top:30px;display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#888">
          <span>English for Python · Worksheet for ${Utils.escapeHTML(unit.title)}</span>
          <span>${new Date().toLocaleDateString('en-GB')}</span>
        </div>
      </div>`;
  },

  /* Download the rendered worksheet as a standalone HTML file */
  downloadWorksheet() {
    const ws = document.getElementById('printable-worksheet');
    if (!ws) { Utils.toast('Generate a worksheet first', 'error'); return; }
    const unitTitle = (document.getElementById('ws-unit')?.selectedOptions[0]?.text || 'worksheet')
      .replace(/[^\w]+/g, '_').slice(0, 80);
    const html = `<!doctype html><meta charset="utf-8"><title>${unitTitle}</title>
<style>
  body{font-family:Arial,sans-serif;color:#222;max-width:800px;margin:24px auto;padding:0 16px;line-height:1.5}
  h3{margin-top:24px}
  .worksheet-vocab-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  .vocab-box{border:1px solid #ddd;border-radius:6px;padding:8px;font-size:13px}
  .vocab-box-word{font-weight:700}
  .vocab-box-line{border-bottom:1px solid #ccc;height:14px}
  .answer-line{border-bottom:1px solid #ccc;height:18px;margin:6px 0}
  .worksheet-task{margin-bottom:18px}
  pre,code{background:#f6f8fa;padding:8px;border-radius:6px;display:block;white-space:pre-wrap}
  @media print{body{margin:0}}
</style>
${ws.outerHTML}`;
    const blob = new Blob([html], { type: 'text/html' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${unitTitle}.html`;
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 100);
    Utils.toast('Worksheet downloaded', 'success');
  },

  /* -------------------------------------------------------
     GENERATE TASKS PAGE
  ------------------------------------------------------- */
  render_generate() {
    const container = document.getElementById('generate-container');
    if (!container) return;

    container.innerHTML = `
      <div class="card">
        <div class="card-header"><h3>🤖 AI Variant Generator</h3></div>
        <div class="card-body">
          <p class="text-muted" style="margin-bottom:20px">Pick <strong>one or more exercises</strong> from the course. The AI copies their type &amp; style and produces new variants — perfect for individual self-study / control work papers.</p>
          <div class="grid-2" style="gap:16px">
            <div class="form-group" style="margin:0">
              <label class="form-label">Module</label>
              <select class="form-select" id="gen-module" onchange="TeacherDashboard.genFillUnits()">
                <option value="">-- Select a module --</option>
                ${CourseData.MODULES.map(m => `<option value="${m.id}">${Utils.escapeHTML(m.title)}</option>`).join('')}
              </select>
            </div>
            <div class="form-group" style="margin:0">
              <label class="form-label">Unit</label>
              <select class="form-select" id="gen-unit" onchange="TeacherDashboard.genFillExercises()">
                <option value="">-- Select a unit --</option>
              </select>
            </div>
          </div>
          <div class="form-group" style="margin-top:16px">
            <label class="form-label">Base exercises <span style="color:var(--color-text-muted);font-weight:400">(check one or more)</span></label>
            <div id="gen-exercise-list" style="border:1px solid var(--color-border);border-radius:8px;padding:8px;max-height:240px;overflow-y:auto;background:#fafbfc">
              <p class="text-muted" style="font-size:13px;margin:6px">Select a unit first…</p>
            </div>
          </div>
          <div class="grid-2" style="gap:16px">
            <div class="form-group" style="margin:0">
              <label class="form-label">Variants per exercise</label>
              <input type="number" class="form-input" id="gen-count" min="1" max="30" value="3" style="max-width:160px">
            </div>
            <div class="form-group" style="margin:0">
              <label class="form-label">&nbsp;</label>
              <button class="btn btn-primary" onclick="TeacherDashboard.generateAITask()" style="width:100%">✨ Generate variants</button>
            </div>
          </div>
        </div>
      </div>
      <div id="gen-toolbar" style="margin-top:16px;display:none">
        <button class="btn btn-secondary btn-sm" onclick="TeacherDashboard.previewVariants()">👁️ Preview all</button>
        <button class="btn btn-secondary btn-sm" onclick="TeacherDashboard.downloadVariants()">⬇️ Download HTML</button>
        <button class="btn btn-secondary btn-sm" onclick="window.print()">🖨️ Print / Save as PDF</button>
      </div>
      <div id="generated-task-result" style="margin-top:16px"></div>`;
  },

  genFillUnits() {
    const modId = document.getElementById('gen-module')?.value;
    const mod = CourseData.getModule(modId);
    const sel = document.getElementById('gen-unit');
    const exList = document.getElementById('gen-exercise-list');
    if (exList) exList.innerHTML = '<p class="text-muted" style="font-size:13px;margin:6px">Select a unit first…</p>';
    if (!sel) return;
    sel.innerHTML = '<option value="">-- Select a unit --</option>' +
      (mod ? mod.lessons.map(l => `<option value="${l.id}">${Utils.escapeHTML(l.title)}</option>`).join('') : '');
  },

  genFillExercises() {
    const unitId = document.getElementById('gen-unit')?.value;
    const found = CourseData.getLesson(unitId);
    const list = document.getElementById('gen-exercise-list');
    if (!list) return;
    if (!found) { list.innerHTML = '<p class="text-muted" style="font-size:13px;margin:6px">Select a unit first…</p>'; return; }
    list.innerHTML = found.lesson.tasks.map((t, i) => `
      <label style="display:flex;align-items:flex-start;gap:8px;padding:6px 8px;border-radius:6px;cursor:pointer"
        onmouseover="this.style.background='var(--color-primary-soft)'"
        onmouseout="this.style.background=''">
        <input type="checkbox" class="gen-ex-check" value="${i}" style="margin-top:3px">
        <span style="font-size:13px;flex:1">
          <span class="badge badge-primary" style="font-size:10px">${Utils.taskTypeLabel(t.type)}</span>
          ${t.stage ? `<span class="badge" style="font-size:10px;margin-left:4px">${t.stage}</span>` : ''}
          <span style="margin-left:6px">${Utils.escapeHTML(Utils.truncate(t.prompt, 90))}</span>
        </span>
      </label>`).join('');
  },

  async generateAITask() {
    const unitId  = document.getElementById('gen-unit')?.value;
    const checked = [...document.querySelectorAll('.gen-ex-check:checked')].map(c => +c.value);
    const count   = Math.max(1, Math.min(30, parseInt(document.getElementById('gen-count')?.value || '1', 10)));
    const found   = CourseData.getLesson(unitId);

    if (!found)        { Utils.toast('Select a module and a unit', 'error'); return; }
    if (!checked.length) { Utils.toast('Check at least one base exercise', 'error'); return; }

    const level = found.module.level;
    const doc   = (found.lesson.docSource?.fragment || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const topic = found.lesson.title;

    const resultEl = document.getElementById('generated-task-result');
    const toolbar  = document.getElementById('gen-toolbar');
    resultEl.innerHTML = `<div class="card"><div class="card-body"><div style="display:flex;gap:12px;align-items:center"><div class="loading-spinner"></div><span>Generating ${checked.length * count} variant(s)…</span></div></div></div>`;

    const groups = [];   // [{example, variants: [task,...]}]
    for (const idx of checked) {
      const example = found.lesson.tasks[idx];
      const variants = [];
      for (let i = 0; i < count; i++) {
        const r = await AIAgent.generateTask({ taskType: example.type, level, docFragment: doc, topic, exampleTask: example });
        if (r.success) variants.push(r.task);
      }
      if (variants.length) groups.push({ example, variants });
    }
    if (!groups.length) {
      resultEl.innerHTML = `<div class="alert alert-danger"><span class="alert-icon">❌</span> Failed to generate variants. Please try again.</div>`;
      return;
    }
    TeacherDashboard._genGroups = groups;
    TeacherDashboard._genUnitTitle = found.lesson.title;
    if (toolbar) toolbar.style.display = 'flex';

    resultEl.innerHTML = groups.map((g, gi) => `
      <div class="card" style="margin-bottom:20px">
        <div class="card-header">
          <h4>📌 Base: ${Utils.escapeHTML(Utils.truncate(g.example.prompt, 90))}</h4>
          <span class="badge badge-primary">${g.variants.length} variants</span>
        </div>
        <div class="card-body">
          ${g.variants.map((task, vi) => TeacherDashboard._renderVariantCard(task, `${gi}-${vi}`, vi + 1)).join('')}
        </div>
      </div>`).join('');
    return;
  },

  _genGroups: [],
  _genUnitTitle: '',

  /* All generated variants in one printable HTML page */
  previewVariants() {
    if (!this._genGroups.length) return;
    const w = window.open('', '_blank');
    w.document.write(this._buildVariantsHTML());
    w.document.close();
  },

  downloadVariants() {
    if (!this._genGroups.length) return;
    const blob = new Blob([this._buildVariantsHTML()], { type: 'text/html' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `variants_${(this._genUnitTitle || 'unit').replace(/[^\w]+/g,'_')}.html`;
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 100);
    Utils.toast('Variants downloaded', 'success');
  },

  _buildVariantsHTML() {
    const title = `Variants · ${this._genUnitTitle}`;
    const blocks = this._genGroups.map((g, gi) => `
      <h2 style="font-size:16px;margin-top:24px;border-bottom:2px solid #000;padding-bottom:4px">Base exercise ${gi+1}</h2>
      <p style="font-size:13px;color:#555"><em>${Utils.escapeHTML(g.example.prompt)}</em></p>
      ${g.variants.map((task, vi) => `
        <div style="margin:14px 0;padding:10px;border:1px solid #ddd;border-radius:6px;page-break-inside:avoid">
          <div style="font-weight:700;font-size:13px;margin-bottom:6px">Variant ${vi+1}</div>
          <div style="font-size:13px;margin-bottom:8px">${Utils.escapeHTML(task.prompt || '')}</div>
          ${task.options ? `<ol type="A" style="font-size:13px;margin:6px 0 0 20px">${task.options.map(o => `<li>${Utils.escapeHTML(o.text)}${o.id === task.correct ? ' <strong>(correct)</strong>' : ''}</li>`).join('')}</ol>` : ''}
          ${task.template ? `<div style="font-family:monospace;font-size:12px;background:#fafbfc;padding:6px;border-radius:4px;margin-top:6px">${Utils.escapeHTML(task.template)}</div>` : ''}
          ${task.blanks ? `<div style="font-size:12px;margin-top:4px"><strong>Answers:</strong> ${task.blanks.map(b => `${b.id}=${b.answer || ''}`).join(', ')}</div>` : ''}
        </div>`).join('')}
    `).join('');
    return `<!doctype html><meta charset="utf-8"><title>${title}</title>
<style>body{font-family:Arial,sans-serif;color:#222;max-width:780px;margin:24px auto;padding:0 16px;line-height:1.5}h1{font-size:22px}@media print{body{margin:0}}</style>
<h1>${title}</h1>${blocks}`;
  },

  _genVariants: [],

  /* Render one generated variant card with keep / remove / regenerate.
     id  — unique DOM key ("gi-vi"); num — human number 1..N within its group */
  _renderVariantCard(task, id, num) {
    const optionsHTML = task.options ? `
      <div style="margin-bottom:12px">
        <div style="font-size:11px;color:var(--color-text-muted);text-transform:uppercase;font-weight:600;margin-bottom:6px">Options</div>
        ${task.options.map((o, i) => `<div style="padding:5px 10px;margin-bottom:3px;background:${o.id===task.correct?'var(--color-success-bg)':'var(--color-surface-alt)'};border-radius:6px;font-size:12px">${String.fromCharCode(65+i)}. ${Utils.escapeHTML(o.text)} ${o.id===task.correct?'✓':''}</div>`).join('')}
      </div>` : '';
    const blanksHTML = task.template ? `
      <div style="font-size:12px;background:var(--color-surface-alt);padding:8px 10px;border-radius:6px;margin-bottom:12px">${Utils.escapeHTML(task.template)}</div>
      ${(task.blanks||[]).map(b => `<span class="badge badge-gray" style="font-size:10px">${Utils.escapeHTML(b.id)} = ${Utils.escapeHTML(b.answer||'')}</span>`).join(' ')}` : '';

    return `
      <div class="card" id="variant-card-${id}" style="margin-bottom:16px">
        <div class="card-header">
          <h4>Variant ${num}</h4>
          <span class="badge badge-success">✓ AI-generated</span>
        </div>
        <div class="card-body">
          <div style="margin-bottom:12px">
            <div style="font-size:11px;color:var(--color-text-muted);text-transform:uppercase;font-weight:600;margin-bottom:4px">Prompt</div>
            <div style="font-size:14px;font-weight:500">${Utils.escapeHTML(task.prompt || '')}</div>
          </div>
          ${optionsHTML}
          ${blanksHTML}
          <div style="margin-top:14px;padding-top:14px;border-top:1px solid var(--color-border-soft);display:flex;gap:8px">
            <button class="btn btn-success btn-sm" onclick="TeacherDashboard.variantKeep('${id}')">✓ Keep</button>
            <button class="btn btn-danger btn-sm" onclick="TeacherDashboard.variantRemove('${id}')">✕ Remove</button>
            <button class="btn btn-secondary btn-sm" onclick="TeacherDashboard.variantRegenerate('${id}', ${num})">🔄 Regenerate</button>
          </div>
        </div>
      </div>`;
  },

  variantKeep(id) {
    const card = document.getElementById(`variant-card-${id}`);
    if (card) { card.style.borderColor = 'var(--color-success)'; }
    Utils.toast('Variant kept ✓', 'success');
  },

  variantRemove(id) {
    const card = document.getElementById(`variant-card-${id}`);
    if (card) card.remove();
  },

  async variantRegenerate(id, num) {
    // id = "<groupIndex>-<variantIndex>" — regenerate from that group's base exercise
    const [gi, vi] = String(id).split('-').map(Number);
    const group = this._genGroups[gi];
    const unitId = document.getElementById('gen-unit')?.value;
    const found  = CourseData.getLesson(unitId);
    const example = group?.example;
    if (!found || !example) return;

    const doc = (found.lesson.docSource?.fragment || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const card = document.getElementById(`variant-card-${id}`);
    if (card) card.innerHTML = `<div class="card-body"><div style="display:flex;gap:10px;align-items:center"><div class="loading-spinner"></div><span>Regenerating…</span></div></div>`;
    const r = await AIAgent.generateTask({ taskType: example.type, level: found.module.level, docFragment: doc, topic: found.lesson.title, exampleTask: example });
    if (r.success && card) {
      group.variants[vi] = r.task;
      card.outerHTML = TeacherDashboard._renderVariantCard(r.task, id, num);
    } else if (card) {
      card.innerHTML = `<div class="card-body"><div class="alert alert-danger">Failed — try again.</div></div>`;
    }
  }
};
