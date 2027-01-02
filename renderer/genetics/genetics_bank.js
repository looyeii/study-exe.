(() => {
  'use strict';
  const questions = JSON.parse(document.getElementById('question-data').textContent);
  const byId = new Map(questions.map(q => [q.id, q]));
  const map = document.getElementById('bank-map');
  const study = document.getElementById('bank-study');
  const links = [...map.querySelectorAll('.branches a.map-node')];
  const params = new URLSearchParams(location.search);
  const wrongOnly = params.get('mode') === 'wrong';
  const favOnly = params.get('fav') === '1' && !wrongOnly;
  const playAll = params.get('play') === '1';
  const shuffleMode = params.get('shuffle') === '1';
  const reciteMode = params.get('recite') === '1';
  const initialTopicParam = params.get('topic') || '';
  const key = 'genetics-site-bank-v1';
  const favKey = 'genetics-favorites-v1';
  const scopeKey = 'genetics-bank-scope-v3';
  const metaKey = 'course-bank-progress-meta-v1';
  const DEFAULT_TYPES = new Set(['选择', '判断', '读图']);

  function sourceGroup(raw) {
    const s = String(raw || '');
    if (s.includes('部分原题')) return '部分原题';
    if (s.includes('2025秋情报')) return '2025秋情报';
    if (s.includes('读图') || s.includes('病例图片') || s.includes('遗传.pdf')) return '读图与病例原图';
    if (s.includes('名解') || s.includes('简答汇总')) return '历年名解与简答';
    return '考点整理与回忆汇总';
  }

  for (const q of questions) {
    q.sourceGroup = sourceGroup(q.source);
  }

  const allSources = [...new Set(questions.map(q => q.sourceGroup))];
  const allTypes = [...new Set(questions.map(q => q.type))];
  const defaultTypesList = allTypes.filter(t => DEFAULT_TYPES.has(t));
  const drafts = new Map();
  const revealed = new Set();
  const clearedWrongInSession = new Set();
  const shuffleIcon = '<svg class="map-btn-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>';
  let results = {};
  let favs = {};
  let group = [];
  let queue = [];
  let index = 0;
  let chapter = '';
  let pendingTopicFilter = initialTopicParam;

  document.body.dataset.screen = 'bank';
  document.body.dataset.bankSlug = 'genetics';
  document.body.dataset.bankKey = key;

  function el(tag, value = '', css = '') {
    const node = document.createElement(tag);
    node.textContent = value;
    if (css) node.className = css;
    return node;
  }

  function button(label, handler, css = '') {
    const node = el('button', label, css);
    node.type = 'button';
    node.onclick = handler;
    return node;
  }

  function link(label, href, css = '') {
    const node = el('a', label, css);
    node.href = href;
    return node;
  }

  function bankLink({ wrong = false, fav = false, play = false, shuffle = false, recite = false, hash = '' } = {}) {
    const q = new URLSearchParams();
    if (wrong) q.set('mode', 'wrong');
    if (fav && !wrong) q.set('fav', '1');
    if (play) q.set('play', '1');
    if (shuffle) q.set('shuffle', '1');
    if (recite) q.set('recite', '1');
    return 'bank.html' + (q.size ? '?' + q : '') + hash;
  }

  function shuffleInPlace(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function readScope() {
    try {
      const saved = JSON.parse(localStorage.getItem(scopeKey) || 'null');
      if (saved && typeof saved === 'object') {
        const sources = Array.isArray(saved.sources)
          ? new Set(saved.sources.filter(s => allSources.includes(s)))
          : new Set(allSources);
        const types = Array.isArray(saved.types)
          ? new Set(saved.types.filter(t => allTypes.includes(t)))
          : new Set(defaultTypesList.length ? defaultTypesList : allTypes);
        return { sources, types };
      }
    } catch {}
    return {
      sources: new Set(allSources),
      types: new Set(defaultTypesList.length ? defaultTypesList : allTypes)
    };
  }

  const scopeState = readScope();

  function saveScope() {
    try {
      localStorage.setItem(scopeKey, JSON.stringify({
        sources: [...scopeState.sources],
        types: [...scopeState.types]
      }));
    } catch {}
  }

  function passesScope(q) {
    return scopeState.sources.has(q.sourceGroup) && scopeState.types.has(q.type);
  }

  function readResults() {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || '{}');
      results = parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      results = {};
    }
  }

  function writeResults() {
    try {
      localStorage.setItem(key, JSON.stringify(results));
    } catch {}
  }

  function readFavs() {
    try {
      const parsed = JSON.parse(localStorage.getItem(favKey) || '{}');
      favs = parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      favs = {};
    }
  }

  function toggleFav(id) {
    if (!id) return false;
    readFavs();
    if (favs[id]) delete favs[id];
    else favs[id] = 1;
    window.CoursePractice?.favorite?.(favKey, id, Boolean(favs[id]));
    try { localStorage.setItem(favKey, JSON.stringify(favs)); } catch {}
    return Boolean(favs[id]);
  }

  function syncProgressMeta() {
    try {
      const scoped = questions.filter(passesScope);
      const doneScoped = scoped.filter(q => Boolean(results[q.id])).length;
      const all = JSON.parse(localStorage.getItem(metaKey) || '{}') || {};
      all.genetics = {
        key,
        done: doneScoped,
        total: scoped.length,
        scoped: true,
        updatedAt: Date.now()
      };
      localStorage.setItem(metaKey, JSON.stringify(all));
    } catch {}
  }

  // Two-filter scope bar above the mind map (matches MedPsych / Physiology: 题目来源 + 题型)
  const scopeSection = el('section', '', 'map-scope');
  scopeSection.setAttribute('aria-label', '题源与题型');

  function createScopeFilter(labelText, allItems, setObj, counterFn, defaultSubset = null) {
    const details = el('details', '', 'filter-choice');
    details.dataset.label = labelText;
    const summary = el('summary');
    const selection = el('span', '', 'filter-selection');
    summary.append(el('span', labelText), selection);

    const panel = el('div', '', 'filter-panel');
    const tools = el('div', '', 'filter-tools');
    const optionsBox = el('div', '', 'filter-options');

    function updateSummary() {
      const selected = allItems.filter(item => setObj.has(item));
      if (!selected.length) selection.textContent = '未选择';
      else if (selected.length === allItems.length) selection.textContent = '全部';
      else if (selected.length <= 3) selection.textContent = selected.join('、');
      else selection.textContent = `已选 ${selected.length} 项`;
    }

    const inputs = [];
    for (const item of allItems) {
      const row = el('label', '', 'filter-option');
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.value = item;
      cb.checked = setObj.has(item);
      cb.onchange = () => {
        if (cb.checked) setObj.add(item);
        else setObj.delete(item);
        saveScope();
        updateSummary();
        updateMap();
      };
      const nameSpan = el('span', item, 'filter-name');
      const countSpan = el('span', String(counterFn(item)), 'filter-count');
      row.append(cb, nameSpan, countSpan);
      optionsBox.append(row);
      inputs.push(cb);
    }

    const setValues = subset => {
      setObj.clear();
      for (const item of subset) setObj.add(item);
      for (const cb of inputs) cb.checked = setObj.has(cb.value);
      saveScope();
      updateSummary();
      updateMap();
    };

    if (defaultSubset) {
      tools.append(button('默认', () => setValues(defaultSubset)));
    }
    tools.append(
      button('全选', () => setValues(allItems)),
      button('清空', () => setValues([]))
    );
    panel.append(tools, optionsBox);
    details.append(summary, panel);
    updateSummary();
    return details;
  }

  const sourceFilter = createScopeFilter('题目来源', allSources, scopeState.sources, s => questions.filter(q => q.sourceGroup === s).length);
  const typeFilter = createScopeFilter('题型', allTypes, scopeState.types, t => questions.filter(q => q.type === t).length, defaultTypesList);
  scopeSection.append(sourceFilter, typeFilter);
  map.before(scopeSection);

  // Mind map actions container
  const mapRoot = map.querySelector('.map-root');
  const mapActionsHost = el('div', '', 'map-actions-host');
  mapRoot.after(mapActionsHost);

  // Reset confirmation dialog
  const resetDialog = document.createElement('dialog');
  resetDialog.className = 'reset-practice';
  resetDialog.setAttribute('aria-labelledby', 'reset-question');
  resetDialog.innerHTML =
    '<form method="dialog">' +
    '<p id="reset-question">确认要一键重做吗？所有题目将重置为未完成状态。</p>' +
    '<div class="reset-actions">' +
    '<button value="cancel" autofocus>取消</button>' +
    '<button type="button" data-confirm-reset>确认</button>' +
    '</div></form>';
  document.body.append(resetDialog);
  resetDialog.querySelector('[data-confirm-reset]').onclick = () => {
    try {
      localStorage.removeItem(key);
      results = {};
      drafts.clear();
      revealed.clear();
      clearedWrongInSession.clear();
      syncProgressMeta();
      window.dispatchEvent(new CustomEvent('course-practice-updated', { detail: key }));
    } catch {}
    resetDialog.close();
    updateMap();
    map.querySelector('#reset-practice')?.focus({ preventScroll: true });
  };
  map.addEventListener('click', event => {
    if (event.target.closest('#reset-practice, [data-reset-practice]')) {
      resetDialog.showModal();
    }
  });

  function updateMap() {
    readFavs();
    const scoped = questions.filter(passesScope);
    const mistakes = scoped.filter(q => results[q.id]?.correct === false);
    const favList = scoped.filter(q => Boolean(favs[q.id]));
    const pool = wrongOnly ? mistakes : favOnly ? favList : scoped;
    const doneScoped = scoped.filter(q => Boolean(results[q.id])).length;

    syncProgressMeta();

    const heading = wrongOnly ? '错题集' : favOnly ? '收藏集' : '医学遗传学题库';
    map.querySelector('.map-root h1').textContent = heading;
    document.title = wrongOnly ? '医学遗传学错题集' : favOnly ? '医学遗传学收藏集' : '医学遗传学 · 题库';

    const countEl = map.querySelector('#bank-count');
    if (countEl) {
      countEl.textContent = pool.length ? `${pool.length} 道题` : '';
    }

    map.dataset.overallDone = String(doneScoped);
    map.dataset.overallTotal = String(scoped.length);
    if (wrongOnly || favOnly) {
      map.dataset.progressDisabled = 'true';
    } else {
      delete map.dataset.progressDisabled;
      mapRoot.dataset.progressDone = String(doneScoped);
      mapRoot.dataset.progressTotal = String(scoped.length);
    }

    const primaryLabel = wrongOnly ? '重做全部错题' : favOnly ? '刷收藏题' : '直接刷题';
    const hasStart = pool.length > 0;
    const startGroup = hasStart
      ? `<div class="map-primary-group">` +
        `<a class="map-primary" href="${bankLink({ wrong: wrongOnly, fav: favOnly, play: true })}">${primaryLabel}</a>` +
        `<a class="map-shuffle" href="${bankLink({ wrong: wrongOnly, fav: favOnly, play: true, shuffle: true })}" title="打乱题目顺序刷题">${shuffleIcon}<span>乱序刷题</span></a>` +
        `</div>` +
        `<a href="${bankLink({ wrong: wrongOnly, fav: favOnly, play: true, recite: true })}">背题模式</a>`
      : '';

    const secondaryActions = (wrongOnly || favOnly)
      ? `<a class="bank-mode" href="bank.html">返回题库</a>`
      : `<a class="bank-mode" href="${bankLink({ wrong: true })}">错题集 <span>${mistakes.length}</span></a>` +
        `<a class="fav-entry" href="${bankLink({ fav: true })}">收藏 <span>${favList.length}</span></a>` +
        `<button type="button" id="reset-practice" data-reset-practice>一键重做</button>`;

    const emptyMsg = wrongOnly ? '暂无错题' : favOnly ? '暂无收藏题目' : '暂无匹配题目';

    mapActionsHost.innerHTML =
      `<nav class="map-actions" aria-label="刷题入口">${startGroup}${secondaryActions}</nav>` +
      (!hasStart ? `<p class="map-empty">${emptyMsg}</p>` : '');

    for (const node of links) {
      const cid = node.dataset.chapterId || node.hash.slice(1);
      const items = scoped.filter(q => q.chapter === cid);
      const wrongCount = items.filter(q => results[q.id]?.correct === false).length;
      const favCount = items.filter(q => Boolean(favs[q.id])).length;
      const completed = items.filter(q => Boolean(results[q.id])).length;
      const visibleCount = wrongOnly ? wrongCount : favOnly ? favCount : items.length;
      node.parentElement.hidden = visibleCount === 0;
      const metaEl = node.querySelector('.node-body small') || node.querySelector('small');
      if (metaEl) metaEl.textContent = `${visibleCount} 道题`;
      if (!wrongOnly && !favOnly) {
        node.dataset.progressDone = String(completed);
        node.dataset.progressTotal = String(items.length);
      } else {
        delete node.dataset.progressDone;
        delete node.dataset.progressTotal;
      }
      node.href = wrongOnly
        ? bankLink({ wrong: true, hash: '#' + cid })
        : favOnly
          ? bankLink({ fav: true, hash: '#' + cid })
          : '#' + cid;
    }
  }

  /* ---- Practice view structure (aligned with Medical Psychology) ---- */
  const practiceScope = el('div', '', 'practice-scope');
  const backLink = link('‹ 题库导图', 'bank.html');
  const scopeTitle = el('span', '', 'context');
  const deskFavBtn = el('button', '☆ 收藏', 'course-favorite');
  deskFavBtn.type = 'button';
  deskFavBtn.setAttribute('aria-pressed', 'false');
  practiceScope.append(backLink, scopeTitle, deskFavBtn);

  // Mobile app-bar favorite toggle
  const mobileFavBtn = el('button', '☆ 收藏', 'fav-toggle');
  mobileFavBtn.type = 'button';
  mobileFavBtn.id = 'fav-toggle';
  mobileFavBtn.hidden = true;
  mobileFavBtn.setAttribute('aria-pressed', 'false');
  const appBarInner = document.querySelector('.app-bar-inner');
  if (appBarInner) appBarInner.append(mobileFavBtn);

  function syncFavUI(id) {
    readFavs();
    const active = Boolean(id && favs[id]);
    for (const btn of [deskFavBtn, mobileFavBtn]) {
      btn.hidden = !id || study.hidden;
      btn.dataset.qid = id || '';
      btn.classList.toggle('is-fav', active);
      btn.setAttribute('aria-pressed', String(active));
      btn.setAttribute('aria-label', active ? '取消收藏本题' : '收藏本题');
      btn.textContent = active ? '★ 已收藏' : '☆ 收藏';
    }
  }

  for (const btn of [deskFavBtn, mobileFavBtn]) {
    btn.onclick = () => {
      const qid = btn.dataset.qid;
      if (!qid) return;
      toggleFav(qid);
      syncFavUI(qid);
    };
  }

  // Compact MedPsych-style search & filter interface (collapsed on APK, open on EXE)
  const filterDetails = el('details', '', 'practice-filters');
  if (document.body.classList.contains('desk-shell')) filterDetails.open = true;
  filterDetails.append(el('summary', '搜索与筛选'));
  const filters = el('div', '', 'study-filters controls');

  const search = document.createElement('input');
  search.type = 'search';
  search.id = 'bank-search';
  search.placeholder = '搜索题干、答案或知识点';
  search.setAttribute('aria-label', '搜索题目');

  const topicLabel = el('label', '');
  topicLabel.append(el('span', '知识点'));
  const topic = el('select');
  topic.setAttribute('aria-label', '知识点');
  topicLabel.append(topic);

  const typeLabel = el('label', '');
  typeLabel.append(el('span', '题型'));
  const type = el('select');
  type.setAttribute('aria-label', '题型');
  typeLabel.append(type);

  const stateLabel = el('label', '');
  stateLabel.append(el('span', '进度'));
  const stateSelect = el('select');
  stateSelect.setAttribute('aria-label', '答题进度');
  stateSelect.add(new Option('全部', ''));
  stateSelect.add(new Option('未完成', 'open'));
  stateSelect.add(new Option('已完成', 'done'));
  stateLabel.append(stateSelect);

  const clearBtn = button('重置筛选', () => {
    search.value = '';
    topic.value = '';
    type.value = '';
    stateSelect.value = '';
    filter();
  }, 'clear-filters-btn');
  clearBtn.id = 'clear';

  filters.append(search, topicLabel, typeLabel, stateLabel, clearBtn);
  filterDetails.append(filters);

  const card = el('article', '', 'bank-card q');
  const actions = el('div', '', 'bank-actions');
  const previous = button('‹ 上一题', () => move(-1));
  previous.id = 'prev';
  const jumpSelect = el('select');
  jumpSelect.setAttribute('aria-label', '跳到指定题目');
  jumpSelect.onchange = () => {
    const nextIdx = Number(jumpSelect.value);
    if (!Number.isFinite(nextIdx) || nextIdx === index) return;
    index = nextIdx;
    if (queue[index]) history.replaceState(null, '', '#' + queue[index].id);
    render();
    window.scrollTo(0, 0);
  };
  const next = button('下一题 ›', () => move(1));
  next.id = 'next';
  const footer = el('footer', '', 'practice-pages');
  footer.append(previous, jumpSelect, next);
  study.append(practiceScope, filterDetails, card, actions, footer);

  function record(q, result) {
    const wasWrong = results[q.id]?.correct === false;
    results[q.id] = result;
    if (result.correct && wasWrong) clearedWrongInSession.add(q.id);
    else if (!result.correct) clearedWrongInSession.delete(q.id);
    writeResults();
    syncProgressMeta();
    window.dispatchEvent(new CustomEvent('course-practice-updated', { detail: key }));
    render();
  }

  // Strict reset: clicking "重做本题" immediately classifies the question as incomplete
  // (removes its record from localStorage; cannot be manually toggled back without re-answering).
  function resetQuestion(q) {
    drafts.delete(q.id);
    revealed.delete(q.id);
    clearedWrongInSession.delete(q.id);
    if (results[q.id]) {
      delete results[q.id];
      writeResults();
      syncProgressMeta();
      window.dispatchEvent(new CustomEvent('course-practice-updated', { detail: key }));
    }
    render();
  }

  function splitHeading(heading) {
    const m = String(heading || '').match(/^(\d+\.\d+)\s*(.*)$/);
    return m ? { code: m[1], title: m[2] } : { code: '', title: String(heading || '') };
  }

  function renderCardFooter(q, hasRecord) {
    const cardFoot = el('footer', '', 'q-card-foot');

    // Bottom-left: knowledge point chip
    const kpSlot = el('div', '', 'q-kp-slot');
    const mode = wrongOnly ? '&mode=wrong' : favOnly ? '&fav=1' : '';
    const { code, title } = splitHeading(q.heading);
    const kpChip = link('', 'checklist.html?from=' + q.id + mode + '#' + q.anchor, 'topic-jump-chip');
    kpChip.title = q.heading;
    if (code) kpChip.append(el('span', code, 'tjc-code'));
    kpChip.append(el('span', title, 'tjc-title'), el('span', '↗', 'tjc-sub'));
    kpSlot.append(kpChip);

    // Bottom-right: retry button when answered (strictly resets to 未完成)
    const rightSlot = el('div', '', 'q-foot-right');
    if (hasRecord && !reciteMode) {
      rightSlot.append(button('重做本题', () => resetQuestion(q), 'retry-btn'));
    }

    cardFoot.append(kpSlot, rightSlot);
    return cardFoot;
  }

  // Image zoom dialog
  const zoomDialog = document.createElement('dialog');
  zoomDialog.className = 'mobile-zoom';
  zoomDialog.innerHTML =
    '<div class="dialog-actions"><button type="button" id="g-zoom-close">关闭</button></div>' +
    '<div class="dialog-image"><img alt=""></div>';
  document.body.append(zoomDialog);
  zoomDialog.querySelector('#g-zoom-close').onclick = () => zoomDialog.close();
  zoomDialog.addEventListener('click', e => { if (e.target === zoomDialog) zoomDialog.close(); });

  function buildExplanationBox(q, answerLabel, badgeText, badgeResult, openDefault) {
    const box = document.createElement('details');
    box.className = 'answer mobile-explanation';
    box.open = Boolean(openDefault);

    const sum = document.createElement('summary');
    const badge = el('span', badgeText || '', 'attempt-badge');
    if (badgeResult) badge.dataset.result = badgeResult;
    if (badgeText) sum.append(badge, document.createTextNode(' · 答案与解析'));
    else sum.textContent = '答案与解析';
    box.append(sum);

    if (answerLabel) {
      box.append(el('h3', '参考答案'), el('p', answerLabel));
    }
    if (q.explanation) {
      box.append(el('h3', answerLabel ? '解析' : '参考答案'));
      for (const line of q.explanation.split(/\n+/)) {
        if (line.trim()) box.append(el('p', line.trim()));
      }
    }
    return box;
  }

  function renderQuestion(q) {
    card.innerHTML = '';
    const result = results[q.id];
    const answered = Boolean(result) && !reciteMode;
    card.classList.toggle('done', Boolean(result));

    // Card header (matches MedPsych .head)
    const head = el('header', '', 'head q-head');
    const h2 = el('h2');
    h2.append(el('span', q.type, 'badge'), document.createTextNode(` 第 ${index + 1} 题`));
    head.append(h2);

    // Optional keep-wrong toggle in header when relevant
    const showKeepWrong = Boolean(
      !reciteMode && (
        wrongOnly ||
        result?.correct === false ||
        clearedWrongInSession.has(q.id)
      )
    );
    if (showKeepWrong) {
      const kept = results[q.id]?.correct === false;
      const keepBtn = button(kept ? '已保留错题' : '保留错题', () => {
        if (results[q.id]?.correct === false) {
          clearedWrongInSession.add(q.id);
          results[q.id] = { ...(results[q.id] || {}), correct: true, keptWrong: false };
        } else {
          clearedWrongInSession.delete(q.id);
          results[q.id] = { ...(results[q.id] || {}), correct: false, keptWrong: true };
        }
        writeResults();
        syncProgressMeta();
        window.dispatchEvent(new CustomEvent('course-practice-updated', { detail: key }));
        render();
      }, 'keep-wrong-btn' + (kept ? ' is-kept' : ''));
      keepBtn.setAttribute('aria-pressed', String(kept));
      head.append(keepBtn);
    }

    card.append(head);

    if (q.images?.length) {
      const figure = el('figure', '', 'bank-figure');
      for (const name of q.images) {
        const img = document.createElement('img');
        img.src = name;
        img.alt = q.caption || q.heading;
        img.style.cursor = 'zoom-in';
        img.onclick = () => {
          zoomDialog.querySelector('img').src = name;
          zoomDialog.showModal();
        };
        figure.append(img);
      }
      if (q.caption) figure.append(el('figcaption', q.caption));
      card.append(figure);
    }

    card.append(el('p', q.prompt, 'stem question-prompt'));

    if (q.options) {
      const chosen = answered ? result.choice : null;
      const list = el('div', '', 'choice-list');
      const letters = q.options.length === 2 && q.options[0] === '正确' ? ['✓', '✕'] : ['A', 'B', 'C', 'D', 'E', 'F'];
      q.options.forEach((option, i) => {
        const item = el('button', '', 'choice');
        item.type = 'button';
        item.append(el('span', letters[i] || String(i + 1), 'choice-letter'), el('span', option, 'choice-text'));
        const markSpan = el('span', '', 'choice-mark');
        item.append(markSpan);
        if (reciteMode) {
          item.disabled = true;
          item.setAttribute('aria-disabled', 'true');
          if (i === q.answer) {
            item.dataset.result = 'correct';
            markSpan.textContent = '正确';
          }
        } else if (answered) {
          item.disabled = true;
          item.setAttribute('aria-disabled', 'true');
          if (i === q.answer) {
            item.dataset.result = 'correct';
            markSpan.textContent = i === chosen ? '选对' : '正确答案';
          } else if (i === chosen) {
            item.dataset.result = 'wrong';
            markSpan.textContent = '所选';
          }
        } else {
          item.onclick = () => record(q, { correct: i === q.answer, choice: i });
        }
        list.append(item);
      });
      card.append(list);

      if (answered || reciteMode) {
        const ansLabel = `${letters[q.answer] || ''} ${q.options[q.answer]}`.trim();
        const badgeText = reciteMode ? '背题模式' : (result.correct ? '正确' : '错误');
        const badgeRes = reciteMode || result.correct ? 'correct' : 'wrong';
        card.append(buildExplanationBox(q, ansLabel, badgeText, badgeRes, true));
      }
      card.append(renderCardFooter(q, answered));
      return;
    }

    // Subjective / image / definition / recall card
    if (reciteMode) {
      card.append(buildExplanationBox(q, '', '背题模式', 'correct', true));
      card.append(renderCardFooter(q, false));
      return;
    }

    if (q.inline && !q.explanation) {
      if (!answered) {
        const row = el('div', '', 'self-mark practice-actions');
        row.append(
          button('已记住', () => record(q, { correct: true }), 'primary-action'),
          button('需重练', () => record(q, { correct: false }))
        );
        card.append(row);
      } else {
        card.append(el('p', result.correct ? '已标记为记住' : '已加入错题集', 'self-result'));
      }
      card.append(renderCardFooter(q, answered));
      return;
    }

    const input = document.createElement('textarea');
    input.rows = 3;
    input.placeholder = '先写下要点，再对照答案';
    input.setAttribute('aria-label', '作答要点');
    input.value = drafts.get(q.id) ?? (answered ? result.draft || '' : '');
    input.disabled = answered;
    input.oninput = () => drafts.set(q.id, input.value);
    card.append(input);

    const open = revealed.has(q.id) || answered;
    if (!open) {
      const row = el('div', '', 'self-mark practice-actions');
      row.append(button('查看答案与解析', () => {
        revealed.add(q.id);
        render();
      }, 'primary-action'));
      card.append(row);
      card.append(renderCardFooter(q, false));
      return;
    }

    const badgeText = answered ? (result.correct ? '正确' : '错误') : '';
    const badgeRes = answered ? (result.correct ? 'correct' : 'wrong') : '';
    card.append(buildExplanationBox(q, '', badgeText, badgeRes, true));

    if (!answered) {
      const row = el('div', '', 'self-mark practice-actions');
      row.append(
        button('答对了', () => record(q, { correct: true, draft: input.value.trim() }), 'primary-action'),
        button('未答出（记入错题）', () => record(q, { correct: false, draft: input.value.trim() }))
      );
      card.append(row);
    }

    card.append(renderCardFooter(q, answered));
  }

  function render() {
    actions.innerHTML = '';
    const q = queue[index];
    previous.disabled = index <= 0;
    next.disabled = index >= queue.length - 1;
    jumpSelect.innerHTML = queue.length
      ? queue.map((_, i) => `<option value="${i}">${i + 1} / ${queue.length}</option>`).join('')
      : '<option>暂无题目</option>';
    jumpSelect.disabled = !queue.length;
    if (queue.length) jumpSelect.value = String(index);

    if (!q) {
      syncFavUI('');
      card.replaceChildren(el('p', '当前筛选范围内没有题目。', 'empty'));
      const emptyDetail = {
        chapter,
        topic: topic.value,
        topics: [...new Map(group.map(item => [item.anchor, item.heading]))],
        currentAnchor: ''
      };
      window.__geneticsBankState = emptyDetail;
      window.dispatchEvent(new CustomEvent('genetics-bank-updated', { detail: emptyDetail }));
      return;
    }

    syncFavUI(q.id);
    renderQuestion(q);

    if (!reciteMode && index === queue.length - 1 && queue.every(item => results[item.id])) {
      const mistakes = queue.filter(item => !results[item.id].correct).length;
      if (mistakes) {
        const target = chapter ? bankLink({ wrong: true, hash: '#' + chapter }) : bankLink({ wrong: true, play: true });
        actions.append(link(`重练本组错题（${mistakes}）`, target));
      }
    }

    const bankDetail = {
      chapter,
      topic: topic.value,
      topics: [...new Map(group.map(item => [item.anchor, item.heading]))],
      currentAnchor: q.anchor
    };
    window.__geneticsBankState = bankDetail;
    window.dispatchEvent(new CustomEvent('genetics-bank-updated', { detail: bankDetail }));
  }

  function move(delta) {
    const nextIndex = index + delta;
    if (nextIndex < 0 || nextIndex >= queue.length) return;
    index = nextIndex;
    history.replaceState(null, '', '#' + queue[index].id);
    render();
    window.scrollTo(0, 0);
  }

  function filter(target) {
    const kw = search.value.trim().toLowerCase();
    const st = stateSelect.value;
    queue = group.filter(q =>
      (!type.value || q.type === type.value) &&
      (!topic.value || q.anchor === topic.value) &&
      (!st || (st === 'open' ? !results[q.id] : Boolean(results[q.id]))) &&
      (!kw || (q.prompt + ' ' + (q.explanation || '') + ' ' + (q.heading || '') + ' ' + (q.options || []).join(' ')).toLowerCase().includes(kw))
    );
    const requested = queue.indexOf(target);
    index = requested >= 0 ? requested : 0;
    if (queue.length && !playAll) history.replaceState(null, '', '#' + queue[index].id);
    render();
  }

  function orderUnansweredFirst(items) {
    const unanswered = [];
    const answered = [];
    for (const q of items) {
      if (results[q.id]) answered.push(q);
      else unanswered.push(q);
    }
    return [...unanswered, ...answered];
  }

  function show() {
    readResults();
    readFavs();
    const value = location.hash.slice(1);
    const requested = byId.get(value);
    chapter = requested?.chapter || value;
    const entry = links.find(a => (a.dataset.chapterId || a.hash.slice(1)) === chapter);
    const inPractice = Boolean(entry || playAll);

    study.hidden = !inPractice;
    map.hidden = inPractice;
    scopeSection.hidden = inPractice;
    document.body.dataset.view = inPractice ? 'practice' : 'map';
    document.body.classList.toggle('bank-open', inPractice);

    if (!inPractice) {
      syncFavUI('');
      updateMap();
      const mapDetail = { chapter: '', topics: [] };
      window.__geneticsBankState = mapDetail;
      window.dispatchEvent(new CustomEvent('genetics-bank-updated', { detail: mapDetail }));
      if (value === 'top') window.scrollTo(0, 0);
      return;
    }

    let basePool = entry
      ? questions.filter(q => q.chapter === chapter && (requested || passesScope(q)))
      : questions.filter(passesScope);

    // If user jumped from checklist via ?topic=xxx and scoped pool has 0 items for that topic,
    // widen to all types in that chapter so the jump never lands on an empty screen.
    if (pendingTopicFilter && !basePool.some(q => q.anchor === pendingTopicFilter)) {
      basePool = questions.filter(q => (!entry || q.chapter === chapter) && q.anchor === pendingTopicFilter);
    }

    group = basePool.filter(q => {
      if (wrongOnly) return results[q.id]?.correct === false;
      if (favOnly) return Boolean(favs[q.id]);
      return true;
    });

    if (shuffleMode && !requested) {
      group = shuffleInPlace(group.slice());
    } else if (!wrongOnly && !reciteMode) {
      group = orderUnansweredFirst(group);
    }

    backLink.textContent = wrongOnly ? '‹ 错题集' : favOnly ? '‹ 收藏集' : '‹ 题库导图';
    backLink.href = wrongOnly ? bankLink({ wrong: true }) : favOnly ? bankLink({ fav: true }) : 'bank.html';
    const chapterName = entry
      ? (entry.querySelector('.node-body strong') || entry.querySelector('span'))?.textContent || ''
      : (wrongOnly ? '全部错题' : favOnly ? '全部收藏' : '全部章节');
    const prefix = (shuffleMode ? '乱序 · ' : '') + (reciteMode ? '背题 · ' : '');
    scopeTitle.textContent = prefix + chapterName;

    topic.replaceChildren(new Option('全部知识点', ''));
    type.replaceChildren(new Option('全部题型', ''));
    search.value = '';
    stateSelect.value = '';
    const sections = new Map(group.map(q => [q.anchor, q.heading]));
    for (const [id, heading] of sections) topic.add(new Option(heading, id));
    for (const name of new Set(group.map(q => q.type))) type.add(new Option(name, name));

    if (pendingTopicFilter && sections.has(pendingTopicFilter)) {
      topic.value = pendingTopicFilter;
      pendingTopicFilter = '';
    }
    filter(requested);
    window.scrollTo(0, 0);
  }

  window.setGeneticsBankTopic = anc => {
    topic.value = anc || '';
    filter();
  };

  topic.onchange = type.onchange = stateSelect.onchange = () => filter();
  search.oninput = () => filter();
  window.turnGeneticsPage = delta => { if (!study.hidden) move(delta); };
  window.addEventListener('hashchange', show);
  window.addEventListener('pageshow', event => {
    readResults();
    readFavs();
    if (!study.hidden) {
      if (event.persisted) show();
    } else {
      updateMap();
    }
  });
  window.addEventListener('storage', e => {
    if (e.key !== key && e.key !== favKey) return;
    readResults();
    readFavs();
    if (!study.hidden) render();
    else updateMap();
  });
  readResults();
  readFavs();
  show();
})();
