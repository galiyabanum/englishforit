/* =========================================================
   English for Python — Cloud sync (Supabase, optional)
   ---------------------------------------------------------
   The app stores everything in localStorage. This module mirrors that
   data to a Supabase "kv_store" table so it can be shared across devices.

   It is ADDITIVE and non-breaking: if SUPABASE_CONFIG is empty, every
   method is a no-op and the app runs exactly as before.

   Data model: one row per localStorage key, scoped by workspace.
     kv_store(ws text, k text, v jsonb, updated_at timestamptz, pk(ws,k))

   Usage:
     await Cloud.pushAll();   // upload this device's data
     await Cloud.pullAll();   // download shared data into this device
   ========================================================= */
window.Cloud = {

  cfg() { return window.SUPABASE_CONFIG || {}; },

  enabled() {
    const c = this.cfg();
    return !!(c.url && c.anonKey);
  },

  _ws() { return (this.cfg().workspace || 'default'); },

  _base() { return this.cfg().url.replace(/\/+$/, '') + '/rest/v1/kv_store'; },

  _headers(extra = {}) {
    const key = this.cfg().anonKey;
    return Object.assign({
      'apikey': key,
      'Authorization': 'Bearer ' + key,
      'Content-Type': 'application/json'
    }, extra);
  },

  /* Collect every iet_* localStorage entry as rows */
  _collect() {
    const ws = this._ws(), rows = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || !k.startsWith('iet_')) continue;
      if (k === 'iet_session') continue;      // session is per-device, never synced
      let v;
      try { v = JSON.parse(localStorage.getItem(k)); }
      catch { v = localStorage.getItem(k); }
      rows.push({ ws, k, v, updated_at: new Date().toISOString() });
    }
    return rows;
  },

  /* Push all local data to the cloud (upsert) */
  async pushAll() {
    if (!this.enabled()) { Utils.toast('Cloud sync is not configured yet.', 'warning'); return false; }
    const rows = this._collect();
    if (!rows.length) { Utils.toast('Nothing to sync yet.', 'info'); return true; }
    try {
      const res = await fetch(this._base() + '?on_conflict=ws,k', {
        method: 'POST',
        headers: this._headers({ 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify(rows)
      });
      if (!res.ok) throw new Error('HTTP ' + res.status + ' ' + (await res.text()).slice(0, 140));
      Utils.toast(`☁️ Saved ${rows.length} records to the cloud`, 'success');
      return true;
    } catch (e) {
      console.error('Cloud.pushAll', e);
      Utils.toast('Cloud save failed: ' + e.message, 'error', 5000);
      return false;
    }
  },

  /* Pull shared data from the cloud into localStorage */
  async pullAll(opts = {}) {
    if (!this.enabled()) { Utils.toast('Cloud sync is not configured yet.', 'warning'); return false; }
    try {
      const url = this._base() + '?ws=eq.' + encodeURIComponent(this._ws()) + '&select=k,v';
      const res = await fetch(url, { headers: this._headers() });
      if (!res.ok) throw new Error('HTTP ' + res.status + ' ' + (await res.text()).slice(0, 140));
      const data = await res.json();
      let count = 0;
      data.forEach(row => {
        if (!row.k || !row.k.startsWith('iet_') || row.k === 'iet_session') return;
        localStorage.setItem(row.k, JSON.stringify(row.v));
        count++;
      });
      Utils.toast(`☁️ Loaded ${count} records from the cloud. Reloading…`, 'success');
      if (opts.reload !== false) setTimeout(() => window.location.reload(), 900);
      return true;
    } catch (e) {
      console.error('Cloud.pullAll', e);
      Utils.toast('Cloud load failed: ' + e.message, 'error', 5000);
      return false;
    }
  },

  /* =========================================================
     AUTOMATIC SYNC
     - bootstrap(): silent pull on page load (no reload), so the page
       renders with the freshest shared data.
     - queuePush(): called by Utils.save/remove on every change; pushes
       the affected keys to the cloud after a short debounce. Silent.
     ========================================================= */

  _booted: false,
  _pushQueue: {},
  _pushTimer: null,
  _syncing: false,            // guards against echo while we write pulled data

  /* Silent pull on load — merge cloud → localStorage WITHOUT reloading.
     Returns a promise so the page bootstrap can await fresh data first. */
  async bootstrap() {
    if (!this.enabled() || this._booted) return false;
    this._booted = true;
    try {
      const url = this._base() + '?ws=eq.' + encodeURIComponent(this._ws()) + '&select=k,v';
      const res = await fetch(url, { headers: this._headers() });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      this._syncing = true;
      data.forEach(row => {
        if (!row.k || !row.k.startsWith('iet_') || row.k === 'iet_session') return;
        // Accounts are append-only (no account deletion) — MERGE by email so a
        // freshly-registered local account is never wiped by a stale cloud copy.
        if (row.k === 'iet_accounts') {
          const cloudAcc = Array.isArray(row.v) ? row.v : [];
          let localAcc = [];
          try { localAcc = JSON.parse(localStorage.getItem('iet_accounts') || '[]'); } catch {}
          const merged = {};
          localAcc.forEach(a => { if (a && a.email) merged[a.email.toLowerCase()] = a; });
          cloudAcc.forEach(a => { if (a && a.email) merged[a.email.toLowerCase()] = a; }); // cloud wins on conflict
          localStorage.setItem('iet_accounts', JSON.stringify(Object.values(merged)));
        } else {
          localStorage.setItem(row.k, JSON.stringify(row.v));
        }
      });
      this._syncing = false;
      this._setBadge('synced');
      return true;
    } catch (e) {
      console.warn('Cloud.bootstrap failed (offline?)', e);
      this._setBadge('offline');
      return false;
    }
  },

  /* Queue a single key for automatic upload (debounced) */
  queuePush(prefixedKey) {
    if (!this.enabled() || this._syncing) return;
    if (prefixedKey === 'iet_session') return;       // never sync the login session
    this._pushQueue[prefixedKey] = true;
    this._setBadge('saving');
    clearTimeout(this._pushTimer);
    this._pushTimer = setTimeout(() => this._flush(), 1200);
  },

  /* Push any queued changes to the cloud immediately (awaitable).
     Used before navigating away (e.g. right after registering) so data
     is in the cloud before the next page pulls it. */
  async flushNow() {
    if (!this.enabled()) return;
    clearTimeout(this._pushTimer);
    await this._flush();
  },

  async _flush() {
    const keys = Object.keys(this._pushQueue);
    this._pushQueue = {};
    if (!keys.length) return;
    const ws = this._ws();
    const rows = keys.map(k => {
      const raw = localStorage.getItem(k);
      if (raw === null) return null;
      let v; try { v = JSON.parse(raw); } catch { v = raw; }
      return { ws, k, v, updated_at: new Date().toISOString() };
    }).filter(Boolean);
    if (!rows.length) return;
    try {
      const res = await fetch(this._base() + '?on_conflict=ws,k', {
        method: 'POST',
        headers: this._headers({ 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify(rows)
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      this._setBadge('synced');
    } catch (e) {
      console.warn('Cloud auto-push failed', e);
      this._setBadge('offline');
      // re-queue so it retries on the next change
      keys.forEach(k => { this._pushQueue[k] = true; });
    }
  },

  /* Small status pill in the navbar so users can SEE it's syncing */
  _setBadge(state) {
    let el = document.getElementById('cloud-status');
    if (!el) {
      const actions = document.querySelector('.navbar-actions');
      if (!actions) return;
      el = document.createElement('span');
      el.id = 'cloud-status';
      el.className = 'cloud-status';
      el.title = 'Cloud sync';
      actions.insertBefore(el, actions.firstChild);
    }
    const map = {
      saving:  { t: '☁️ Saving…', c: '#b67400' },
      synced:  { t: '☁️ Synced',  c: '#12a150' },
      offline: { t: '⚠️ Offline', c: '#e5484d' }
    };
    const s = map[state] || map.synced;
    el.textContent = s.t;
    el.style.color = s.c;
    if (state === 'saving') {
      clearTimeout(this._badgeTimer);
      this._badgeTimer = setTimeout(() => { if (el.textContent === '☁️ Saving…') this._setBadge('synced'); }, 2500);
    }
  }
};
