(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[ch]));

  const REL_LABEL_RE = /^((?:同根|同源|同构|对照辨析词|对照|反义同根|反义|易混辨析|易混|辨析|超赞医学同源词|同前缀)[：:])/;

  function splitEtymClauses(text) {
    const clauses = [];
    let depth = 0;
    let start = 0;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (ch === '（' || ch === '(') depth++;
      else if (ch === '）' || ch === ')') depth = Math.max(0, depth - 1);
      else if (depth === 0 && (ch === '。' || ch === '；')) {
        const rest = text.slice(i + 1).trimStart();
        if (REL_LABEL_RE.test(rest)) {
          clauses.push(text.slice(start, i + 1).trim());
          start = text.length - rest.length;
        }
      }
    }
    const tail = text.slice(start).trim();
    if (tail) clauses.push(tail);
    return clauses;
  }

  function highlightArrows(text) {
    return esc(text).replace(/→/g, '<span class="english-etym-arrow">→</span>');
  }

  function formatEtym(raw) {
    if (!raw) return '<span class="english-caption">—</span>';
    let text = String(raw).trim();
    let tagHtml = '';
    const tagMatch = text.match(/^【([^】]+)】\s*/);
    if (tagMatch) {
      tagHtml = `<span class="english-etym-tag">${esc(tagMatch[1])}</span>`;
      text = text.slice(tagMatch[0].length);
    }
    const parts = splitEtymClauses(text);
    const mainText = parts.shift() || '';
    const mainHtml = `<div class="english-etym-main">${tagHtml}${highlightArrows(mainText)}</div>`;
    const relHtml = parts.length
      ? `<div class="english-etym-rel">${parts.map(part => {
          const m = part.match(REL_LABEL_RE);
          if (m) {
            return `<span class="english-etym-rel-item"><em class="english-etym-rel-label">${esc(m[1])}</em>${highlightArrows(part.slice(m[1].length))}</span>`;
          }
          return `<span class="english-etym-rel-item">${highlightArrows(part)}</span>`;
        }).join('')}</div>`
      : '';
    return `<div class="english-etym">${mainHtml}${relHtml}</div>`;
  }

  function init(data) {
    const units = data.units || [];
    const vocab = data.vocab || [];
    const synonyms = data.synonyms || [];
    const phrases = data.phrases || [];
    const morph = data.morph || [];

    const unitChoices = [{ id: 'all', title: '全部单元' }, ...units.map(unit => ({ id: String(unit.id), title: `U${unit.id}  ${unit.title}` }))];
    const morphChoices = [{ id: 'all', title: '全部表格' }, ...morph];
    const firstUnit = String(units[0].id);

    const state = {
      words: { selected: firstUnit, filter: 'all', concealed: false, revealed: new Set() },
      synonyms: { selected: firstUnit, concealed: false, revealed: new Set() },
      phrases: { selected: firstUnit, hideMode: 'none', revealed: new Set() },
      morph: { selected: morph[0].id, concealed: false, revealed: new Set() }
    };

    const byUnit = (list, id) => id === 'all' ? list : list.filter(item => String(item.u) === id);
    const selectedMorph = () => morph.find(table => table.id === state.morph.selected);
    const match = (q, fields) => !q || fields.some(value => String(value ?? '').toLowerCase().includes(q));
    const query = field => $(field).value.trim().toLowerCase();
    const markBadge = item => item.mark ? '<span class="english-mark-badge">重点</span>' : '';

    function directoryItem(choice, count) {
      return `<button type="button" class="english-directory-item" data-choice="${esc(choice.id)}" aria-pressed="false"><span class="english-directory-name">${esc(choice.title)}</span><span class="english-directory-count">${esc(count)}</span></button>`;
    }

    $('word-units').innerHTML = unitChoices.map(choice => directoryItem(choice, `${byUnit(vocab, choice.id).length} 词`)).join('');
    $('synonym-units').innerHTML = unitChoices.map(choice => directoryItem(choice, `${byUnit(synonyms, choice.id).length} 组`)).join('');
    $('phrase-units').innerHTML = unitChoices.map(choice => directoryItem(choice, `${byUnit(phrases, choice.id).length} 组`)).join('');
    $('morph-topics').innerHTML = morphChoices.map(choice => directoryItem(choice, choice.id === 'all' ? `${morph.length} 张` : `${choice.rows.length - 1} 条`)).join('');

    $('word-total').textContent = vocab.length;
    $('word-summary').textContent = `${units.length} 个单元 · ${vocab.length} 个词汇`;
    $('synonym-total').textContent = synonyms.length;
    $('synonym-summary').textContent = `${units.length} 个单元 · ${synonyms.length} 组替换`;
    $('phrase-total').textContent = phrases.length;
    $('phrase-summary').textContent = `${units.length} 个单元 · ${phrases.length} 组短语`;
    $('morph-total').textContent = `${morph.length} 张表`;
    $('morph-summary').textContent = `${morph.length} 张表 · ${morph.reduce((sum, table) => sum + table.rows.length - 1, 0)} 条记录`;

    function syncDirectories() {
      for (const [navId, mod] of [['word-units', 'words'], ['synonym-units', 'synonyms'], ['phrase-units', 'phrases']]) {
        for (const button of $(navId).querySelectorAll('button')) {
          const active = button.dataset.choice === state[mod].selected;
          button.setAttribute('aria-pressed', String(active));
          if (active) button.scrollIntoView({ inline: 'nearest', block: 'nearest' });
        }
      }
      const searchingMorph = Boolean(query('morph-search'));
      for (const button of $('morph-topics').querySelectorAll('button')) {
        const active = !searchingMorph && button.dataset.choice === state.morph.selected;
        button.setAttribute('aria-pressed', String(active));
        if (active) button.scrollIntoView({ inline: 'nearest', block: 'nearest' });
      }
    }

    function stepButtons(module, prefix, choices, inactive) {
      const selectedIndex = choices.findIndex(choice => String(choice.id) === state[module].selected);
      $(`${prefix}-prev`).disabled = inactive || selectedIndex <= 0;
      $(`${prefix}-next`).disabled = inactive || selectedIndex < 0 || selectedIndex >= choices.length - 1;
    }

    function groupBySection(list) {
      const order = [];
      const map = new Map();
      for (const item of list) {
        const key = item.sec || '单元词汇';
        if (!map.has(key)) {
          map.set(key, []);
          order.push(key);
        }
        map.get(key).push(item);
      }
      return order.map(title => ({ title, items: map.get(title) }));
    }

    function buildWordFilters(unitSource, selected) {
      const chips = [{ id: 'all', label: '全部', count: unitSource.length }];
      if (selected === 'all') {
        const fillCount = unitSource.filter(i => i.g === 'fill').length;
        const readCount = unitSource.filter(i => i.g === 'reading').length;
        if (fillCount) chips.push({ id: 'g:fill', label: '释义与填空', count: fillCount });
        if (readCount) chips.push({ id: 'g:reading', label: '阅读与辨析', count: readCount });
      } else {
        const sections = groupBySection(unitSource);
        if (sections.length > 1) {
          for (const sec of sections) {
            chips.push({ id: `sec:${sec.title}`, label: sec.title, count: sec.items.length });
          }
        }
      }
      const markedCount = unitSource.filter(i => i.mark).length;
      if (markedCount) chips.push({ id: 'mark', label: '重点词汇', count: markedCount });
      return chips;
    }

    function renderWordFilters(unitSource, selected) {
      const container = $('word-filters');
      if (!container) return;
      const chips = buildWordFilters(unitSource, selected);
      if (!chips.some(c => c.id === state.words.filter)) {
        state.words.filter = 'all';
      }
      container.hidden = chips.length <= 1;
      container.innerHTML = chips
        .map(c => `<button type="button" class="english-filter-chip${c.id === 'mark' ? ' is-mark' : ''}" data-word-filter="${esc(c.id)}" aria-pressed="${state.words.filter === c.id}">${esc(c.label)} <span>${c.count}</span></button>`)
        .join('');
    }

    function filterWordSource(unitSource) {
      const f = state.words.filter;
      if (f === 'all') return unitSource;
      if (f === 'mark') return unitSource.filter(i => i.mark);
      if (f.startsWith('g:')) return unitSource.filter(i => i.g === f.slice(2));
      if (f.startsWith('sec:')) return unitSource.filter(i => i.sec === f.slice(4));
      return unitSource;
    }

    function wordRow(word) {
      const revealed = state.words.revealed.has(word.id);
      const ctxHtml = word.ctx
        ? `<div class="english-ctx">${word.ctxLabel ? `<span class="english-ctx-label">${esc(word.ctxLabel)}</span>` : ''}${esc(word.ctx)}</div>`
        : '';
      const fullMeaning = `<span class="english-cn-text">${esc(word.cn)}</span>${ctxHtml}`;
      const etymHtml = formatEtym(word.etym);

      let meaningCell;
      let etymCell;
      if (!state.words.concealed) {
        meaningCell = fullMeaning;
        etymCell = etymHtml;
      } else if (revealed) {
        meaningCell = `<div class="english-revealed-box">${fullMeaning}<button class="english-answer-button" type="button" data-word-answer="${esc(word.id)}" aria-expanded="true">收起释义</button></div>`;
        etymCell = etymHtml;
      } else {
        meaningCell = `<button class="english-answer-button" type="button" data-word-answer="${esc(word.id)}" aria-expanded="false">查看释义与构词</button>`;
        etymCell = `<span class="english-concealed-hint">已遮住构词记忆</span>`;
      }

      const posHtml = word.pos ? `<span class="english-pos-pill">${esc(word.pos)}</span>` : '';
      const ipaHtml = word.ipa ? `<span class="english-ipa">${esc(word.ipa)}</span>` : '';
      return `<tr${word.mark ? ' class="english-row-marked"' : ''}>
        <td class="english-word-cell">
          <div class="english-word-line"><strong class="english-word">${esc(word.w)}</strong>${markBadge(word)}</div>
          <div class="english-meta-line">${posHtml}${ipaHtml}</div>
        </td>
        <td class="english-meaning">${meaningCell}</td>
        <td class="english-etym-cell">${etymCell}</td>
      </tr>`;
    }

    function wordTable(list) {
      return `<div class="english-table-wrap"><table class="english-table word-table"><colgroup><col class="word-col"><col class="meaning-col"><col class="etym-col"></colgroup><thead><tr><th scope="col">单词 / 音标</th><th scope="col">释义与搭配</th><th scope="col">构词法 / 词源记忆</th></tr></thead><tbody>${list.map(wordRow).join('')}</tbody></table></div>`;
    }

    function renderWords() {
      const selected = state.words.selected;
      const unitSource = byUnit(vocab, selected);
      renderWordFilters(unitSource, selected);
      const groupSource = filterWordSource(unitSource);
      const q = query('word-search');
      const matches = groupSource.filter(word => match(q, [word.w, word.cn, word.ipa, word.pos, word.ctx, word.sec, word.etym]));
      const choice = unitChoices.find(item => item.id === selected);
      $('word-title').textContent = choice.title.replace('  ', ' · ');
      $('word-count').textContent = q || state.words.filter !== 'all'
        ? `显示 ${matches.length} / ${unitSource.length} 个词汇`
        : `${unitSource.length} 个词汇 · 均含构词记忆`;
      $('word-search').placeholder = selected === 'all' ? '搜索全部单词、音标、释义、搭配或构词词根…' : '搜索本单元单词、音标、释义、搭配或构词词根…';
      $('word-hide').setAttribute('aria-pressed', String(state.words.concealed));
      $('word-hide').textContent = state.words.concealed ? '显示全部释义' : '遮住释义';

      if (!matches.length) {
        $('word-list').innerHTML = '<div class="english-empty">没有符合当前筛选条件的词汇。</div>';
      } else if (selected === 'all') {
        $('word-list').innerHTML = units.map(unit => {
          const unitItems = matches.filter(word => word.u === unit.id);
          if (!unitItems.length) return '';
          const sections = groupBySection(unitItems);
          return `<section class="english-unit-block"><h3 class="english-unit-heading">U${unit.id} · ${esc(unit.title)} <span>${unitItems.length} 词</span></h3>${sections.map(sec => `<div class="english-table-section"><h4>${esc(sec.title)} <span>${sec.items.length} 词</span></h4>${wordTable(sec.items)}</div>`).join('')}</section>`;
        }).join('');
      } else {
        const sections = groupBySection(matches);
        $('word-list').innerHTML = sections.map(sec =>
          `<section class="english-table-section"><h3>${esc(sec.title)} <span>${sec.items.length} 词</span></h3>${wordTable(sec.items)}</section>`
        ).join('');
      }

      stepButtons('words', 'word', units, selected === 'all');
      syncDirectories();
    }

    function synonymRow(item) {
      const revealed = state.synonyms.revealed.has(item.id);
      const etymHtml = formatEtym(item.etym);
      let ansCell;
      let etymCell;
      if (!state.synonyms.concealed) {
        ansCell = `<td class="english-syn-ans-cell"><strong class="english-syn-ans">${esc(item.ans)}</strong><div class="english-syn-cn">${esc(item.cn)}</div></td>`;
        etymCell = `<td class="english-etym-cell">${etymHtml}</td>`;
      } else if (revealed) {
        ansCell = `<td class="english-syn-ans-cell"><strong class="english-syn-ans">${esc(item.ans)}</strong><div class="english-syn-cn">${esc(item.cn)}</div><button type="button" class="english-answer-button english-inline-toggle" data-synonym-answer="${esc(item.id)}" aria-expanded="true">收起答案</button></td>`;
        etymCell = `<td class="english-etym-cell">${etymHtml}</td>`;
      } else {
        ansCell = `<td class="english-syn-ans-cell"><div class="english-syn-cn is-cue">${esc(item.cn)}</div><button type="button" class="english-answer-button english-inline-toggle" data-synonym-answer="${esc(item.id)}" aria-expanded="false">查看替换与构词</button></td>`;
        etymCell = `<td class="english-etym-cell"><span class="english-concealed-hint">已遮住构词记忆</span></td>`;
      }
      return `<tr${item.mark ? ' class="english-row-marked"' : ''}>
        <td class="english-syn-expr"><strong>${esc(item.expr)}</strong>${markBadge(item)}</td>
        ${ansCell}
        ${etymCell}
      </tr>`;
    }

    function synonymTable(list) {
      return `<div class="english-table-wrap"><table class="english-table synonym-table"><colgroup><col class="syn-expr-col"><col class="syn-ans-col"><col class="etym-col"></colgroup><thead><tr><th scope="col">原句表达</th><th scope="col">同义替换与中文说明</th><th scope="col">构词法 / 词源记忆</th></tr></thead><tbody>${list.map(synonymRow).join('')}</tbody></table></div>`;
    }

    function renderSynonyms() {
      const selected = state.synonyms.selected;
      const source = byUnit(synonyms, selected);
      const q = query('synonym-search');
      const matches = source.filter(item => match(q, [item.expr, item.ans, item.cn, item.etym]));
      const choice = unitChoices.find(item => item.id === selected);
      $('synonym-title').textContent = choice.title.replace('  ', ' · ');
      $('synonym-count').textContent = q ? `找到 ${matches.length} / ${source.length} 组替换` : `${source.length} 组词义替换 · 均含构词记忆`;
      $('synonym-hide').setAttribute('aria-pressed', String(state.synonyms.concealed));
      $('synonym-hide').textContent = state.synonyms.concealed ? '显示全部答案' : '遮住替换答案';

      $('synonym-list').innerHTML = matches.length ? (selected === 'all'
        ? units.map(unit => {
          const group = matches.filter(item => item.u === unit.id);
          return group.length ? `<section class="english-table-section"><h3>U${unit.id} · ${esc(unit.title)} <span>${group.length} 组</span></h3>${synonymTable(group)}</section>` : '';
        }).join('') : synonymTable(matches)) : '<div class="english-empty">没有符合当前搜索条件的词义替换。</div>';

      stepButtons('synonyms', 'synonym', units, selected === 'all');
      syncDirectories();
    }

    function phraseRow(item) {
      const mode = state.phrases.hideMode;
      const revealed = state.phrases.revealed.has(item.id);
      const hiddenActive = mode !== 'none' && !revealed;
      const cnCell = mode === 'cn'
        ? (revealed
          ? `<td class="english-phrase-cn"><span>${esc(item.cn)}</span><button type="button" class="english-answer-button english-inline-toggle" data-phrase-answer="${esc(item.id)}" aria-expanded="true">收起</button></td>`
          : `<td class="english-phrase-cn"><button type="button" class="english-answer-button" data-phrase-answer="${esc(item.id)}" aria-expanded="false">查看中文</button></td>`)
        : `<td class="english-phrase-cn">${esc(item.cn)}</td>`;
      const enCell = mode === 'en'
        ? (revealed
          ? `<td class="english-phrase-en"><strong>${esc(item.en)}</strong>${markBadge(item)}<button type="button" class="english-answer-button english-inline-toggle" data-phrase-answer="${esc(item.id)}" aria-expanded="true">收起</button></td>`
          : `<td class="english-phrase-en"><button type="button" class="english-answer-button" data-phrase-answer="${esc(item.id)}" aria-expanded="false">查看英文</button></td>`)
        : `<td class="english-phrase-en"><strong>${esc(item.en)}</strong>${markBadge(item)}</td>`;
      const etymCell = hiddenActive
        ? `<td class="english-etym-cell"><span class="english-concealed-hint">已遮住构词记忆</span></td>`
        : `<td class="english-etym-cell">${formatEtym(item.etym)}</td>`;
      return `<tr${item.mark ? ' class="english-row-marked"' : ''}>${cnCell}${enCell}${etymCell}</tr>`;
    }

    function phraseTable(list) {
      return `<div class="english-table-wrap"><table class="english-table phrase-table"><colgroup><col class="phrase-cn-col"><col class="phrase-en-col"><col class="phrase-etym-col"></colgroup><thead><tr><th scope="col">中文短语</th><th scope="col">英文表达</th><th scope="col">构词法 / 词源记忆</th></tr></thead><tbody>${list.map(phraseRow).join('')}</tbody></table></div>`;
    }

    function renderPhrases() {
      const selected = state.phrases.selected;
      const source = byUnit(phrases, selected);
      const q = query('phrase-search');
      const matches = source.filter(item => match(q, [item.cn, item.en, item.etym]));
      const choice = unitChoices.find(item => item.id === selected);
      $('phrase-title').textContent = choice.title.replace('  ', ' · ');
      $('phrase-count').textContent = q ? `找到 ${matches.length} / ${source.length} 组短语` : `${source.length} 组中英互译 · 均含构词记忆`;
      $('phrase-hide-en').setAttribute('aria-pressed', String(state.phrases.hideMode === 'en'));
      $('phrase-hide-cn').setAttribute('aria-pressed', String(state.phrases.hideMode === 'cn'));

      $('phrase-list').innerHTML = matches.length ? (selected === 'all'
        ? units.map(unit => {
          const group = matches.filter(item => item.u === unit.id);
          return group.length ? `<section class="english-table-section"><h3>U${unit.id} · ${esc(unit.title)} <span>${group.length} 组</span></h3>${phraseTable(group)}</section>` : '';
        }).join('') : phraseTable(matches)) : '<div class="english-empty">没有符合当前搜索条件的短语。</div>';

      stepButtons('phrases', 'phrase', units, selected === 'all');
      syncDirectories();
    }

    function morphTable(table, entries) {
      const head = table.rows[0];
      const is4Col = head.length >= 4;
      const colgroup = is4Col
        ? '<colgroup><col class="morph-4-term"><col class="morph-4-meaning"><col class="morph-4-split"><col class="morph-4-etym"></colgroup>'
        : '<colgroup><col class="morph-term"><col class="morph-meaning"><col></colgroup>';
      const rows = entries.map(({ row, index }) => {
        const rowId = `${table.id}:${index}`;
        const revealed = state.morph.revealed.has(rowId);
        const cells = row.map((cell, col) => {
          const label = head[col] ? ` data-label="${esc(head[col])}"` : '';
          const formatted = is4Col && col === 3 ? formatEtym(cell) : esc(cell);
          if (!state.morph.concealed || col === 0) return `<td${label}>${formatted}</td>`;
          const content = `<span data-answer-content${revealed ? '' : ' hidden'}>${formatted}</span>`;
          if (col === 1) return `<td${label}>${content}<button type="button" class="english-answer-button" data-morph-answer="${esc(rowId)}" aria-expanded="${revealed}">${revealed ? '收起答案' : '查看答案'}</button></td>`;
          return `<td${label}>${content}<span data-answer-placeholder${revealed ? ' hidden' : ''} class="english-concealed-hint">—</span></td>`;
        });
        return `<tr>${cells.join('')}</tr>`;
      });
      return `<div class="english-table-wrap"><table class="english-table morph-table${is4Col ? ' is-4col' : ''}">${colgroup}<thead><tr>${head.map(cell => `<th scope="col">${esc(cell)}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
    }

    function renderMorph() {
      const q = query('morph-search');
      const selected = state.morph.selected;
      const available = q || selected === 'all' ? morph : [selectedMorph()];
      const tables = available.map(table => ({ ...table, matches: table.rows.slice(1).map((row, index) => ({ row, index })).filter(({ row }) => match(q, [table.title, ...row])) })).filter(table => table.matches.length);
      const count = tables.reduce((sum, table) => sum + table.matches.length, 0);
      $('morph-title').textContent = q ? '搜索结果' : selected === 'all' ? '全部构词法' : selectedMorph().title;
      $('morph-count').textContent = `${tables.length} 张表 · ${count} 条记录`;
      $('morph-hide').setAttribute('aria-pressed', String(state.morph.concealed));
      $('morph-hide').textContent = state.morph.concealed ? '显示全部答案' : '遮住答案';
      $('morph-list').innerHTML = tables.map(table => {
        const heading = q || selected === 'all' ? `<h3>${esc(table.title)} <span>${table.matches.length} 条</span></h3>` : '';
        const source = table.source ? `<p class="english-caption english-table-source">${esc(table.source)}</p>` : '';
        const notes = table.notes?.length && !q && !state.morph.concealed ? `<aside class="english-notes"><h4>复习提示</h4>${table.notes.map(note => `<p>${esc(note)}</p>`).join('')}</aside>` : '';
        return `<section class="english-table-section">${heading}${source}${morphTable(table, table.matches)}${notes}</section>`;
      }).join('') || '<div class="english-empty">未找到匹配的词根、词缀或例词。</div>';
      stepButtons('morph', 'morph', morph, Boolean(q) || selected === 'all');
      syncDirectories();
    }

    const MODULES = {
      words: { panel: 'words-panel', tab: 'word-tab', search: 'word-search', choices: unitChoices, render: renderWords },
      synonyms: { panel: 'synonyms-panel', tab: 'synonym-tab', search: 'synonym-search', choices: unitChoices, render: renderSynonyms },
      phrases: { panel: 'phrases-panel', tab: 'phrase-tab', search: 'phrase-search', choices: unitChoices, render: renderPhrases },
      morph: { panel: 'morph-panel', tab: 'morph-tab', search: 'morph-search', choices: morphChoices, render: renderMorph }
    };

    function navigate(module, selected) {
      const hash = `#${module}/${selected}`;
      if (location.hash === hash) return;
      location.hash = hash;
    }

    function restoreLocation() {
      const [requested, selected] = location.hash.slice(1).split('/');
      const module = MODULES[requested] ? requested : 'words';
      const meta = MODULES[module];
      if (meta.choices.some(item => item.id === selected) && state[module].selected !== selected) {
        state[module].selected = selected;
        if (module === 'words') state.words.filter = 'all';
        $(meta.search).value = '';
        state[module].revealed.clear();
      }
      for (const [key, info] of Object.entries(MODULES)) {
        $(info.panel).hidden = key !== module;
        $(info.tab).setAttribute('aria-pressed', String(key === module));
      }
      meta.render();
    }

    function bindDirectory(navId, module, prefix, choices) {
      const nav = $(navId);
      nav.addEventListener('click', event => {
        const button = event.target.closest('[data-choice]');
        if (!button) return;
        if (module === 'morph' && query('morph-search')) {
          $('morph-search').value = '';
          if (state.morph.selected === button.dataset.choice) renderMorph();
        }
        navigate(module, button.dataset.choice);
      });
      nav.addEventListener('keydown', event => {
        if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        const buttons = [...nav.querySelectorAll('button')];
        const index = buttons.indexOf(document.activeElement);
        if (index < 0) return;
        event.preventDefault();
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 : Math.max(0, Math.min(buttons.length - 1, index + (['ArrowDown', 'ArrowRight'].includes(event.key) ? 1 : -1)));
        buttons[next].focus();
        buttons[next].click();
      });
      for (const [suffix, offset] of [['prev', -1], ['next', 1]]) {
        $(`${prefix}-${suffix}`).addEventListener('click', () => {
          const index = choices.findIndex(choice => String(choice.id) === state[module].selected);
          const next = choices[index + offset];
          if (next) navigate(module, String(next.id));
        });
      }
    }

    bindDirectory('word-units', 'words', 'word', units);
    bindDirectory('synonym-units', 'synonyms', 'synonym', units);
    bindDirectory('phrase-units', 'phrases', 'phrase', units);
    bindDirectory('morph-topics', 'morph', 'morph', morph);

    document.querySelectorAll('[data-tab]').forEach(button => {
      button.addEventListener('click', () => navigate(button.dataset.tab, state[button.dataset.tab].selected));
    });
    window.addEventListener('hashchange', restoreLocation);

    $('word-search').addEventListener('input', renderWords);
    $('synonym-search').addEventListener('input', renderSynonyms);
    $('phrase-search').addEventListener('input', renderPhrases);
    $('morph-search').addEventListener('input', renderMorph);

    $('word-filters')?.addEventListener('click', event => {
      const chip = event.target.closest('[data-word-filter]');
      if (!chip) return;
      state.words.filter = chip.dataset.wordFilter;
      renderWords();
    });

    for (const [module, buttonId, render] of [
      ['words', 'word-hide', renderWords],
      ['synonyms', 'synonym-hide', renderSynonyms],
      ['morph', 'morph-hide', renderMorph]
    ]) {
      $(buttonId).addEventListener('click', () => {
        state[module].concealed = !state[module].concealed;
        state[module].revealed.clear();
        render();
      });
    }

    for (const [mode, buttonId] of [['en', 'phrase-hide-en'], ['cn', 'phrase-hide-cn']]) {
      $(buttonId).addEventListener('click', () => {
        state.phrases.hideMode = state.phrases.hideMode === mode ? 'none' : mode;
        state.phrases.revealed.clear();
        renderPhrases();
      });
    }

    $('word-list').addEventListener('click', event => {
      const button = event.target.closest('[data-word-answer]');
      if (!button) return;
      const id = button.dataset.wordAnswer;
      if (state.words.revealed.has(id)) state.words.revealed.delete(id);
      else state.words.revealed.add(id);
      renderWords();
    });

    $('synonym-list').addEventListener('click', event => {
      const button = event.target.closest('[data-synonym-answer]');
      if (!button) return;
      const id = button.dataset.synonymAnswer;
      if (state.synonyms.revealed.has(id)) state.synonyms.revealed.delete(id);
      else state.synonyms.revealed.add(id);
      renderSynonyms();
    });

    $('phrase-list').addEventListener('click', event => {
      const button = event.target.closest('[data-phrase-answer]');
      if (!button) return;
      const id = button.dataset.phraseAnswer;
      if (state.phrases.revealed.has(id)) state.phrases.revealed.delete(id);
      else state.phrases.revealed.add(id);
      renderPhrases();
    });

    $('morph-list').addEventListener('click', event => {
      const button = event.target.closest('[data-morph-answer]');
      if (!button) return;
      const id = button.dataset.morphAnswer;
      const revealed = !state.morph.revealed.has(id);
      if (revealed) state.morph.revealed.add(id); else state.morph.revealed.delete(id);
      button.setAttribute('aria-expanded', String(revealed));
      button.textContent = revealed ? '收起答案' : '查看答案';
      const row = button.closest('tr');
      row.querySelectorAll('[data-answer-content]').forEach(span => { span.hidden = !revealed; });
      row.querySelectorAll('[data-answer-placeholder]').forEach(span => { span.hidden = revealed; });
    });

    $('load-status').hidden = true;
    restoreLocation();
  }

  fetch('/medenglish/data.json').then(response => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  }).then(init).catch(error => {
    $('load-status').hidden = false;
    $('load-status').textContent = '医学英语资料载入失败，请重新打开本页。';
    console.error(error);
  });
})();
