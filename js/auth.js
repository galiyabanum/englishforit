/* =========================================================
   English for Python — Authentication
   ---------------------------------------------------------
   Uses Supabase Auth + the relational DB when configured
   (window.DB.enabled()). Reads stay synchronous, served from the
   localStorage cache that DB.bootstrap() fills on page load.
   Falls back to the old local-only behaviour when DB is off.
   ========================================================= */

window.Auth = {

  /* Demo accounts — only used in OFFLINE fallback (no DB configured) */
  DEMO_ACCOUNTS: [
    { id: 'teacher-demo', name: 'Ms. Sarah Johnson', email: 'teacher@demo.com', password: 'demo123', role: 'teacher', avatar: 'SJ', createdAt: '2024-01-01', classes: ['class-9a'] },
    { id: 'student-demo-1', name: 'Alex Petrov', email: 'student@demo.com', password: 'demo123', role: 'student', avatar: 'AP', classId: 'class-9a', level: 'beginner', xp: 0, streak: 0, createdAt: '2024-01-10' }
  ],

  usingDB() { return window.DB && DB.enabled(); },

  /* --- Initialisation (login page) --- */
  init() {
    if (window.DB) DB.init();
    if (this.usingDB()) return;                 // DB mode — no local seeding

    // Offline fallback: seed demo data
    if ((Utils.load('accounts', [])).length === 0) Utils.save('accounts', this.DEMO_ACCOUNTS);
    if (!Utils.load('classes')) {
      Utils.save('classes', [{
        id: 'class-9a', teacherId: 'teacher-demo', title: 'Class 9A — IT English',
        inviteCode: 'ITLAB9A', grade: '9', students: ['student-demo-1'], createdAt: '2024-01-01'
      }]);
    }
  },

  /* --- Login --- */
  async login(email, password) {
    if (this.usingDB()) {
      const r = await DB.signIn(email, password);
      if (!r.success) return { success: false, error: r.error };
      const me = await DB.bootstrap();
      if (!me) return { success: false, error: 'Could not load your profile.' };
      return { success: true, user: me, role: me.role };
    }
    // offline fallback
    const accounts = Utils.load('accounts', []);
    const user = accounts.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!user) return { success: false, error: 'Invalid email or password.' };
    Utils.save('session', { userId: user.id, role: user.role, loginAt: Date.now() });
    return { success: true, user, role: user.role };
  },

  /* --- Register --- */
  async register({ name, email, password, role, classCode }) {
    if (this.usingDB()) {
      const r = await DB.signUp({ name, email, password, role });
      if (!r.success) return { success: false, error: r.error };
      // student joining a class by code (needs the auto sign-in session)
      if (role === 'student' && classCode && classCode.trim()) {
        try { await DB.joinClassByCode(classCode.trim()); }
        catch (e) { return { success: false, error: 'Account created, but the class code was invalid: ' + (e.message || e) }; }
      }
      const me = await DB.bootstrap();
      return { success: true, user: me };
    }
    // offline fallback
    const accounts = Utils.load('accounts', []);
    if (accounts.find(u => u.email.toLowerCase() === email.toLowerCase()))
      return { success: false, error: 'An account with this email already exists.' };
    const newUser = { id: Utils.uid(), name: name.trim(), email: email.toLowerCase().trim(), password,
      role, avatar: Utils.initials(name), classId: null, level: 'beginner', xp: 0, streak: 0, createdAt: new Date().toISOString() };
    accounts.push(newUser); Utils.save('accounts', accounts);
    return { success: true, user: newUser };
  },

  /* --- Logout --- */
  async logout() {
    if (this.usingDB()) { try { await DB.signOut(); } catch (_) {} }
    ['session','accounts','classes','assignments','recommendations'].forEach(k => Utils.remove(k));
    // drop cached per-user data
    Object.keys(localStorage).filter(k => k.startsWith('iet_progress_') || k.startsWith('iet_vocab_'))
      .forEach(k => localStorage.removeItem(k));
    window.location.href = 'index.html';
  },

  /* --- Session / current user (synchronous, from cache) --- */
  getSession() { return Utils.load('session'); },

  getCurrentUser() {
    const s = this.getSession();
    if (!s) return null;
    return (Utils.load('accounts', [])).find(u => u.id === s.userId) || null;
  },

  requireAuth(expectedRole = null) {
    const user = this.getCurrentUser();
    if (!user) { window.location.href = 'index.html'; return null; }
    if (expectedRole && user.role !== expectedRole) {
      window.location.href = user.role === 'teacher' ? 'teacher.html' : 'student.html';
      return null;
    }
    return user;
  },

  /* --- Update profile (cache now, DB in background) --- */
  updateUser(userId, updates) {
    const accounts = Utils.load('accounts', []);
    const idx = accounts.findIndex(u => u.id === userId);
    if (idx >= 0) { accounts[idx] = { ...accounts[idx], ...updates }; Utils.save('accounts', accounts); }
    if (this.usingDB()) DB.updateProfile(userId, updates).catch(e => console.warn('updateProfile', e));
    return true;
  },

  getUserById(id) { return (Utils.load('accounts', [])).find(u => u.id === id) || null; },

  getStudentsForTeacher(teacherId) {
    const classes = Utils.load('classes', []).filter(c => c.teacherId === teacherId);
    const ids = [...new Set(classes.flatMap(c => c.students || []))];
    return Utils.load('accounts', []).filter(u => ids.includes(u.id));
  },

  getClassesForTeacher(teacherId) {
    return Utils.load('classes', []).filter(c => c.teacherId === teacherId);
  },

  /* --- Create class --- */
  async createClass(teacherId, title, grade) {
    const code = this.generateClassCode();
    if (this.usingDB()) {
      const cls = await DB.createClass(teacherId, title, grade, code);
      const classes = Utils.load('classes', []); classes.push(cls); Utils.save('classes', classes);
      return cls;
    }
    const classes = Utils.load('classes', []);
    const cls = { id: Utils.uid(), teacherId, title: title.trim(), grade, inviteCode: code, students: [], createdAt: new Date().toISOString() };
    classes.push(cls); Utils.save('classes', classes);
    return cls;
  },

  generateClassCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = ''; for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
    return code;
  },

  /* --- XP (cache now, DB in background) --- */
  addXP(userId, amount) {
    const accounts = Utils.load('accounts', []);
    const idx = accounts.findIndex(u => u.id === userId);
    if (idx >= 0) {
      const newXp = (accounts[idx].xp || 0) + amount;
      accounts[idx] = { ...accounts[idx], xp: newXp, level: this.calculateLevel(newXp) };
      Utils.save('accounts', accounts);
    }
    if (this.usingDB()) DB.addXP(userId, amount).catch(e => console.warn('addXP', e));
  },

  calculateLevel(xp) { return xp >= 1000 ? 'advanced' : xp >= 400 ? 'intermediate' : 'beginner'; }
};
