/* =========================================================
   IT English Trainer — Utility Functions
   ========================================================= */

window.Utils = {

  /* --- localStorage helpers ---
     When the relational DB is active it is the source of truth (writes go
     through DB.*), so the old key-value cloud sync is disabled to avoid
     double-writes. It only runs in the legacy/offline kv_store mode.      */
  save(key, value) {
    try {
      localStorage.setItem('iet_' + key, JSON.stringify(value));
      if (window.Cloud && !(window.DB && DB.enabled())) Cloud.queuePush('iet_' + key);
    }
    catch(e) { console.warn('Storage error:', e); }
  },

  load(key, fallback = null) {
    try {
      const v = localStorage.getItem('iet_' + key);
      return v !== null ? JSON.parse(v) : fallback;
    } catch(e) { return fallback; }
  },

  remove(key) {
    localStorage.removeItem('iet_' + key);
    if (window.Cloud && !(window.DB && DB.enabled())) Cloud.queuePush('iet_' + key);
  },

  /* --- Cross-device backup: export / import all app data ---
     The trainer stores everything in localStorage (per-device). These
     helpers let a user move their data between devices via a backup file. */
  exportAllData() {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith('iet_')) data[k] = localStorage.getItem(k);
    }
    const payload = {
      _app: 'English for Python',
      _version: 1,
      _exportedAt: new Date().toISOString(),
      data
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `english-for-python-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 100);
    this.toast('Backup downloaded 📦', 'success');
  },

  importAllData(file, onDone) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        const data = parsed.data || parsed;          // accept raw or wrapped
        if (typeof data !== 'object') throw new Error('bad file');
        let count = 0;
        Object.keys(data).forEach(k => {
          if (k.startsWith('iet_')) { localStorage.setItem(k, data[k]); count++; }
        });
        this.toast(`Restored ${count} records. Reloading…`, 'success');
        setTimeout(() => onDone ? onDone() : window.location.reload(), 900);
      } catch (err) {
        this.toast('Could not read that backup file.', 'error');
      }
    };
    reader.readAsText(file);
  },

  /* --- Toast notifications --- */
  toast(message, type = 'info', duration = 3500) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${icons[type] || 'ℹ️'}</span><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(20px)';
      toast.style.transition = '0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  },

  /* --- Modals --- */
  showModal(id) {
    const el = document.getElementById(id);
    if (el) { el.classList.remove('hidden'); document.body.style.overflow = 'hidden'; }
  },

  hideModal(id) {
    const el = document.getElementById(id);
    if (el) { el.classList.add('hidden'); document.body.style.overflow = ''; }
  },

  /* --- DOM helpers --- */
  el(selector, parent = document) { return parent.querySelector(selector); },
  els(selector, parent = document) { return [...parent.querySelectorAll(selector)]; },

  show(el) { if (el) el.classList.remove('hidden'); },
  hide(el) { if (el) el.classList.add('hidden'); },

  setHTML(selector, html, parent = document) {
    const el = parent.querySelector(selector);
    if (el) el.innerHTML = html;
  },

  setText(selector, text, parent = document) {
    const el = parent.querySelector(selector);
    if (el) el.textContent = text;
  },

  on(el, event, fn) {
    if (el) el.addEventListener(event, fn);
  },

  onAll(selector, event, fn, parent = document) {
    parent.querySelectorAll(selector).forEach(el => el.addEventListener(event, fn));
  },

  /* --- String helpers --- */
  capitalize(str) { return str ? str.charAt(0).toUpperCase() + str.slice(1) : ''; },

  initials(name) {
    return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  },

  truncate(str, len = 60) {
    return str && str.length > len ? str.slice(0, len) + '…' : str;
  },

  slugify(str) {
    return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  },

  /* --- Date helpers --- */
  formatDate(date) {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  },

  timeAgo(date) {
    const now = new Date();
    const d = new Date(date);
    const diff = (now - d) / 1000;
    if (diff < 60)    return 'just now';
    if (diff < 3600)  return `${Math.floor(diff/60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff/3600)}h ago`;
    return `${Math.floor(diff/86400)}d ago`;
  },

  today() { return new Date().toISOString().split('T')[0]; },

  /* --- Number helpers --- */
  clamp(val, min, max) { return Math.min(Math.max(val, min), max); },

  percent(val, total) {
    if (!total) return 0;
    return Math.round((val / total) * 100);
  },

  randomInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; },

  shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },

  /* --- Debounce --- */
  debounce(fn, delay = 300) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  },

  /* --- Generate unique ID --- */
  uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2); },

  /* --- Escape HTML --- */
  escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  },

  /* --- Navigate to page --- */
  goto(url) { window.location.href = url; },

  /* --- Progress bar update --- */
  updateProgressBar(selector, pct) {
    const el = document.querySelector(selector);
    if (el) el.style.width = pct + '%';
  },

  /* --- Spaced repetition next date --- */
  nextReviewDate(masteryLevel) {
    const days = [1, 3, 7, 14, 30, 60];
    const daysToAdd = days[Math.min(masteryLevel, days.length - 1)] || 1;
    const date = new Date();
    date.setDate(date.getDate() + daysToAdd);
    return date.toISOString().split('T')[0];
  },

  /* --- Copy to clipboard --- */
  async copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch { return false; }
  },

  /* --- Animate number count up --- */
  animateNumber(el, target, duration = 800) {
    if (!el) return;
    const start = parseInt(el.textContent) || 0;
    const step = (target - start) / (duration / 16);
    let current = start;
    const timer = setInterval(() => {
      current += step;
      if ((step > 0 && current >= target) || (step < 0 && current <= target)) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = Math.round(current);
      }
    }, 16);
  },

  /* --- Render stars mastery --- */
  renderStars(level, max = 5) {
    let html = '';
    for (let i = 0; i < max; i++) {
      html += `<span class="mastery-star ${i < level ? '' : 'empty'}">★</span>`;
    }
    return html;
  },

  /* --- Level badge HTML --- */
  levelBadge(level) {
    const labels = { beginner: '🟢 Beginner', intermediate: '🟡 Intermediate', advanced: '🔴 Advanced' };
    const classes = { beginner: 'badge-beginner', intermediate: 'badge-intermediate', advanced: 'badge-advanced' };
    return `<span class="badge ${classes[level] || 'badge-gray'}">${labels[level] || level}</span>`;
  },

  /* --- Task type label --- */
  taskTypeLabel(type) {
    const labels = {
      'multiple-choice':  '🎯 Multiple Choice',
      'fill-blank':       '✏️ Fill in the Blank',
      'match':            '🔗 Match Terms',
      'error-fix':        '🐛 Fix the Error',
      'free-text':        '💬 Short Answer',
      'code-fix':         '💻 Code Task',
      'reflection':       '🪞 Reflection',
      'search-query':     '🔍 Search Query',
      'readme':           '📖 README Task',
      'command':          '⌨️ Command Task',
    };
    return labels[type] || type;
  }
};
