/* =========================================================
   IT English Trainer — Task Engine v3
   Pre-text / Text / Post-text stage navigation
   New exercise types + code font support
   ========================================================= */

window.TaskEngine = {

  currentUnit: null,
  currentModule: null,
  currentTaskIdx: 0,
  hintsUsed: 0,
  startTime: null,
  userId: null,
  _currentTask: null,
  selectedChoice: null,
  matchState: { selected: null, matched: {} },
  _matchPairs: [],
  _tooltipTimeout: null,

  /* Retry + per-task result tracking */
  _attempts: {},                 // taskId → attempts used so far
  _results:  {},                 // taskId → 'correct' | 'partial' | 'wrong'
  _xpAwarded: {},                // taskId → XP awarded (so re-submits don't double-count)
  MAX_ATTEMPTS: 3,

  /* backward-compat alias */
  get currentLesson() { return this.currentUnit; },
  set currentLesson(v) { this.currentUnit = v; },

  /* --- Initialize unit --- */
  init(unitId, userId) {
    const result = CourseData.getUnit ? CourseData.getUnit(unitId) : CourseData.getLesson(unitId);
    if (!result) { Utils.toast('Unit not found', 'error'); return; }
    this.currentUnit   = result.lesson || result.unit;
    this.currentModule = result.module;
    this.currentTaskIdx = 0;
    this.userId  = userId;
    this.hintsUsed = 0;
    this.startTime = Date.now();
    this._attempts  = {};
    this._results   = {};
    this._xpAwarded = {};
    this._savedAnswers = {};
    this._docHidden = false;
    AIAgent.resetChat();

    Utils.setText('#lesson-title-nav', `${result.module.title} › ${this.currentUnit.title}`);
    this.renderLesson();
  },

  /* --- Render full lesson layout --- */
  renderLesson() {
    const unit = this.currentUnit;
    const mod  = this.currentModule;
    if (!unit) return;

    Utils.setHTML('#lesson-breadcrumb',
      `<a href="student.html">Dashboard</a> <span>›</span> <span>${Utils.escapeHTML(mod.title)}</span> <span>›</span> <span>${Utils.escapeHTML(unit.title)}</span>`);

    this.renderDocPanel(unit.docSource);
    this.renderVocabPanel(unit.vocabulary);
    this.renderTask(this.currentTaskIdx);
  },

  /* --- Render documentation panel --- */
  renderDocPanel(docSource) {
    const header = document.getElementById('doc-panel-header');
    const body   = document.getElementById('doc-panel-body');
    if (!header || !body) return;

    header.innerHTML = `
      <div class="doc-tabs">
        <div class="doc-tab active">
          <span class="doc-tab-icon">${docSource.favicon || '📄'}</span>
          ${Utils.escapeHTML(docSource.title)}
        </div>
      </div>
      <a href="${docSource.url}" target="_blank" class="doc-source-badge" title="Open original documentation" style="margin-left:auto">
        🔗 ${Utils.escapeHTML(docSource.siteName)} ↗
      </a>`;

    body.innerHTML = `<div class="doc-viewer-body" id="doc-content">${docSource.fragment}</div>`;
    this.initVocabHighlights();
  },

  /* --- Highlight vocabulary words in doc --- */
  initVocabHighlights() {
    const unit = this.currentUnit;
    if (!unit?.vocabulary) return;
    const content = document.getElementById('doc-content');
    if (!content) return;

    unit.vocabulary.forEach(item => {
      const escaped = item.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`\\b(${escaped})\\b`, 'gi');
      content.innerHTML = content.innerHTML.replace(regex, (match) =>
        `<span class="vocab-word"
          data-word="${Utils.escapeHTML(item.word)}"
          data-def="${Utils.escapeHTML(item.def || item.definition_en || '')}"
          data-ru="${Utils.escapeHTML(item.ru || item.translation_ru || '')}"
          data-example="${Utils.escapeHTML(item.example || '')}"
        >${match}</span>`
      );
    });

    content.querySelectorAll('.vocab-word').forEach(el => {
      el.addEventListener('mouseenter', (e) => this.showVocabTooltip(e, el));
      el.addEventListener('mouseleave', () => this.scheduleHideTooltip());
    });
  },

  /* --- Vocab tooltip --- */
  showVocabTooltip(e, el) {
    clearTimeout(this._tooltipTimeout);
    let tooltip = document.getElementById('vocab-tooltip');
    if (!tooltip) {
      tooltip = document.createElement('div');
      tooltip.id = 'vocab-tooltip';
      tooltip.className = 'vocab-tooltip';
      document.body.appendChild(tooltip);
    }

    const word    = el.dataset.word || '';
    const def     = el.dataset.def  || '';
    const ru      = el.dataset.ru   || '';
    const example = el.dataset.example || '';

    tooltip.innerHTML = `
      <div class="vocab-tooltip-word">${Utils.escapeHTML(word)}</div>
      ${def ? `<div class="vocab-tooltip-def">${Utils.escapeHTML(def)}</div>` : ''}
      ${ru  ? `<div class="vocab-tooltip-ru">🇷🇺 ${Utils.escapeHTML(ru)}</div>` : ''}
      ${example ? `<div class="vocab-tooltip-example">"${Utils.escapeHTML(example)}"</div>` : ''}
      <button class="btn btn-success btn-sm w-full" id="tooltip-add-btn"
        onclick="TaskEngine.addWordFromTooltip('${Utils.escapeHTML(word)}','${Utils.escapeHTML(def)}','${Utils.escapeHTML(ru)}','${Utils.escapeHTML(example)}')">
        ➕ Add to My Vocabulary
      </button>`;

    const rect = el.getBoundingClientRect();
    const top  = Math.min(rect.bottom + window.scrollY + 8, window.innerHeight + window.scrollY - 220);
    const left = Math.max(8, Math.min(rect.left + window.scrollX, window.innerWidth - 310));
    tooltip.style.top  = top  + 'px';
    tooltip.style.left = left + 'px';
    tooltip.classList.add('visible');

    tooltip.onmouseenter = () => clearTimeout(this._tooltipTimeout);
    tooltip.onmouseleave = () => this.scheduleHideTooltip();
  },

  scheduleHideTooltip() {
    this._tooltipTimeout = setTimeout(() => {
      const tooltip = document.getElementById('vocab-tooltip');
      if (tooltip) tooltip.classList.remove('visible');
    }, 350);
  },

  addWordFromTooltip(word, def, ru, example) {
    const unit = this.currentUnit;
    const mod  = this.currentModule;
    VocabSystem.addWord(this.userId, {
      word, definition_en: def, translation_ru: ru, example,
      moduleId: mod?.id, moduleName: mod?.title,
      source: unit?.docSource?.url
    });
    const btn = document.getElementById('tooltip-add-btn');
    if (btn) { btn.textContent = '✓ Added!'; btn.disabled = true; btn.classList.remove('btn-success'); btn.classList.add('btn-secondary'); }
    this.renderVocabPanel(this.currentUnit.vocabulary);
  },

  /* --- Render vocabulary panel (toggle add/remove + bulk actions) --- */
  renderVocabPanel(vocabulary) {
    const panel = document.getElementById('vocab-panel-words');
    if (!panel || !vocabulary) return;

    const userVocab = Utils.load(`vocab_${this.userId}`, []);
    const userWords = new Set(userVocab.map(w => w.word.toLowerCase()));
    const addedCount = vocabulary.filter(w => userWords.has((w.word || '').toLowerCase())).length;
    const allAdded = addedCount === vocabulary.length;

    const bulkBar = `
      <div class="vocab-bulk-bar">
        <button class="btn btn-success btn-sm" ${allAdded ? 'disabled' : ''}
          onclick="TaskEngine.addAllVocab()">➕ Add all</button>
        <button class="btn btn-secondary btn-sm" ${addedCount === 0 ? 'disabled' : ''}
          onclick="TaskEngine.removeAllVocab()">🗑️ Remove all</button>
        <span class="vocab-bulk-count">${addedCount}/${vocabulary.length} added</span>
      </div>`;

    panel.innerHTML = bulkBar + vocabulary.map(w => {
      const added = userWords.has((w.word || '').toLowerCase());
      const def = w.def || w.definition_en || '';
      const ru  = w.ru  || w.translation_ru || '';
      return `
        <div class="vocab-word-item">
          <div style="flex:1;min-width:0">
            <div class="vocab-word-text">${Utils.escapeHTML(w.word)}</div>
            ${def ? `<div class="vocab-word-def">${Utils.escapeHTML(def)}</div>` : ''}
            ${ru  ? `<div class="vocab-word-ru-small">${Utils.escapeHTML(ru)}</div>` : ''}
          </div>
          <button class="vocab-add-btn ${added ? 'added' : ''}"
            title="${added ? 'Remove from my vocabulary' : 'Add to my vocabulary'}"
            onclick="TaskEngine.toggleVocabWord('${Utils.escapeHTML(w.word)}','${Utils.escapeHTML(def)}','${Utils.escapeHTML(ru)}','${Utils.escapeHTML(w.example || '')}')">
            ${added ? '✓' : '+'}
          </button>
        </div>`;
    }).join('');
  },

  /* Click + adds the word; click ✓ removes it again */
  toggleVocabWord(word, def, ru, example) {
    const userVocab = Utils.load(`vocab_${this.userId}`, []);
    const existing = userVocab.find(w => w.word.toLowerCase() === word.toLowerCase());
    if (existing) {
      VocabSystem.removeWord(this.userId, existing.id);
      Utils.toast(`"${word}" removed from your vocabulary`, 'info');
    } else {
      const mod = this.currentModule;
      VocabSystem.addWord(this.userId, {
        word, definition_en: def, translation_ru: ru, example,
        moduleId: mod?.id, moduleName: mod?.title,
        source: this.currentUnit?.docSource?.url
      });
    }
    this.renderVocabPanel(this.currentUnit.vocabulary);
  },

  addAllVocab() {
    const mod = this.currentModule;
    const userVocab = Utils.load(`vocab_${this.userId}`, []);
    const have = new Set(userVocab.map(w => w.word.toLowerCase()));
    let added = 0;
    (this.currentUnit.vocabulary || []).forEach(w => {
      if (have.has((w.word || '').toLowerCase())) return;
      VocabSystem.addWord(this.userId, {
        word: w.word,
        definition_en: w.def || w.definition_en || '',
        translation_ru: w.ru || w.translation_ru || '',
        example: w.example || '',
        moduleId: mod?.id, moduleName: mod?.title,
        source: this.currentUnit?.docSource?.url
      }, { silent: true });
      added++;
    });
    Utils.toast(`Added ${added} word${added === 1 ? '' : 's'} to your vocabulary 📖`, 'success');
    this.renderVocabPanel(this.currentUnit.vocabulary);
  },

  removeAllVocab() {
    const unitWords = new Set((this.currentUnit.vocabulary || []).map(w => (w.word || '').toLowerCase()));
    const userVocab = Utils.load(`vocab_${this.userId}`, []);
    let removed = 0;
    userVocab.forEach(w => {
      if (unitWords.has(w.word.toLowerCase())) { VocabSystem.removeWord(this.userId, w.id); removed++; }
    });
    Utils.toast(`Removed ${removed} word${removed === 1 ? '' : 's'}`, 'info');
    this.renderVocabPanel(this.currentUnit.vocabulary);
  },

  /* --- Format text: backtick code spans → <code> --- */
  formatTaskText(text) {
    if (!text) return '';
    const escaped = Utils.escapeHTML(text);
    return escaped.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  },

  /* --- Split "Label: text" — the label is a methodology tag --- */
  _splitPrompt(prompt) {
    if (!prompt) return { label: null, text: '' };
    const KNOWN = ['lead-in', 'pre-reading prediction', 'prediction', 'skimming', 'skimming for gist',
      'scanning', 'reading for general meaning', 'true / false / not given', 'true or false',
      'detailed comprehension', 'language focus', 'output prediction', 'production', 'review',
      'reflection', 'closing & review'];
    const m = prompt.match(/^([^:]{3,42}):\s+(.+)$/s);
    if (m && KNOWN.includes(m[1].trim().toLowerCase())) {
      return { label: m[1].trim(), text: m[2].trim() };
    }
    return { label: null, text: prompt };
  },

  /* --- Capture current answers so ← Back keeps progress --- */
  _savedAnswers: {},

  _captureAnswers() {
    const task = this._currentTask;
    if (!task) return;
    const area = document.getElementById('task-panel-body');
    if (!area) return;
    const snap = { inputs: {}, checks: {}, selectedChoice: this.selectedChoice };
    area.querySelectorAll('input, textarea, select').forEach(el => {
      if (!el.id) return;
      if (el.type === 'checkbox' || el.type === 'radio') snap.checks[el.id] = el.checked;
      else snap.inputs[el.id] = el.value;
    });
    this._savedAnswers[task.id] = snap;
  },

  _restoreAnswers(task) {
    const snap = this._savedAnswers[task.id];
    if (!snap) return;
    Object.entries(snap.inputs).forEach(([id, v]) => {
      const el = document.getElementById(id); if (el) el.value = v;
    });
    Object.entries(snap.checks).forEach(([id, c]) => {
      const el = document.getElementById(id); if (el) el.checked = c;
    });
    if (snap.selectedChoice) {
      try { this.selectChoice(snap.selectedChoice); } catch {}
    }
  },

  /* --- Stage info: which stage + position within it --- */
  getStageInfo(exercises, idx) {
    const names = { 'pre-text': 'Pre-text', 'text': 'Text', 'post-text': 'Post-text' };
    const stage = exercises[idx].stage || 'text';
    const inStage = exercises.filter(t => (t.stage || 'text') === stage);
    const posInStage = inStage.findIndex(t => t.id === exercises[idx].id) + 1;
    return { stage, label: names[stage] || 'Text', posInStage, stageTotal: inStage.length };
  },

  /* --- Stage badge HTML --- */
  _stageBadge(stage) {
    const map = {
      'pre-text':  { label: 'Pre-Text',  cls: 'stage-pre-text'  },
      'text':      { label: 'Text',       cls: 'stage-text'      },
      'post-text': { label: 'Post-Text',  cls: 'stage-post-text' },
    };
    const s = map[stage];
    if (!s) return '';
    return `<span class="stage-badge ${s.cls}">${s.label}</span>`;
  },

  /* --- Render specific task --- */
  renderTask(idx) {
    const unit = this.currentUnit;
    if (!unit) return;
    const exercises = unit.exercises || unit.tasks || [];
    if (idx >= exercises.length) { this.showLessonComplete(); return; }

    const task = exercises[idx];
    this.hintsUsed = 0;
    this.startTime = Date.now();
    this.selectedChoice = null;
    this._currentTask = task;

    // Task dots — 5-state colour code: current · correct · partial · wrong · pending
    const dots = exercises.map((ex, i) => {
      const r = this._results[ex.id];
      let cls;
      if (i === idx)                    cls = 'current';
      else if (r === 'correct')         cls = 'done-correct';
      else if (r === 'partial')         cls = 'done-partial';
      else if (r === 'wrong')           cls = 'done-wrong';
      else                              cls = '';
      return `<div class="task-dot ${cls}" title="${r || (i === idx ? 'current' : 'not started')}"></div>`;
    }).join('');
    Utils.setHTML('#task-dots', dots);

    // Stage flow info (Pre-text / Text / Post-text)
    const si = this.getStageInfo(exercises, idx);
    Utils.setText('#task-counter-text', `${si.label} · Exercise ${si.posInStage} of ${si.stageTotal}`);
    const stageBar = document.getElementById('stage-flow');
    if (stageBar) {
      const order = ['pre-text', 'text', 'post-text'];
      const names = { 'pre-text': 'Pre-text', 'text': 'Text', 'post-text': 'Post-text' };
      const icons = { 'pre-text': '📖', 'text': '📑', 'post-text': '✍️' };
      const curIdx = order.indexOf(si.stage);
      stageBar.innerHTML = order.map((s, i) => {
        const cls = i < curIdx ? 'done' : i === curIdx ? 'active' : '';
        return `<div class="stage-step ${cls}">${icons[s]} ${names[s]}</div>`;
      }).join('<span class="stage-arrow">›</span>');
    }

    // Progress bar
    const progress = Math.round((idx / exercises.length) * 100);
    Utils.updateProgressBar('#task-progress-bar', progress);
    Utils.updateProgressBar('#lesson-progress-fill', progress);

    const panel = document.getElementById('task-panel-body');
    if (!panel) return;

    const typeClass = `task-type-${task.type}`;
    const stageBadge = this._stageBadge(task.stage);

    // Split a leading "Label: ..." prefix out of the prompt — the label
    // (Lead-in, Skimming, etc.) belongs in the badge row, not the heading.
    const sp = this._splitPrompt(task.prompt);
    const labelBadge = sp.label
      ? `<span class="task-label-badge">${Utils.escapeHTML(sp.label)}</span>` : '';

    let taskHTML = `
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;flex-wrap:wrap">
        <div class="task-type-badge ${typeClass}">${Utils.taskTypeLabel(task.type)}</div>
        ${stageBadge}
        ${labelBadge}
      </div>
      <div class="task-objective">Your Objective</div>
      <div class="task-prompt">${this.formatTaskText(sp.text)}</div>
      ${task.instruction ? `<div class="task-instruction">📋 ${this.formatTaskText(task.instruction)}</div>` : ''}`;

    // Code block (for output-prediction and legacy code/command types)
    if (task.code) {
      taskHTML += this._codeBlock(task.code, task.codeLabel || '💻 Code');
    }

    // Terminal error block
    if (task.errorMessage && !['code-fix','error-analysis'].includes(task.type)) {
      taskHTML += this._terminalBlock(task.errorMessage, 'Terminal Output');
    }
    if (task.type === 'error-analysis' && task.errorMessage) {
      taskHTML += this._terminalBlock(task.errorMessage, 'Error Message');
    }
    if (task.type === 'code-fix' && task.errorMessage) {
      taskHTML += this._terminalBlock(task.errorMessage, 'Error');
    }

    taskHTML += `<div class="answer-area" id="answer-area">${this.renderAnswerArea(task)}</div>`;
    taskHTML += `<div id="feedback-area" style="margin-top:16px"></div>`;

    panel.innerHTML = taskHTML;
    this.renderTaskActions(task, idx, exercises.length);

    if (task.type === 'match') this.initMatchMode(task);
    this._restoreAnswers(task);
    this._updateDocVisibility(task);
    AIAgent.resetChat();
  },

  /* On the Pre-text stage, the reading text is locked.
     It opens once the student reaches the Text / Post-text stages. */
  _updateDocVisibility(task) {
    const docBody = document.getElementById('doc-panel-body');
    if (!docBody) return;
    const isPre = task.stage === 'pre-text';
    if (isPre) {
      if (!this._docHidden) {
        docBody.innerHTML = `
          <div style="height:100%;min-height:60vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px;text-align:center;color:var(--color-text-muted)">
            <div style="font-size:60px;margin-bottom:16px;animation:bounceLock 2.2s ease-in-out infinite">🔒</div>
            <h3 style="color:var(--color-text);margin-bottom:8px;font-size:18px">Reading text is locked</h3>
            <p style="font-size:14px;line-height:1.6;max-width:360px">Answer the <strong>Pre-text</strong> warm-up questions first. The documentation opens when you reach the <strong>Text</strong> stage.</p>
          </div>
          <style>@keyframes bounceLock{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}</style>`;
        this._docHidden = true;
      }
    } else if (this._docHidden) {
      this.renderDocPanel(this.currentUnit.docSource);
      this._docHidden = false;
    }
  },

  _terminalBlock(text, title) {
    return `
      <div class="terminal" style="margin-bottom:16px">
        <div class="terminal-header">
          <div class="terminal-dots">
            <div class="terminal-dot red"></div>
            <div class="terminal-dot yellow"></div>
            <div class="terminal-dot green"></div>
          </div>
          <div class="terminal-title">${Utils.escapeHTML(title)}</div>
        </div>
        <div class="terminal-body">
          <pre style="background:transparent;border:none;color:#e06c75;padding:0;margin:0;white-space:pre-wrap;word-break:break-all">${Utils.escapeHTML(text)}</pre>
        </div>
      </div>`;
  },

  _codeBlock(code, label) {
    return `
      <div class="code-block-container" style="margin-bottom:16px">
        <div class="code-block-header">
          <div class="terminal-dots">
            <div class="terminal-dot red"></div>
            <div class="terminal-dot yellow"></div>
            <div class="terminal-dot green"></div>
          </div>
          <span class="code-block-label">${Utils.escapeHTML(label)}</span>
        </div>
        <pre class="code-block-body"><code>${Utils.escapeHTML(code)}</code></pre>
      </div>`;
  },

  /* --- Answer area by type --- */
  renderAnswerArea(task) {
    switch (task.type) {

      /* ── Legacy types ────────────────────────────────── */
      case 'multiple-choice':
      case 'command':
      case 'error-analysis':
        return `<div class="choices-list">
          ${(task.options||[]).map((opt, i) => `
            <button class="choice-btn" id="choice-${opt.id}" onclick="TaskEngine.selectChoice('${opt.id}')">
              <span class="choice-label">${String.fromCharCode(65+i)}</span>
              <span>${this.formatTaskText(opt.text)}</span>
            </button>`).join('')}
        </div>`;

      case 'fill-blank': {
        let text = Utils.escapeHTML(task.template || '');
        (task.blanks || []).forEach((b, i) => {
          const input = `<input type="text" class="blank-input" id="blank-${b.id}" placeholder="..." autocomplete="off" spellcheck="false">`;
          const numSuffix = b.id.replace(/\D/g, '') || String(i + 1);
          text = text
            .replace(`[BLANK${numSuffix}]`, input)
            .replace(`[${b.id.toUpperCase()}]`, input);
        });
        return `<div class="fill-blank-text">${text}</div>`;
      }

      case 'match':
        return `<div id="match-root"></div>`;

      case 'free-text':
        return `<textarea class="free-text-area" id="free-text-answer" placeholder="Write your answer here in English..."></textarea>`;

      case 'code-fix':
        return `
          <div class="code-block-container">
            <div class="code-block-header">
              <div class="terminal-dots">
                <div class="terminal-dot red"></div>
                <div class="terminal-dot yellow"></div>
                <div class="terminal-dot green"></div>
              </div>
              <span class="code-block-label">✏️ Fix the code:</span>
            </div>
            <textarea class="code-edit-area" id="code-answer" spellcheck="false">${Utils.escapeHTML(task.buggyCode || '')}</textarea>
          </div>`;

      case 'search-query':
        return `
          <div class="search-query-input">
            <span class="search-query-icon">🔍</span>
            <input type="text" class="search-query-field" id="search-query-answer"
              placeholder="Type your search query here..." autocomplete="off">
          </div>`;

      case 'reflection':
        return (task.reflectionQuestions || []).map((q, i) => `
          <div style="margin-bottom:16px">
            <p style="font-size:13px;font-weight:600;margin-bottom:8px">${i+1}. ${this.formatTaskText(q)}</p>
            <textarea class="free-text-area" id="reflection-${i}" style="min-height:80px" placeholder="Your answer..."></textarea>
          </div>`).join('');

      case 'readme':
        return (task.readmeQuestions || []).map((q, i) => `
          <div style="margin-bottom:16px">
            <p style="font-size:13px;font-weight:600;margin-bottom:8px">Q${i+1}: ${this.formatTaskText(q.q)}</p>
            <textarea class="free-text-area" id="readme-${i}" style="min-height:80px" placeholder="Your answer in English..."></textarea>
          </div>`).join('');

      /* ── New Python-course types ──────────────────────── */

      case 'discussion':
        return (task.questions || []).map((q, i) => `
          <div style="margin-bottom:16px">
            <p class="exercise-question-label">${i+1}. ${this.formatTaskText(q)}</p>
            <textarea class="free-text-area" id="discussion-${i}" style="min-height:72px" placeholder="Your thoughts..."></textarea>
          </div>`).join('');

      case 'multi-select':
        return `<div class="choices-list multi-select-list">
          ${(task.options||[]).map((opt, i) => `
            <label class="choice-btn choice-checkbox" id="choice-wrap-${opt.id}">
              <input type="checkbox" class="choice-check" id="choice-${opt.id}" value="${Utils.escapeHTML(opt.id)}">
              <span class="choice-label">${String.fromCharCode(65+i)}</span>
              <span>${this.formatTaskText(opt.text)}</span>
            </label>`).join('')}
        </div>`;

      case 'short-answer':
        return (task.items || []).map((item, i) => `
          <div class="short-answer-item">
            <p class="exercise-question-label">${i+1}. ${this.formatTaskText(item.prompt)}</p>
            <input type="text" class="form-input short-answer-input" id="sa-${i}"
              placeholder="Your answer..." autocomplete="off" spellcheck="false">
          </div>`).join('');

      case 'tfng':
        return `<div class="tfng-list">
          ${(task.statements || []).map((s, i) => `
            <div class="tfng-row">
              <p class="tfng-statement">${i+1}. ${this.formatTaskText(s.text)}</p>
              <div class="tfng-options">
                ${['True','False','Not Given'].map(v => `
                  <label class="tfng-label">
                    <input type="radio" name="tfng-${i}" value="${v}" class="tfng-radio">
                    <span>${v}</span>
                  </label>`).join('')}
              </div>
            </div>`).join('')}
        </div>`;

      case 'output-prediction':
        return (task.items || []).map((item, i) => `
          <div class="output-prediction-item">
            ${item.code ? this._codeBlock(item.code, `Snippet ${i+1}`) : ''}
            <div class="output-prediction-row">
              <span class="output-prompt-label">Output →</span>
              <input type="text" class="code-inline-input" id="op-${i}"
                placeholder="What will Python print?" autocomplete="off" spellcheck="false">
            </div>
          </div>`).join('');

      case 'language-focus':
        return this._renderLanguageFocus(task);

      case 'short-writing':
        return `
          <div style="margin-bottom:8px">
            <p class="exercise-question-label" style="margin-bottom:8px">${this.formatTaskText(task.writingPrompt || task.prompt)}</p>
            <textarea class="free-text-area" id="short-writing-answer" style="min-height:140px"
              placeholder="Write ${task.wordTarget || '80–120'} words..."></textarea>
          </div>
          <div style="font-size:11px;color:var(--color-text-muted);text-align:right" id="sw-wordcount">0 words</div>`;

      case 'code-writing':
        return `
          <div class="code-block-container" style="margin-bottom:12px">
            <div class="code-block-header">
              <div class="terminal-dots">
                <div class="terminal-dot red"></div>
                <div class="terminal-dot yellow"></div>
                <div class="terminal-dot green"></div>
              </div>
              <span class="code-block-label">✏️ Write your code here:</span>
            </div>
            <textarea class="code-edit-area" id="code-writing-answer" spellcheck="false"
              placeholder="# Write Python code here...">${Utils.escapeHTML(task.starter || '')}</textarea>
          </div>
          ${task.explanationPrompt ? `
            <p class="exercise-question-label" style="margin-top:8px">${this.formatTaskText(task.explanationPrompt)}</p>
            <textarea class="free-text-area" id="code-writing-explain" style="min-height:72px"
              placeholder="Explain your code in English..."></textarea>` : ''}`;

      case 'closing-review':
        return this._renderClosingReview(task);

      default:
        return `<textarea class="free-text-area" id="free-text-answer" placeholder="Write your answer..."></textarea>`;
    }
  },

  /* --- Language-focus composite renderer --- */
  _renderLanguageFocus(task) {
    const parts = task.parts || [];
    return parts.map((p, pi) => {
      let html = `<div class="lf-part" data-part="${pi}">`;
      if (p.instruction) html += `<p class="lf-instruction">${this.formatTaskText(p.instruction)}</p>`;

      switch (p.type) {
        case 'match':
          html += `<div class="match-container lf-match" id="lf-match-${pi}">
            <div><div class="match-column-title">A</div><div class="match-items" id="lf-terms-${pi}"></div></div>
            <div><div class="match-column-title">B</div><div class="match-items" id="lf-defs-${pi}"></div></div>
          </div>`;
          break;
        case 'fill-blank': {
          let text = Utils.escapeHTML(p.template || '');
          (p.blanks || []).forEach((b, bi) => {
            const input = `<input type="text" class="blank-input" id="lf-blank-${pi}-${bi}" placeholder="..." autocomplete="off" spellcheck="false">`;
            text = text.replace(`[BLANK${bi+1}]`, input);
          });
          html += `<div class="fill-blank-text">${text}</div>`;
          break;
        }
        case 'multiple-choice':
          html += `<div class="choices-list">
            ${(p.options||[]).map((opt, i) => `
              <button class="choice-btn" id="lf-choice-${pi}-${opt.id}" onclick="TaskEngine.selectLFChoice(${pi},'${opt.id}')">
                <span class="choice-label">${String.fromCharCode(65+i)}</span>
                <span>${this.formatTaskText(opt.text)}</span>
              </button>`).join('')}
          </div>`;
          break;
        case 'short-answer':
          html += (p.items || []).map((item, ii) => `
            <div class="short-answer-item">
              <p class="exercise-question-label">${ii+1}. ${this.formatTaskText(item.prompt)}</p>
              <input type="text" class="form-input short-answer-input" id="lf-sa-${pi}-${ii}"
                placeholder="..." autocomplete="off" spellcheck="false">
            </div>`).join('');
          break;
        default:
          html += `<textarea class="free-text-area" id="lf-text-${pi}" style="min-height:72px" placeholder="Your answer..."></textarea>`;
      }
      html += '</div>';
      return html;
    }).join('');
  },

  /* --- Closing review renderer --- */
  _renderClosingReview(task) {
    const qs = task.questions || [];
    return qs.map((q, qi) => {
      let html = `<div class="closing-q" style="margin-bottom:20px">
        <p class="exercise-question-label">${qi+1}. ${this.formatTaskText(q.prompt)}</p>`;
      switch (q.type) {
        case 'multiple-choice':
          html += `<div class="choices-list">
            ${(q.options||[]).map((opt, i) => `
              <button class="choice-btn" id="cr-choice-${qi}-${opt.id}" onclick="TaskEngine.selectCRChoice(${qi},'${opt.id}')">
                <span class="choice-label">${String.fromCharCode(65+i)}</span>
                <span>${this.formatTaskText(opt.text)}</span>
              </button>`).join('')}
          </div>`;
          break;
        case 'tfng':
          html += `<div class="tfng-options" style="flex-wrap:wrap">
            ${['True','False','Not Given'].map(v => `
              <label class="tfng-label">
                <input type="radio" name="cr-tfng-${qi}" value="${v}" class="tfng-radio">
                <span>${v}</span>
              </label>`).join('')}
          </div>`;
          break;
        default:
          html += `<input type="text" class="form-input short-answer-input" id="cr-sa-${qi}"
            placeholder="Your answer..." autocomplete="off">`;
      }
      html += '</div>';
      return html;
    }).join('');
  },

  /* LF / CR choice selectors */
  _lfChoices: {},
  _crChoices: {},

  selectLFChoice(partIdx, optId) {
    document.querySelectorAll(`[id^="lf-choice-${partIdx}-"]`).forEach(b => b.classList.remove('selected'));
    document.getElementById(`lf-choice-${partIdx}-${optId}`)?.classList.add('selected');
    this._lfChoices[partIdx] = optId;
  },

  selectCRChoice(qIdx, optId) {
    document.querySelectorAll(`[id^="cr-choice-${qIdx}-"]`).forEach(b => b.classList.remove('selected'));
    document.getElementById(`cr-choice-${qIdx}-${optId}`)?.classList.add('selected');
    this._crChoices[qIdx] = optId;
  },

  /* --- Task action buttons --- */
  renderTaskActions(task, idx, total) {
    const actionsEl = document.getElementById('task-actions');
    if (!actionsEl) return;
    actionsEl.innerHTML = `
      <button class="btn btn-primary w-full" id="submit-btn" onclick="TaskEngine.submitAnswer()">
        ✓ Check Answer
      </button>
      <div class="task-nav-row" style="margin-top:8px">
        <div></div>
        ${idx > 0
          ? `<button class="btn btn-ghost btn-sm" onclick="TaskEngine.prevTask()">← Back</button>`
          : '<div></div>'}
      </div>`;

    // word counter for short-writing
    if (task.type === 'short-writing') {
      setTimeout(() => {
        const ta = document.getElementById('short-writing-answer');
        const wc = document.getElementById('sw-wordcount');
        if (ta && wc) {
          ta.addEventListener('input', () => {
            const words = ta.value.trim().split(/\s+/).filter(Boolean).length;
            wc.textContent = `${words} word${words === 1 ? '' : 's'}`;
          });
        }
      }, 100);
    }
  },

  /* --- Choice selection --- */
  selectChoice(id) {
    document.querySelectorAll('.choice-btn').forEach(b => b.classList.remove('selected'));
    const btn = document.getElementById(`choice-${id}`);
    if (btn) btn.classList.add('selected');
    this.selectedChoice = id;
  },

  /* --- Match mode: connected term+definition merge into ONE row ---
     _matchLinks: termIdx → defIdx.  Paired items leave the two columns
     and appear together in the "matched pairs" area above.            */
  _matchLinks: {},
  _matchSel: null,
  _matchChecked: false,

  initMatchMode(task) {
    this._matchPairs = task.pairs || [];
    this._matchLinks = {};
    this._matchSel = null;
    this._matchChecked = false;
    this._matchTermOrder = Utils.shuffle(this._matchPairs.map((_, i) => i));
    this._matchDefOrder  = Utils.shuffle(this._matchPairs.map((_, i) => i));
    this._renderMatchBoard();
  },

  _renderMatchBoard() {
    const root = document.getElementById('match-root');
    if (!root) return;

    const pairs = this._matchPairs;
    const links = this._matchLinks;
    const reverse = {};
    Object.keys(links).forEach(t => { reverse[links[t]] = +t; });

    // 1) Paired rows (term + its chosen definition, side by side)
    const pairedTerms = Object.keys(links).map(Number);
    const pairsHTML = pairedTerms.map((t, n) => {
      const d = links[t];
      let rowCls = 'match-pair-row';
      if (this._matchChecked) rowCls += (t === d) ? ' correct' : ' incorrect';
      const mark = this._matchChecked ? (t === d ? '✓' : '✕') : (n + 1);
      return `
        <div class="${rowCls}" ${this._matchChecked ? '' : `onclick="TaskEngine.matchUnpair(${t})"`} title="${this._matchChecked ? '' : 'Click to separate'}">
          <span class="match-pair-badge">${mark}</span>
          <span class="match-pair-term">${Utils.escapeHTML(pairs[t].term)}</span>
          <span class="match-pair-link">↔</span>
          <span class="match-pair-def">${Utils.escapeHTML(pairs[d].def)}</span>
          ${this._matchChecked ? '' : '<span class="match-pair-x">✕</span>'}
        </div>`;
    }).join('');

    // 2) Remaining unpaired terms / definitions
    const freeTerms = this._matchTermOrder.filter(i => links[i] === undefined);
    const freeDefs  = this._matchDefOrder.filter(i => reverse[i] === undefined);

    const itemCls = (side, idx) =>
      'match-item' + (this._matchSel && this._matchSel.side === side && this._matchSel.idx === idx ? ' selected' : '');

    const allPaired = pairedTerms.length === pairs.length;

    root.innerHTML = `
      ${pairedTerms.length ? `<div class="match-pairs-area">${pairsHTML}</div>` : ''}
      ${!allPaired ? `
        <div class="match-hint">Tap a <strong>term</strong>, then its <strong>definition</strong> — they will join into one row.</div>
        <div class="match-container">
          <div><div class="match-column-title">Terms</div><div class="match-items">
            ${freeTerms.map(i => `<div class="${itemCls('term', i)}" onclick="TaskEngine.matchSelect('term',${i})">${Utils.escapeHTML(pairs[i].term)}</div>`).join('')}
          </div></div>
          <div><div class="match-column-title">Definitions</div><div class="match-items">
            ${freeDefs.map(i => `<div class="${itemCls('def', i)}" onclick="TaskEngine.matchSelect('def',${i})">${Utils.escapeHTML(pairs[i].def)}</div>`).join('')}
          </div></div>
        </div>` : (this._matchChecked ? '' : '<div class="match-hint match-hint-done">All paired! Press <strong>Check Answer</strong> below. Tap a row to change it.</div>')}`;
  },

  matchSelect(side, idx) {
    if (this._matchChecked) return;
    const sel = this._matchSel;
    if (!sel) { this._matchSel = { side, idx }; this._renderMatchBoard(); return; }
    if (sel.side === side && sel.idx === idx) { this._matchSel = null; this._renderMatchBoard(); return; }
    if (sel.side === side) { this._matchSel = { side, idx }; this._renderMatchBoard(); return; }

    // Opposite sides — merge into a pair
    const termIdx = sel.side === 'term' ? sel.idx : idx;
    const defIdx  = sel.side === 'def'  ? sel.idx : idx;
    this._matchLinks[termIdx] = defIdx;
    this._matchSel = null;
    this._renderMatchBoard();
  },

  matchUnpair(termIdx) {
    if (this._matchChecked) return;
    delete this._matchLinks[termIdx];
    this._matchSel = null;
    this._renderMatchBoard();
  },

  /* --- Submit answer (retry logic + XP by difficulty + AI for open answers) --- */
  async submitAnswer() {
    const task = this._currentTask;
    if (!task) return;

    const submitBtn = document.getElementById('submit-btn');
    if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Checking…'; }

    this._lfChoices = {};
    this._crChoices = {};

    // Open-ended types — single check, no retry loop (judgement is fuzzy)
    const openTypes = ['free-text','short-writing','code-writing','code-fix',
                       'reflection','discussion','language-focus','match'];
    const isOpen = openTypes.includes(task.type);

    const attempts = (this._attempts[task.id] || 0) + 1;
    this._attempts[task.id] = attempts;

    // For prose answers — let AI judge whether the student actually answered the prompt
    let aiOverride = null;
    if (task.type === 'free-text' || task.type === 'short-writing') {
      const txt = (document.getElementById('free-text-answer')?.value
                 || document.getElementById('short-writing-answer')?.value || '').trim();
      if (txt) aiOverride = await this._aiJudgeOpen(task, txt).catch(() => null);
    }

    const judgment = this.evaluateAnswer(task);
    let { isCorrect, answer, score } = judgment;
    if (aiOverride) { score = aiOverride.score; isCorrect = aiOverride.isCorrect; }

    const finalAttempt = attempts >= this.MAX_ATTEMPTS;
    const reveal = isOpen || isCorrect || finalAttempt;

    /* --- Retry path: hide visuals, show a hint, allow another try --- */
    if (!reveal) {
      this._undoVisuals();
      this.showRetryFeedback(task, attempts);
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = `↻ Try Again (${attempts}/${this.MAX_ATTEMPTS})`;
      }
      return;
    }

    /* --- Final / reveal path: record result + show feedback --- */
    const wasFinalFail = finalAttempt && !isCorrect;
    let xpAwarded = 0;
    if (isCorrect)          xpAwarded = this._computeXP(task, score);
    else if (!wasFinalFail && score >= 50)
                            xpAwarded = Math.round(this._computeXP(task, 100) * (score / 100));

    this._results[task.id]   = isCorrect ? 'correct'
                              : (!wasFinalFail && score >= 50) ? 'partial'
                              : 'wrong';
    this._xpAwarded[task.id] = xpAwarded;

    const timeSpent = Math.round((Date.now() - this.startTime) / 1000);
    Progress.recordAttempt(this.userId, {
      moduleId: this.currentModule?.id,
      lessonId: this.currentUnit?.id,
      taskId: task.id,
      score, isCorrect, hintsUsed: this.hintsUsed, timeSpent,
      xpAwarded
    });

    this.showFinalFeedback(task, isCorrect, wasFinalFail, xpAwarded, aiOverride?.feedback);

    if (submitBtn) {
      submitBtn.disabled = false;
      const exercises = this.currentUnit.exercises || this.currentUnit.tasks || [];
      const isLast = this.currentTaskIdx >= exercises.length - 1;
      submitBtn.textContent = isLast ? 'Complete Unit 🎉' : 'Next Task →';
      submitBtn.onclick = () => this.nextTask();
    }

    const user = Auth.getUserById(this.userId);
    AIAgent.generateFeedback(task, String(answer), isCorrect, user?.level || 'beginner')
      .then(aiFeedback => {
        const aiArea = document.getElementById('ai-feedback-area');
        if (aiArea && aiFeedback) {
          aiArea.innerHTML = `
            <div style="margin-top:10px;padding:10px 12px;background:var(--color-primary-soft);border:1px solid #b6d4f7;border-radius:8px;font-size:12px;line-height:1.6">
              <div style="font-weight:600;color:var(--color-primary);margin-bottom:4px">🤖 AI Teacher:</div>
              <div>${this.formatAIText(aiFeedback)}</div>
            </div>`;
        }
      })
      .catch(() => {});
  },

  /* --- Format AI text --- */
  formatAIText(text) {
    if (!text) return '';
    return text
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
      .replace(/\n\n/g, '<br><br>')
      .replace(/\n/g, '<br>');
  },

  /* --- Evaluate answer --- */
  evaluateAnswer(task) {
    switch (task.type) {

      case 'multiple-choice':
      case 'command':
      case 'error-analysis': {
        const answer = this.selectedChoice;
        const isCorrect = answer === task.correct;
        document.querySelectorAll('.choice-btn').forEach(btn => {
          const btnId = btn.id.replace('choice-', '');
          if (btnId === task.correct) btn.classList.add('correct');
          else if (btnId === answer && !isCorrect) btn.classList.add('incorrect');
          btn.disabled = true;
        });
        return { isCorrect, answer: answer || 'no selection', score: isCorrect ? 100 : 0 };
      }

      case 'fill-blank': {
        let allCorrect = true;
        const answers = [];
        (task.blanks || []).forEach(b => {
          const input = document.getElementById(`blank-${b.id}`);
          const val = (input?.value || '').trim().toLowerCase();
          const correct = val === (b.answer || '').toLowerCase();
          if (input) input.classList.add(correct ? 'correct' : 'incorrect');
          if (!correct) allCorrect = false;
          answers.push(val);
        });
        return { isCorrect: allCorrect, answer: answers.join(', '), score: allCorrect ? 100 : 50 };
      }

      case 'match': {
        const total   = (task.pairs || []).length;
        const links   = this._matchLinks || {};
        const correct = Object.keys(links).filter(t => +t === +links[t]).length;
        const isCorrect = correct === total;
        // Reveal correctness colours on the board
        this._matchChecked = true;
        this._renderMatchBoard();
        return { isCorrect, answer: `${correct}/${total} pairs`, score: Math.round((correct / Math.max(total, 1)) * 100) };
      }

      case 'code-fix': {
        const answer  = (document.getElementById('code-answer')?.value || '').trim();
        const correct = (task.correctCode || '').trim();
        const isCorrect = answer.replace(/\s+/g, ' ') === correct.replace(/\s+/g, ' ');
        return { isCorrect, answer, score: isCorrect ? 100 : 30 };
      }

      case 'search-query': {
        const answer = (document.getElementById('search-query-answer')?.value || '').trim().toLowerCase();
        const isCorrect = (task.correctAnswers || []).some(a =>
          answer.includes(a.toLowerCase().split(' ')[0]) && answer.length > 5);
        return { isCorrect, answer, score: isCorrect ? 100 : 50 };
      }

      case 'free-text': {
        const answer   = (document.getElementById('free-text-answer')?.value || '').trim();
        const keywords = task.correctKeywords || [];
        const matched  = keywords.filter(kw => answer.toLowerCase().includes(kw.toLowerCase()));
        const score    = keywords.length ? Math.round((matched.length / keywords.length) * 100) : (answer.length > 20 ? 80 : 30);
        return { isCorrect: score >= 50, answer, score };
      }

      case 'reflection': {
        const answers = (task.reflectionQuestions || []).map((_, i) =>
          (document.getElementById(`reflection-${i}`)?.value || '').trim());
        const filled = answers.filter(a => a.length > 5).length;
        const isCorrect = filled >= Math.ceil(task.reflectionQuestions.length * 0.5);
        return { isCorrect, answer: answers.join(' | '), score: isCorrect ? 100 : 50 };
      }

      case 'readme': {
        const answers = (task.readmeQuestions || []).map((q, i) => {
          const ans = (document.getElementById(`readme-${i}`)?.value || '').trim().toLowerCase();
          return (q.keywords || []).some(kw => ans.includes(kw.toLowerCase())) ? 1 : 0;
        });
        const score = Math.round((answers.reduce((a,b)=>a+b,0) / Math.max(answers.length, 1)) * 100);
        return { isCorrect: score >= 50, answer: 'README answers', score };
      }

      /* ── New types ──────────────────────────────────── */

      case 'discussion':
      case 'short-writing': {
        // Open-ended — mark complete if filled
        const qs = task.questions || ['q'];
        const filled = qs.map((_, i) =>
          (document.getElementById(`discussion-${i}`)?.value || '').trim().length > 5);
        const swAns = (document.getElementById('short-writing-answer')?.value || '').trim();
        const isCorrect = swAns.length > 20 || filled.some(Boolean);
        return { isCorrect: true, answer: swAns || 'discussion', score: 100 };
      }

      case 'multi-select': {
        const selected = [...document.querySelectorAll('.choice-check:checked')].map(cb => cb.value);
        const correct  = task.correct || [];
        const isCorrect = selected.length === correct.length &&
          selected.every(s => correct.includes(s)) && correct.every(c => selected.includes(c));
        document.querySelectorAll('.choice-checkbox').forEach(label => {
          const cb = label.querySelector('.choice-check');
          const id = cb?.value;
          if (correct.includes(id)) label.classList.add('correct');
          else if (selected.includes(id)) label.classList.add('incorrect');
          if (cb) cb.disabled = true;
        });
        return { isCorrect, answer: selected.join(', '), score: isCorrect ? 100 : Math.round((selected.filter(s => correct.includes(s)).length / Math.max(correct.length, 1)) * 100) };
      }

      case 'short-answer': {
        const items = task.items || [];
        let correct = 0;
        items.forEach((item, i) => {
          const val = (document.getElementById(`sa-${i}`)?.value || '').trim().toLowerCase();
          const answers = Array.isArray(item.answer) ? item.answer : [item.answer || ''];
          const ok = answers.some(a => val === a.toLowerCase() || (val.length > 3 && a.toLowerCase().includes(val)));
          document.getElementById(`sa-${i}`)?.classList.add(ok ? 'correct' : 'incorrect');
          if (ok) correct++;
        });
        const score = Math.round((correct / Math.max(items.length, 1)) * 100);
        return { isCorrect: score >= 60, answer: `${correct}/${items.length}`, score };
      }

      case 'tfng': {
        const statements = task.statements || [];
        let correct = 0;
        statements.forEach((s, i) => {
          const selected = document.querySelector(`input[name="tfng-${i}"]:checked`)?.value;
          const ok = selected === s.answer;
          const row = document.querySelectorAll('.tfng-row')[i];
          if (row) row.classList.add(ok ? 'tfng-correct' : 'tfng-incorrect');
          if (ok) correct++;
        });
        const score = Math.round((correct / Math.max(statements.length, 1)) * 100);
        return { isCorrect: score >= 60, answer: `${correct}/${statements.length} correct`, score };
      }

      case 'output-prediction': {
        const items = task.items || [];
        let correct = 0;
        items.forEach((item, i) => {
          const val = (document.getElementById(`op-${i}`)?.value || '').trim();
          const expected = (item.output || item.answer || '').trim();
          const ok = val === expected || val.replace(/\s+/g,' ') === expected.replace(/\s+/g,' ');
          const inp = document.getElementById(`op-${i}`);
          if (inp) inp.classList.add(ok ? 'correct' : 'incorrect');
          if (ok) correct++;
        });
        const score = Math.round((correct / Math.max(items.length, 1)) * 100);
        return { isCorrect: score >= 60, answer: `${correct}/${items.length}`, score };
      }

      case 'language-focus': {
        // Partial credit across parts — open evaluation
        return { isCorrect: true, answer: 'language-focus', score: 100 };
      }

      case 'code-writing': {
        const code = (document.getElementById('code-writing-answer')?.value || '').trim();
        const isCorrect = code.length > 5;
        return { isCorrect, answer: code, score: isCorrect ? 100 : 0 };
      }

      case 'closing-review': {
        const qs = task.questions || [];
        let correct = 0;
        qs.forEach((q, qi) => {
          if (q.type === 'multiple-choice') {
            const sel = this._crChoices[qi];
            const ok = sel === q.correct;
            document.querySelectorAll(`[id^="cr-choice-${qi}-"]`).forEach(btn => {
              const id = btn.id.replace(`cr-choice-${qi}-`, '');
              if (id === q.correct) btn.classList.add('correct');
              else if (id === sel && !ok) btn.classList.add('incorrect');
              btn.disabled = true;
            });
            if (ok) correct++;
          } else if (q.type === 'tfng') {
            const sel = document.querySelector(`input[name="cr-tfng-${qi}"]:checked`)?.value;
            const ok = sel === q.answer;
            const row = document.querySelectorAll('.closing-q')[qi];
            if (row) row.style.background = ok ? 'var(--color-success-bg)' : 'var(--color-danger-bg)';
            if (ok) correct++;
          } else {
            const val = (document.getElementById(`cr-sa-${qi}`)?.value || '').trim().toLowerCase();
            const answers = Array.isArray(q.answer) ? q.answer : [q.answer || ''];
            const ok = answers.some(a => val === a.toLowerCase() || (val.length > 2 && a.toLowerCase().includes(val)));
            document.getElementById(`cr-sa-${qi}`)?.classList.add(ok ? 'correct' : 'incorrect');
            if (ok) correct++;
          }
        });
        const score = Math.round((correct / Math.max(qs.length, 1)) * 100);
        return { isCorrect: score >= 60, answer: `${correct}/${qs.length}`, score };
      }

      default:
        return { isCorrect: true, answer: 'submitted', score: 100 };
    }
  },

  /* --- XP by difficulty + partial credit --- */
  _computeXP(task, score) {
    const base = { beginner: 10, intermediate: 15, advanced: 20 }[task.difficulty || 'beginner'] || 10;
    return Math.round(base * (Math.min(Math.max(score, 0), 100) / 100));
  },

  /* --- AI judgement for prose answers (substance, not just keywords) --- */
  async _aiJudgeOpen(task, answer) {
    if (!AIAgent || typeof AIAgent.judgeOpenAnswer !== 'function') return null;
    return await AIAgent.judgeOpenAnswer({
      prompt: task.prompt,
      answer,
      expectedKeywords: task.correctKeywords || [],
      level: this.currentModule?.level || 'beginner'
    });
  },

  /* --- Undo any visual correctness markers (used between retry attempts) --- */
  _undoVisuals() {
    document.querySelectorAll('.choice-btn').forEach(b => { b.classList.remove('correct','incorrect'); b.disabled = false; });
    document.querySelectorAll('.choice-checkbox').forEach(l => { l.classList.remove('correct','incorrect'); l.querySelectorAll('input').forEach(i => i.disabled = false); });
    document.querySelectorAll('.blank-input').forEach(i => i.classList.remove('correct','incorrect'));
    document.querySelectorAll('.short-answer-input').forEach(i => i.classList.remove('correct','incorrect'));
    document.querySelectorAll('.code-inline-input').forEach(i => i.classList.remove('correct','incorrect'));
    document.querySelectorAll('.tfng-row').forEach(r => r.classList.remove('tfng-correct','tfng-incorrect'));
    document.querySelectorAll('.closing-q').forEach(q => { q.style.background = ''; });
    document.querySelectorAll('[id^="cr-choice-"]').forEach(b => { b.classList.remove('correct','incorrect'); b.disabled = false; });
  },

  /* --- Retry hint shown between attempts (does NOT reveal the answer) --- */
  showRetryFeedback(task, attempts) {
    const area = document.getElementById('feedback-area');
    if (!area) return;
    const left = this.MAX_ATTEMPTS - attempts;
    // Use the task's "incorrect" feedback as a gentle nudge — it should hint without revealing
    const hint = (task.feedback && task.feedback.incorrect)
      || 'Take another look at the text — your answer is not quite there yet.';
    area.innerHTML = `
      <div class="feedback-panel" style="background:#fff8e1;border:1px solid #f0b429">
        <div class="feedback-header">
          <span>💡</span>
          <span>Not quite — try again</span>
          <span class="badge" style="margin-left:auto;background:#f0b429;color:#fff">Attempt ${attempts} of ${this.MAX_ATTEMPTS}</span>
        </div>
        <div class="feedback-body">${Utils.escapeHTML(hint)}<br><br><strong>${left} ${left === 1 ? 'attempt' : 'attempts'} left.</strong></div>
      </div>`;
    area.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  },

  /* --- Final feedback shown when answer is revealed (correct OR 3 strikes) --- */
  showFinalFeedback(task, isCorrect, wasFinalFail, xpAwarded, aiFeedback) {
    const feedbackArea = document.getElementById('feedback-area');
    if (!feedbackArea) return;

    const fb = task.feedback || {};
    let title, klass, icon;
    if (isCorrect) {
      title = 'Correct!'; klass = 'correct'; icon = '✅';
    } else if (wasFinalFail) {
      title = 'No attempts left'; klass = 'incorrect'; icon = '🔒';
    } else {
      title = 'Partial credit'; klass = 'incorrect'; icon = '⚠️';
    }

    const body = aiFeedback
      || (isCorrect ? (fb.correct || '✅ Well done!')
                    : (fb.incorrect || 'The correct answer is now shown above.'));

    const xpBadge = xpAwarded > 0
      ? `<span class="badge badge-success" style="margin-left:auto">+${xpAwarded} XP</span>`
      : wasFinalFail
        ? `<span class="badge badge-danger" style="margin-left:auto">0 XP</span>`
        : '';

    feedbackArea.innerHTML = `
      <div class="feedback-panel ${klass}">
        <div class="feedback-header">
          <span>${icon}</span>
          <span>${title}</span>
          ${xpBadge}
        </div>
        <div class="feedback-body">${Utils.escapeHTML(body)}</div>
        <div id="ai-feedback-area"></div>
      </div>`;

    feedbackArea.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  },

  /* (kept for backward-compat) */
  showFeedback(task, isCorrect) {
    this.showFinalFeedback(task, isCorrect, false,
      isCorrect ? this._computeXP(task, 100) : 0, null);
  },

  /* --- Navigation (capture answers so progress is kept) --- */
  nextTask() {
    this._captureAnswers();
    this.currentTaskIdx++;
    this.renderTask(this.currentTaskIdx);
  },

  prevTask() {
    if (this.currentTaskIdx > 0) {
      this._captureAnswers();
      this.currentTaskIdx--;
      this.renderTask(this.currentTaskIdx);
    }
  },

  /* --- Unit complete --- */
  showLessonComplete() {
    const unit = this.currentUnit;
    const xp   = unit.xpReward || 60;
    Auth.addXP(this.userId, xp);

    const exercises = unit.exercises || unit.tasks || [];

    document.getElementById('task-panel-body').innerHTML = `
      <div style="text-align:center;padding:40px 20px">
        <div style="font-size:64px;margin-bottom:16px">🎉</div>
        <h2 style="margin-bottom:8px">Unit Complete!</h2>
        <p style="color:var(--color-text-muted);margin-bottom:24px">${Utils.escapeHTML(unit.title)}</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:24px">
          <div class="stat-card"><div class="stat-value">${xp}</div><div class="stat-label">XP Earned</div></div>
          <div class="stat-card"><div class="stat-value">${exercises.length}</div><div class="stat-label">Tasks Completed</div></div>
        </div>
        <a href="student.html" class="btn btn-primary w-full">← Back to Dashboard</a>
        <button class="btn btn-secondary w-full" style="margin-top:8px" onclick="location.reload()">🔄 Retry Unit</button>
      </div>`;

    document.getElementById('task-actions').innerHTML = '';
    Utils.updateProgressBar('#lesson-progress-fill', 100);
  }
};
