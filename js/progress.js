/* =========================================================
   IT English Trainer — Progress & Analytics System
   ========================================================= */

window.Progress = {

  /* --- Record task attempt --- */
  recordAttempt(userId, data) {
    const { moduleId, lessonId, taskId, score, isCorrect, hintsUsed, timeSpent, xpAwarded } = data;
    const key = `progress_${userId}`;
    const records = Utils.load(key, []);
    const rec = {
      moduleId, lessonId, taskId, score,
      isCorrect, hintsUsed, timeSpent,
      xpAwarded: xpAwarded ?? null,
      completedAt: new Date().toISOString()
    };
    records.push(rec);
    Utils.save(key, records);

    // Persist the attempt to the relational DB (teacher analytics read this)
    if (window.Auth && Auth.usingDB()) {
      DB.recordProgress(userId, rec).catch(e => console.warn('recordProgress', e));
    }

    // New XP logic — caller can pass `xpAwarded` (difficulty-aware partial credit).
    // Falls back to the legacy formula when the caller doesn't provide one.
    if (typeof xpAwarded === 'number') {
      if (xpAwarded > 0) Auth.addXP(userId, xpAwarded);
    } else if (isCorrect) {
      const xp = hintsUsed === 0 ? 20 : hintsUsed === 1 ? 15 : 10;
      Auth.addXP(userId, xp);
    }

    // Update streak
    this.updateStreak(userId);
  },

  /* --- Get all progress for a user --- */
  getUserProgress(userId) {
    return Utils.load(`progress_${userId}`, []);
  },

  /* --- Get progress stats --- */
  getStats(userId) {
    const records = this.getUserProgress(userId);
    if (!records.length) return this.emptyStats();

    const total = records.length;
    const correct = records.filter(r => r.isCorrect).length;
    const avgScore = total ? Math.round(records.reduce((s, r) => s + (r.score || 0), 0) / total) : 0;
    const hintsTotal = records.reduce((s, r) => s + (r.hintsUsed || 0), 0);

    // Per-module breakdown
    const moduleMap = {};
    for (const r of records) {
      if (!moduleMap[r.moduleId]) moduleMap[r.moduleId] = { total: 0, correct: 0 };
      moduleMap[r.moduleId].total++;
      if (r.isCorrect) moduleMap[r.moduleId].correct++;
    }

    // Completed lessons
    const completedLessons = new Set(records.filter(r => r.isCorrect).map(r => r.lessonId)).size;

    return { total, correct, avgScore, hintsTotal, moduleMap, completedLessons,
      accuracy: total ? Utils.percent(correct, total) : 0 };
  },

  emptyStats() {
    return { total: 0, correct: 0, avgScore: 0, hintsTotal: 0, moduleMap: {}, completedLessons: 0, accuracy: 0 };
  },

  /* --- Check if lesson is completed --- */
  isLessonCompleted(userId, lessonId) {
    const records = this.getUserProgress(userId);
    const lessonData = CourseData.getLesson(lessonId);
    if (!lessonData) return false;
    const taskIds = lessonData.lesson.tasks.map(t => t.id);
    const completedTaskIds = new Set(records.filter(r => r.lessonId === lessonId && r.isCorrect).map(r => r.taskId));
    return taskIds.every(id => completedTaskIds.has(id));
  },

  /* --- Get lesson progress percentage --- */
  getLessonProgress(userId, lessonId) {
    const records = this.getUserProgress(userId);
    const lessonData = CourseData.getLesson(lessonId);
    if (!lessonData) return 0;
    const taskIds = lessonData.lesson.tasks.map(t => t.id);
    const attemptedIds = new Set(records.filter(r => r.lessonId === lessonId).map(r => r.taskId));
    return Utils.percent(attemptedIds.size, taskIds.length);
  },

  /* --- Get module progress --- */
  getModuleProgress(userId, moduleId) {
    const mod = CourseData.getModule(moduleId);
    if (!mod) return 0;
    const allTasks = mod.lessons.flatMap(l => l.tasks);
    const records = this.getUserProgress(userId).filter(r => r.moduleId === moduleId && r.isCorrect);
    const completedIds = new Set(records.map(r => r.taskId));
    return Utils.percent(completedIds.size, allTasks.length);
  },

  /* --- Update daily streak --- */
  updateStreak(userId) {
    const user = Auth.getUserById(userId);
    if (!user) return;
    const today = Utils.today();
    const lastActive = Utils.load(`lastActive_${userId}`);
    const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    let streak = user.streak || 0;
    if (lastActive === yesterdayStr) { streak++; }
    else if (lastActive !== today) { streak = 1; }

    Utils.save(`lastActive_${userId}`, today);
    Auth.updateUser(userId, { streak });
  },

  /* --- Get activity history (last 7 days) --- */
  getWeeklyActivity(userId) {
    const records = this.getUserProgress(userId);
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const dayRecords = records.filter(r => r.completedAt?.startsWith(dateStr));
      days.push({
        date: dateStr,
        label: d.toLocaleDateString('en-US', { weekday: 'short' }),
        count: dayRecords.length,
        correct: dayRecords.filter(r => r.isCorrect).length
      });
    }
    return days;
  },

  /* --- Get difficult words (words added to vocab with low mastery) --- */
  getDifficultWords(userId) {
    const vocab = Utils.load(`vocab_${userId}`, []);
    return vocab.filter(w => w.masteryLevel < 2).sort((a, b) => a.masteryLevel - b.masteryLevel).slice(0, 10);
  },

  /* --- Teacher: get class analytics --- */
  getClassAnalytics(classId) {
    const classes = Utils.load('classes', []);
    const cls = classes.find(c => c.id === classId);
    if (!cls) return null;

    const studentIds = cls.students;
    const allRecords = studentIds.flatMap(sid => this.getUserProgress(sid));
    const total = allRecords.length;
    const correct = allRecords.filter(r => r.isCorrect).length;

    // Most difficult task types
    const typeErrors = {};
    allRecords.filter(r => !r.isCorrect).forEach(r => {
      const task = CourseData.getAllTasks().find(t => t.id === r.taskId);
      if (task) { typeErrors[task.type] = (typeErrors[task.type] || 0) + 1; }
    });

    const sortedTypes = Object.entries(typeErrors).sort((a, b) => b[1] - a[1]).slice(0, 5);

    // Per-student summaries
    const studentSummaries = studentIds.map(sid => {
      const user = Auth.getUserById(sid);
      const stats = this.getStats(sid);
      return { userId: sid, name: user?.name || 'Unknown', level: user?.level || 'beginner',
        accuracy: stats.accuracy, avgScore: stats.avgScore, tasksCompleted: stats.total,
        needsHelp: stats.accuracy < 50 };
    });

    return {
      classId, className: cls.title,
      studentCount: studentIds.length,
      totalAttempts: total,
      avgScore: total ? Math.round(allRecords.reduce((s, r) => s + (r.score || 0), 0) / total) : 0,
      accuracy: total ? Utils.percent(correct, total) : 0,
      completionRate: studentIds.length ? Utils.percent(studentIds.filter(sid => this.getStats(sid).total > 0).length, studentIds.length) : 0,
      hardestTypes: sortedTypes.map(([type]) => type),
      studentSummaries
    };
  },

  /* --- Badge system ---
     tier: bronze · silver · gold · special                     */
  BADGES: [
    { id: 'first-task',   name: 'First Step',        emoji: '👣', tier: 'bronze',  desc: 'Complete your first exercise',          condition: s => s.total >= 1 },
    { id: 'tasks-25',     name: 'Getting Going',     emoji: '✅', tier: 'bronze',  desc: 'Complete 25 exercises',                 condition: s => s.total >= 25 },
    { id: 'tasks-100',    name: 'Centurion',         emoji: '🎓', tier: 'gold',    desc: 'Complete 100 exercises',                condition: s => s.total >= 100 },
    { id: 'perfect-10',   name: 'Sharp Shooter',     emoji: '🎯', tier: 'silver',  desc: 'Answer 10 exercises correctly',         condition: s => s.correct >= 10 },
    { id: 'accuracy-90',  name: 'Precision',         emoji: '💯', tier: 'gold',    desc: 'Reach 90% accuracy (10+ exercises)',    condition: s => s.total >= 10 && s.accuracy >= 90 },
    { id: 'vocab-10',     name: 'Word Collector',    emoji: '📖', tier: 'bronze',  desc: 'Add 10 words to your vocabulary',       condition: (s, uid) => (Utils.load(`vocab_${uid}`, [])).length >= 10 },
    { id: 'vocab-50',     name: 'Lexicographer',     emoji: '📚', tier: 'gold',    desc: 'Add 50 words to your vocabulary',       condition: (s, uid) => (Utils.load(`vocab_${uid}`, [])).length >= 50 },
    { id: 'vocab-master', name: 'Vocabulary Master', emoji: '🧠', tier: 'gold',    desc: 'Confidently master 20 words',           condition: (s, uid) => (Utils.load(`vocab_${uid}`, [])).filter(w => (w.masteryLevel||0) >= 4).length >= 20 },
    { id: 'streak-3',     name: 'Warming Up',        emoji: '⚡', tier: 'bronze',  desc: 'Study 3 days in a row',                 condition: (s, uid) => (Auth.getUserById(uid)?.streak || 0) >= 3 },
    { id: 'streak-7',     name: 'Week Streak',       emoji: '🔥', tier: 'silver',  desc: 'Study 7 days in a row',                 condition: (s, uid) => (Auth.getUserById(uid)?.streak || 0) >= 7 },
    { id: 'streak-30',    name: 'Unstoppable',       emoji: '🌟', tier: 'special', desc: 'Study 30 days in a row',                condition: (s, uid) => (Auth.getUserById(uid)?.streak || 0) >= 30 },
    { id: 'module-0',     name: 'Lift-off',          emoji: '🚀', tier: 'silver',  desc: 'Complete Module 0',                     condition: (s, uid) => Progress.getModuleProgress(uid, 'mod0') === 100 },
    { id: 'module-all',   name: 'Course Champion',   emoji: '👑', tier: 'special', desc: 'Complete every module of the course',   condition: (s, uid) => CourseData.MODULES.every(m => Progress.getModuleProgress(uid, m.id) === 100) },
    { id: 'level-5',      name: 'High Achiever',     emoji: '🎖️', tier: 'special', desc: 'Reach game Level 5 (901+ XP)',          condition: (s, uid) => (Auth.getUserById(uid)?.xp || 0) >= 901 },
  ],

  getEarnedBadges(userId) {
    const stats = this.getStats(userId);
    return this.BADGES.filter(b => { try { return b.condition(stats, userId); } catch { return false; } });
  }
};
