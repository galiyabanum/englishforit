/* =========================================================
   IT English Trainer — Vocabulary System v2
   Full rewrite: flashcards, match, context test, filters, favorites, sorting
   ========================================================= */

window.VocabSystem = {

  /* --- Add word --- */
  addWord(userId, wordData, opts = {}) {
    const key = `vocab_${userId}`;
    const vocab = Utils.load(key, []);
    if (vocab.find(w => w.word.toLowerCase() === (wordData.word||'').toLowerCase())) {
      if (!opts.silent) Utils.toast('Already in your vocabulary!', 'info');
      return false;
    }
    const item = {
      id: (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : Utils.uid(),
      word: wordData.word || '',
      definition_en: wordData.definition_en || wordData.def || '',
      translation_ru: wordData.translation_ru || wordData.ru || '',
      example: wordData.example || '',
      source: wordData.source || '',
      moduleId: wordData.moduleId || '',
      moduleName: wordData.moduleName || '',
      addedAt: new Date().toISOString(),
      masteryLevel: 0,
      reviewCount: 0,
      isFavorite: false,
      nextReviewDate: Utils.today()
    };
    vocab.push(item);
    Utils.save(key, vocab);
    if (window.Auth && Auth.usingDB()) DB.addVocab(userId, item).catch(e => console.warn('addVocab', e));
    if (!opts.silent) Utils.toast(`"${item.word}" added to vocabulary! 📖`, 'success');
    return true;
  },

  getWords(userId) { return Utils.load(`vocab_${userId}`, []); },

  getDueWords(userId) {
    const today = Utils.today();
    return this.getWords(userId).filter(w => w.nextReviewDate <= today);
  },

  toggleFavorite(userId, wordId) {
    const key = `vocab_${userId}`;
    const vocab = Utils.load(key, []);
    const idx = vocab.findIndex(w => w.id === wordId);
    if (idx === -1) return;
    vocab[idx].isFavorite = !vocab[idx].isFavorite;
    Utils.save(key, vocab);
    if (window.Auth && Auth.usingDB()) DB.updateVocab(wordId, { isFavorite: vocab[idx].isFavorite }).catch(e => console.warn(e));
    return vocab[idx].isFavorite;
  },

  removeWord(userId, wordId) {
    const key = `vocab_${userId}`;
    Utils.save(key, Utils.load(key, []).filter(w => w.id !== wordId));
    if (window.Auth && Auth.usingDB()) DB.removeVocab(wordId).catch(e => console.warn(e));
  },

  recordStudyResult(userId, wordId, correct) {
    const key = `vocab_${userId}`;
    const vocab = Utils.load(key, []);
    const idx = vocab.findIndex(w => w.id === wordId);
    if (idx === -1) return;
    vocab[idx].reviewCount = (vocab[idx].reviewCount || 0) + 1;
    vocab[idx].masteryLevel = correct
      ? Math.min((vocab[idx].masteryLevel || 0) + 1, 5)
      : Math.max((vocab[idx].masteryLevel || 0) - 1, 0);
    vocab[idx].nextReviewDate = Utils.nextReviewDate(vocab[idx].masteryLevel);
    Utils.save(key, vocab);
    if (window.Auth && Auth.usingDB()) {
      DB.updateVocab(wordId, {
        masteryLevel: vocab[idx].masteryLevel, reviewCount: vocab[idx].reviewCount,
        nextReviewDate: vocab[idx].nextReviewDate
      }).catch(e => console.warn(e));
    }
  },

  getStats(userId) {
    const words = this.getWords(userId);
    return {
      total:    words.length,
      new:      words.filter(w => w.masteryLevel === 0).length,
      learning: words.filter(w => w.masteryLevel >= 1 && w.masteryLevel < 4).length,
      mastered: words.filter(w => w.masteryLevel >= 4).length,
      favorites:words.filter(w => w.isFavorite).length,
      due:      this.getDueWords(userId).length
    };
  },

  getModuleTopics(userId) {
    const words = this.getWords(userId);
    const topics = {};
    words.forEach(w => {
      if (w.moduleName) topics[w.moduleId || w.moduleName] = w.moduleName;
    });
    return Object.entries(topics).map(([id, name]) => ({ id, name }));
  },

  /* --- Mastery status (replaces star ratings) ---
     masteryLevel: 0 new · 1–3 learning · 4–5 mastered           */
  masteryStatus(level) {
    const lv = level || 0;
    if (lv === 0) return { label: 'Not started yet',  color: '#8c959f', bg: '#eef1f4' };
    if (lv === 1) return { label: 'First steps',      color: '#0969da', bg: '#ddf4ff' };
    if (lv === 2) return { label: 'Needs practice',   color: '#bc4c00', bg: '#fff1e5' };
    if (lv === 3) return { label: 'Worth reviewing',  color: '#9a6700', bg: '#fff8c5' };
    return { label: 'Confident command', color: '#1a7f37', bg: '#dafbe1' };
  },

  masteryBadge(level) {
    const s = this.masteryStatus(level);
    return `<span class="mastery-badge" style="color:${s.color};background:${s.bg}">${s.label}</span>`;
  },

  /* Bucket a 0–5 mastery level into the 5 status tiers (4 and 5 share one). */
  masteryBucket(level) {
    const lv = level || 0;
    return lv >= 4 ? 4 : lv;
  },

  /* =========================================================
     WORD LIST with sorting + filters
  ========================================================= */
  _sortState: { col: 'word', dir: 'asc' },
  _listFilters: { source: 'all', mastery: 'all', favourites: false },

  setListFilter(key, value, userId) {
    if (key === 'favourites') this._listFilters.favourites = value;
    else this._listFilters[key] = value;
    this.renderWordList('study-area', this._currentFilterWords || this.getWords(userId), userId);
  },

  _applyListFilters(words) {
    const f = this._listFilters;
    return words.filter(w => {
      if (f.source !== 'all' && (w.moduleName || 'General') !== f.source) return false;
      if (f.mastery !== 'all') {
        // Match the exact 5-tier status shown in the table
        if (this.masteryBucket(w.masteryLevel) !== +f.mastery) return false;
      }
      if (f.favourites && !w.isFavorite) return false;
      return true;
    });
  },

  renderWordList(containerId, words, userId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Build source options from the full (pre-filter) set
    const sources = [...new Set(words.map(w => w.moduleName || 'General'))].sort();
    const filtered = this._applyListFilters(words);
    const f = this._listFilters;

    const filterBar = `
      <div class="vocab-filter-bar">
        <div class="vocab-filter-field">
          <label>Source</label>
          <select onchange="VocabSystem.setListFilter('source',this.value,'${userId}')">
            <option value="all" ${f.source === 'all' ? 'selected' : ''}>All sources</option>
            ${sources.map(src => `<option value="${Utils.escapeHTML(src)}" ${f.source === src ? 'selected' : ''}>${Utils.escapeHTML(src)}</option>`).join('')}
          </select>
        </div>
        <div class="vocab-filter-field">
          <label>Mastery</label>
          <select onchange="VocabSystem.setListFilter('mastery',this.value,'${userId}')">
            <option value="all" ${f.mastery === 'all' ? 'selected' : ''}>All levels</option>
            ${[0,1,2,3,4].map(lv => `<option value="${lv}" ${f.mastery === String(lv) ? 'selected' : ''}>${this.masteryStatus(lv).label}</option>`).join('')}
          </select>
        </div>
        <label class="vocab-filter-fav ${f.favourites ? 'on' : ''}">
          <input type="checkbox" ${f.favourites ? 'checked' : ''}
            onchange="VocabSystem.setListFilter('favourites',this.checked,'${userId}')">
          ⭐ Favourites only
        </label>
        <span class="vocab-filter-count">${filtered.length} word${filtered.length === 1 ? '' : 's'}</span>
      </div>`;

    if (!words.length) {
      container.innerHTML = `
        <div style="text-align:center;padding:60px 20px;color:var(--color-text-muted)">
          <div style="font-size:52px;margin-bottom:16px">📭</div>
          <h3 style="margin-bottom:8px">Vocabulary is empty</h3>
          <p style="font-size:14px">While reading documentation, hover over words and click <strong>"+ Add to My Vocabulary"</strong></p>
        </div>`;
      return;
    }

    if (!filtered.length) {
      container.innerHTML = filterBar + `
        <div style="text-align:center;padding:40px 20px;color:var(--color-text-muted)">
          <div style="font-size:40px;margin-bottom:12px">🔍</div>
          <p style="font-size:14px">No words match these filters.</p>
        </div>`;
      return;
    }

    const s = this._sortState;
    const sorted = [...filtered].sort((a, b) => {
      let va = a[s.col] || '', vb = b[s.col] || '';
      if (s.col === 'masteryLevel') { va = +va; vb = +vb; }
      if (s.col === 'addedAt')      { va = new Date(va); vb = new Date(vb); }
      if (va < vb) return s.dir === 'asc' ? -1 : 1;
      if (va > vb) return s.dir === 'asc' ? 1 : -1;
      return 0;
    });

    const arrow = (col) => {
      if (s.col !== col) return '<span style="opacity:0.3;font-size:10px">⇅</span>';
      return s.dir === 'asc'
        ? '<span style="color:var(--color-primary);font-size:10px">▲</span>'
        : '<span style="color:var(--color-primary);font-size:10px">▼</span>';
    };

    const thStyle = 'cursor:pointer;user-select:none;white-space:nowrap';

    container.innerHTML = filterBar + `
      <div style="overflow-x:auto">
      <table class="vocab-table" id="vocab-word-table">
        <thead><tr>
          <th onclick="VocabSystem.sortBy('word','${userId}')" style="${thStyle}">Word ${arrow('word')}</th>
          <th onclick="VocabSystem.sortBy('translation_ru','${userId}')" style="${thStyle}">Translation ${arrow('translation_ru')}</th>
          <th>Definition</th>
          <th onclick="VocabSystem.sortBy('moduleName','${userId}')" style="${thStyle}">Source ${arrow('moduleName')}</th>
          <th onclick="VocabSystem.sortBy('addedAt','${userId}')" style="${thStyle}">Added ${arrow('addedAt')}</th>
          <th onclick="VocabSystem.sortBy('masteryLevel','${userId}')" style="${thStyle}">Mastery ${arrow('masteryLevel')}</th>
          <th>Actions</th>
        </tr></thead>
        <tbody>
          ${sorted.map(w => `
            <tr>
              <td><strong>${Utils.escapeHTML(w.word)}</strong></td>
              <td style="color:var(--color-text-muted)">${Utils.escapeHTML(w.translation_ru)}</td>
              <td style="max-width:200px;font-size:12px;color:var(--color-text-muted)">${Utils.escapeHTML(Utils.truncate(w.definition_en, 60))}</td>
              <td><span class="badge badge-gray" style="font-size:10px">${Utils.escapeHTML(w.moduleName || 'General')}</span></td>
              <td style="font-size:11px;color:var(--color-text-light)">${Utils.formatDate(w.addedAt)}</td>
              <td>${VocabSystem.masteryBadge(w.masteryLevel)}</td>
              <td>
                <div style="display:flex;gap:4px">
                  <button class="btn btn-ghost btn-sm" title="${w.isFavorite ? 'Remove from favourites' : 'Add to favourites'}"
                    onclick="VocabSystem.toggleFavoriteUI('${userId}','${w.id}',this)">
                    ${w.isFavorite ? '⭐' : '☆'}
                  </button>
                  <button class="btn btn-ghost btn-sm" title="Remove word"
                    onclick="VocabSystem.removeWordUI('${userId}','${w.id}')">🗑️</button>
                </div>
              </td>
            </tr>`).join('')}
        </tbody>
      </table>
      </div>`;
  },

  sortBy(col, userId) {
    if (this._sortState.col === col) {
      this._sortState.dir = this._sortState.dir === 'asc' ? 'desc' : 'asc';
    } else {
      this._sortState.col = col;
      this._sortState.dir = 'asc';
    }
    const words = this._currentFilterWords || this.getWords(userId);
    this.renderWordList('study-area', words, userId);
  },

  toggleFavoriteUI(userId, wordId, btn) {
    const isFav = this.toggleFavorite(userId, wordId);
    btn.textContent = isFav ? '⭐' : '☆';
    btn.title = isFav ? 'Remove from favourites' : 'Add to favourites';
    Utils.toast(isFav ? 'Added to favourites ⭐' : 'Removed from favourites', 'info');
  },

  removeWordUI(userId, wordId) {
    if (confirm('Remove this word from your vocabulary?')) {
      this.removeWord(userId, wordId);
      const words = this._currentFilterWords?.filter(w => w.id !== wordId) || this.getWords(userId);
      this.renderWordList('study-area', words, userId);
      Utils.toast('Word removed', 'info');
    }
  },

  /* =========================================================
     FLASHCARDS — Term → Definition, info icon for translation
  ========================================================= */
  _fc: null,

  renderFlashcardMode(containerId, words, userId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (!words.length) {
      container.innerHTML = this._emptyMsg('Add words while reading documentation to use flashcards!');
      return;
    }

    this._fc = { idx: 0, words: Utils.shuffle([...words]), containerId, userId, showingInfo: false };
    this._renderFlashcard();
  },

  _renderFlashcard() {
    const fc = this._fc;
    if (!fc) return;
    const container = document.getElementById(fc.containerId);
    if (!container) return;
    const w = fc.words[fc.idx];

    container.innerHTML = `
      <div style="max-width:560px;margin:0 auto">
        <!-- Card -->
        <div class="fc-card ${fc.flipped ? 'fc-flipped' : ''}" id="fc-main" onclick="VocabSystem._flipCard()">
          <div class="fc-inner">
            <!-- FRONT: English term -->
            <div class="fc-face fc-front">
              <div class="fc-label">TERM</div>
              <div class="fc-word">${Utils.escapeHTML(w.word)}</div>
              ${w.example ? `<div class="fc-example">"${Utils.escapeHTML(w.example)}"</div>` : ''}
              <div class="fc-click-hint">Click to see definition →</div>
              <!-- Info button for translation -->
              <button class="fc-info-btn" onclick="event.stopPropagation();VocabSystem._showTranslation('${w.id}')" title="Show Russian translation">
                ℹ️ Translation
              </button>
              <div class="fc-translation-popup hidden" id="fc-trans-${w.id}">
                🇷🇺 ${Utils.escapeHTML(w.translation_ru)}
              </div>
            </div>
            <!-- BACK: English definition -->
            <div class="fc-face fc-back">
              <div class="fc-label">DEFINITION</div>
              <div class="fc-definition">${Utils.escapeHTML(w.definition_en)}</div>
              ${w.example ? `<div class="fc-example">"${Utils.escapeHTML(w.example)}"</div>` : ''}
            </div>
          </div>
        </div>

        <!-- Progress -->
        <div style="text-align:center;margin:16px 0;color:var(--color-text-muted);font-size:13px">
          Card ${fc.idx + 1} of ${fc.words.length}
          &nbsp;|&nbsp;
          <span style="color:var(--color-success)">${fc.words.filter((_, i) => i < fc.idx).length} reviewed</span>
        </div>

        <!-- Controls -->
        ${fc.flipped ? `
          <div style="display:flex;gap:10px;justify-content:center;margin-bottom:16px">
            <button class="btn btn-danger" onclick="VocabSystem._fcMark(false)">😕 Hard</button>
            <button class="btn btn-secondary" onclick="VocabSystem._fcMark(null)">😐 OK</button>
            <button class="btn btn-success" onclick="VocabSystem._fcMark(true)">😊 Easy</button>
          </div>
        ` : `
          <div style="text-align:center;color:var(--color-text-light);font-size:12px;margin-bottom:16px">
            After seeing the definition, rate how well you knew it
          </div>
        `}

        <!-- Navigation -->
        <div style="display:flex;gap:10px;justify-content:center">
          <button class="btn btn-secondary btn-sm" onclick="VocabSystem._fcPrev()" ${fc.idx===0?'disabled':''}>← Prev</button>
          <button class="btn btn-ghost btn-sm" onclick="VocabSystem._flipCard()">
            ${fc.flipped ? '🔄 Show Term' : '🔄 Flip Card'}
          </button>
          <button class="btn btn-primary btn-sm" onclick="VocabSystem._fcNext()">
            ${fc.idx===fc.words.length-1 ? '🎉 Finish' : 'Next →'}
          </button>
        </div>
      </div>`;
  },

  _flipCard() {
    if (!this._fc) return;
    this._fc.flipped = !this._fc.flipped;
    this._renderFlashcard();
  },

  _showTranslation(wordId) {
    const popup = document.getElementById(`fc-trans-${wordId}`);
    if (popup) { popup.classList.toggle('hidden'); }
  },

  _fcMark(correct) {
    if (!this._fc) return;
    if (correct !== null) this.recordStudyResult(this._fc.userId, this._fc.words[this._fc.idx].id, correct);
    this._fcNext();
  },

  _fcPrev() {
    if (!this._fc || this._fc.idx === 0) return;
    this._fc.idx--; this._fc.flipped = false;
    this._renderFlashcard();
  },

  _fcNext() {
    if (!this._fc) return;
    if (this._fc.idx < this._fc.words.length - 1) {
      this._fc.idx++; this._fc.flipped = false;
      this._renderFlashcard();
    } else {
      Utils.toast('Flashcard session complete! 🎉', 'success');
      document.getElementById(this._fc.containerId).innerHTML = `
        <div style="text-align:center;padding:60px 20px">
          <div style="font-size:60px;margin-bottom:16px">🎉</div>
          <h2>Session Complete!</h2>
          <p style="color:var(--color-text-muted);margin:12px 0">You reviewed all ${this._fc.words.length} cards.</p>
          <button class="btn btn-primary" onclick="VocabSystem.renderFlashcardMode('${this._fc.containerId}',VocabSystem._currentFilterWords||VocabSystem.getWords('${this._fc.userId}'),'${this._fc.userId}')">
            🔄 Study Again
          </button>
        </div>`;
    }
  },

  /* =========================================================
     MATCH GAME — connect pairs, then check
  ========================================================= */
  _match: null,

  renderMatchMode(containerId, words, userId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (words.length < 3) {
      container.innerHTML = this._emptyMsg('Add at least 3 words to use Match mode.');
      return;
    }

    const subset = Utils.shuffle([...words]).slice(0, Math.min(6, words.length));
    const leftItems  = Utils.shuffle(subset.map(w => ({ id: w.id, text: w.word })));
    const rightItems = Utils.shuffle(subset.map(w => ({ id: w.id, text: w.definition_en || w.translation_ru })));

    this._match = {
      containerId, userId,
      total: subset.length,
      leftItems, rightItems,
      selected: null,   // { id, side }
      links: {},        // termWordId -> defWordId  (user-created connections)
      checked: false
    };
    this._renderMatch();
  },

  _renderMatch() {
    const m = this._match;
    const container = document.getElementById(m.containerId);
    if (!container) return;

    const reverse = {};
    Object.keys(m.links).forEach(t => { reverse[m.links[t]] = t; });
    const linkedCount = Object.keys(m.links).length;

    // word lookups
    const termText = id => (m.leftItems.find(x => x.id === id) || {}).text || '';
    const defText  = id => (m.rightItems.find(x => x.id === id) || {}).text || '';

    /* results banner (kept above the board on check) */
    let banner = '';
    if (m.checked) {
      let correct = 0;
      Object.keys(m.links).forEach(t => { if (t === m.links[t]) correct++; });
      const pct = Utils.percent(correct, m.total);
      const emoji = pct >= 80 ? '🏆' : pct >= 50 ? '👍' : '📚';
      banner = `
        <div style="text-align:center;padding:16px 20px">
          <div style="font-size:48px;margin-bottom:6px">${emoji}</div>
          <h2 style="margin-bottom:4px">${correct} / ${m.total} correct</h2>
          <p style="color:var(--color-text-muted)">${pct >= 80 ? 'Great matching!' : 'Review the red rows and try again.'}</p>
        </div>`;
    }

    // 1) Paired rows — term + definition together in ONE row
    const pairsHTML = Object.keys(m.links).map((tid, n) => {
      const did = m.links[tid];
      let rowCls = 'vmatch-pair-row';
      if (m.checked) rowCls += (tid === did) ? ' correct' : ' incorrect';
      const mark = m.checked ? (tid === did ? '✓' : '✕') : (n + 1);
      return `
        <div class="${rowCls}" ${m.checked ? '' : `onclick="VocabSystem._matchUnpair('${tid}')"`} title="${m.checked ? '' : 'Click to separate'}">
          <span class="vmatch-badge">${mark}</span>
          <span class="vmatch-term">${Utils.escapeHTML(termText(tid))}</span>
          <span class="vmatch-link">↔</span>
          <span class="vmatch-def">${Utils.escapeHTML(defText(did))}</span>
          ${m.checked ? '' : '<span class="vmatch-x">✕</span>'}
        </div>`;
    }).join('');

    // 2) Remaining unpaired terms / definitions
    const freeTerms = m.leftItems.filter(it => m.links[it.id] === undefined);
    const freeDefs  = m.rightItems.filter(it => reverse[it.id] === undefined);
    const sel = (id, side) => (m.selected && m.selected.id === id && m.selected.side === side) ? ' selected' : '';
    const allPaired = linkedCount === m.total;

    container.innerHTML = `
      ${banner}
      ${!m.checked ? `
        <div style="margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
          <p style="font-size:13px;color:var(--color-text-muted)">Tap a <strong>term</strong>, then its <strong>definition</strong> — they join into one row.</p>
          <span class="badge badge-primary">Paired: ${linkedCount}/${m.total}</span>
        </div>` : ''}
      ${linkedCount ? `<div class="vmatch-pairs">${pairsHTML}</div>` : ''}
      ${!allPaired ? `
        <div class="match-game-grid" style="margin-top:14px">
          <div>
            <div class="match-col-header">📝 Terms</div>
            <div class="match-col-items">
              ${freeTerms.map(it => `<div class="match-item-card${sel(it.id,'term')}" onclick="VocabSystem._matchClick('${it.id}','term')">${Utils.escapeHTML(it.text)}</div>`).join('')}
            </div>
          </div>
          <div style="display:flex;align-items:center;justify-content:center;font-size:22px;color:var(--color-border)">↔</div>
          <div>
            <div class="match-col-header">📖 Definitions</div>
            <div class="match-col-items">
              ${freeDefs.map(it => `<div class="match-item-card${sel(it.id,'def')}" onclick="VocabSystem._matchClick('${it.id}','def')">${Utils.escapeHTML(it.text)}</div>`).join('')}
            </div>
          </div>
        </div>` : ''}
      <div style="text-align:center;margin-top:20px">
        ${m.checked
          ? `<button class="btn btn-primary" onclick="VocabSystem.renderMatchMode('${m.containerId}',VocabSystem._currentFilterWords||VocabSystem.getWords('${m.userId}'),'${m.userId}')">🔄 Play Again</button>`
          : `<button class="btn btn-primary" ${linkedCount < m.total ? 'disabled' : ''} onclick="VocabSystem._matchCheck()">✓ Check Answers</button>`}
      </div>`;
  },

  _matchClick(wordId, side) {
    const m = this._match;
    if (!m || m.checked) return;
    if (!m.selected) { m.selected = { id: wordId, side }; this._renderMatch(); return; }
    if (m.selected.id === wordId && m.selected.side === side) { m.selected = null; this._renderMatch(); return; }
    if (m.selected.side === side) { m.selected = { id: wordId, side }; this._renderMatch(); return; }

    // Opposite sides — merge into a pair
    const termId = m.selected.side === 'term' ? m.selected.id : wordId;
    const defId  = m.selected.side === 'def'  ? m.selected.id : wordId;
    m.links[termId] = defId;
    m.selected = null;
    this._renderMatch();
  },

  _matchUnpair(termId) {
    const m = this._match;
    if (!m || m.checked) return;
    delete m.links[termId];
    m.selected = null;
    this._renderMatch();
  },

  _matchCheck() {
    const m = this._match;
    if (!m) return;
    m.checked = true;
    Object.keys(m.links).forEach(termId => {
      this.recordStudyResult(m.userId, termId, termId === m.links[termId]);
    });
    this._renderMatch();
  },

  /* =========================================================
     CONTEXT TEST — fill-in-the-blank with word from context
  ========================================================= */
  _test: null,

  renderMiniTest(containerId, words, userId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const withExamples = words.filter(w => w.example && w.example.length > 10);
    if (withExamples.length < 3) {
      container.innerHTML = this._emptyMsg('Add at least 3 words with examples to use the Context Test.');
      return;
    }

    const questions = Utils.shuffle([...withExamples]).slice(0, Math.min(8, withExamples.length)).map(w => {
      // Create a blank in the example sentence
      const wordRegex = new RegExp(w.word, 'i');
      const masked = w.example.replace(wordRegex, '___________');
      // Wrong answers
      const wrongWords = Utils.shuffle(words.filter(x => x.id !== w.id)).slice(0, 3).map(x => x.word);
      const options = Utils.shuffle([w.word, ...wrongWords]);
      return { word: w, masked, options, correctId: w.id };
    });

    this._test = { containerId, userId, questions, idx: 0, score: 0, answers: [] };
    this._renderTestQuestion();
  },

  _renderTestQuestion() {
    const t = this._test;
    const container = document.getElementById(t.containerId);
    if (!container) return;

    if (t.idx >= t.questions.length) {
      this._renderTestResults();
      return;
    }

    const q = t.questions[t.idx];
    const pct = Math.round((t.idx / t.questions.length) * 100);

    container.innerHTML = `
      <div style="max-width:600px;margin:0 auto">
        <!-- Progress bar -->
        <div style="margin-bottom:20px">
          <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--color-text-muted);margin-bottom:6px">
            <span>Question ${t.idx+1} of ${t.questions.length}</span>
            <span>Score: ${t.score} pts</span>
          </div>
          <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
        </div>

        <!-- Task instruction -->
        <div class="alert alert-info" style="margin-bottom:20px">
          <span class="alert-icon">💡</span>
          Choose the correct word to fill in the blank
        </div>

        <!-- Context sentence -->
        <div style="background:var(--color-surface-alt);border:2px solid var(--color-border);border-radius:12px;padding:24px;margin-bottom:24px;text-align:center">
          <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--color-text-muted);margin-bottom:12px">
            Complete the sentence:
          </div>
          <div style="font-size:18px;line-height:1.7;color:var(--color-text);font-weight:500">
            ${Utils.escapeHTML(q.masked)}
          </div>
          ${q.word.moduleName ? `<div style="margin-top:12px"><span class="badge badge-gray">${Utils.escapeHTML(q.word.moduleName)}</span></div>` : ''}
        </div>

        <!-- Answer options — LARGE buttons -->
        <div class="test-options-grid">
          ${q.options.map((opt, i) => `
            <button class="test-option-btn" onclick="VocabSystem._testAnswer('${Utils.escapeHTML(opt)}','${Utils.escapeHTML(q.word.word)}','${q.word.id}')">
              <span class="test-option-letter">${String.fromCharCode(65+i)}</span>
              <span class="test-option-text">${Utils.escapeHTML(opt)}</span>
            </button>`).join('')}
        </div>
      </div>`;
  },

  _testAnswer(selected, correct, wordId) {
    const t = this._test;
    if (!t) return;
    const isRight = selected.toLowerCase() === correct.toLowerCase();
    if (isRight) t.score++;
    t.answers.push({ word: correct, correct: isRight });
    this.recordStudyResult(t.userId, wordId, isRight);

    // Show feedback briefly
    document.querySelectorAll('.test-option-btn').forEach(btn => {
      btn.disabled = true;
      const text = btn.querySelector('.test-option-text')?.textContent || '';
      if (text.toLowerCase() === correct.toLowerCase()) btn.classList.add('correct');
      else if (text.toLowerCase() === selected.toLowerCase() && !isRight) btn.classList.add('incorrect');
    });

    setTimeout(() => {
      t.idx++;
      this._renderTestQuestion();
    }, 900);
  },

  _renderTestResults() {
    const t = this._test;
    const container = document.getElementById(t.containerId);
    if (!container) return;
    const pct = Utils.percent(t.score, t.questions.length);
    const emoji = pct >= 80 ? '🏆' : pct >= 60 ? '👍' : '📚';

    container.innerHTML = `
      <div style="text-align:center;padding:40px 20px;max-width:500px;margin:0 auto">
        <div style="font-size:64px;margin-bottom:16px">${emoji}</div>
        <h2 style="margin-bottom:8px">Context Test Complete!</h2>
        <div style="font-size:48px;font-weight:700;color:var(--color-primary);margin:16px 0">${t.score}/${t.questions.length}</div>
        <div class="progress-bar-wrap" style="margin-bottom:8px"><div class="progress-bar-fill ${pct>=80?'success':''}" style="width:${pct}%"></div></div>
        <p style="color:var(--color-text-muted);margin-bottom:24px">
          ${pct >= 80 ? 'Excellent! You clearly understand these words in context.' :
            pct >= 60 ? 'Good work! Review the words you missed.' :
            'Keep practising — flashcards will help you learn these words better.'}
        </p>

        <!-- Results breakdown -->
        <div style="text-align:left;background:var(--color-surface-alt);border-radius:12px;padding:16px;margin-bottom:24px">
          ${t.answers.map(a => `
            <div style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--color-border-soft)">
              <span>${a.correct ? '✅' : '❌'}</span>
              <span style="font-size:13px;font-weight:${a.correct?'600':'400'}">${Utils.escapeHTML(a.word)}</span>
            </div>`).join('')}
        </div>

        <div style="display:flex;gap:10px;justify-content:center">
          <button class="btn btn-primary" onclick="VocabSystem.renderMiniTest('${t.containerId}',VocabSystem._currentFilterWords||VocabSystem.getWords('${t.userId}'),'${t.userId}')">
            🔄 Try Again
          </button>
          <button class="btn btn-secondary" onclick="document.querySelector('[data-mode=flashcard]')?.click()">
            Switch to Flashcards
          </button>
        </div>
      </div>`;
  },

  /* =========================================================
     FILTER HELPERS
  ========================================================= */
  _currentFilterWords: null,

  getFilteredWords(userId, filter) {
    const all = this.getWords(userId);
    if (filter === 'favorites') return all.filter(w => w.isFavorite);
    if (filter && filter !== 'all') return all.filter(w => w.moduleId === filter);
    return all;
  },

  /* =========================================================
     EMPTY STATE
  ========================================================= */
  _emptyMsg(text) {
    return `<div style="text-align:center;padding:60px 20px;color:var(--color-text-muted)">
      <div style="font-size:48px;margin-bottom:16px">📭</div>
      <p style="font-size:14px">${text}</p>
    </div>`;
  }
};
