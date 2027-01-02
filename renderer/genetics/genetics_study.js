(() => {
  'use strict';
  const bank = document.querySelector('.chapter-bank');
  if (!bank) return;
  const chapter = bank.closest('section');
  const questions = JSON.parse(chapter.querySelector('script[type="application/json"]').textContent);
  const key = 'genetics-study:' + chapter.id;
  let results = {};
  try {
    results = JSON.parse(localStorage.getItem(key)) || {};
  } catch {}
  const drafts = new Map();
  const revealed = new Set();
  const retrying = new Set();
  const quick = [...chapter.querySelectorAll('[data-quick]')];
  const filters = ['全部', '选择', '判断', '名解', '简答', '错题'];
  const topics = [
    ['总论', ['scope', 'history', 'features', 'types', 'environment', 'clinical']],
    ['基因结构与基因组', ['s1']],
    ['基因表达', ['expression']],
    ['突变类型', ['mutation']],
    ['修复与动态突变', ['repair', 'repeat']]
  ];
  const initialFilter = new URLSearchParams(location.search).get('mode') === 'wrong' ? '错题' : '全部';
  let queue = questions;
  let index = 0;
  let filter = '全部';

  function element(tag, text, className) {
    const el = document.createElement(tag);
    el.textContent = text;
    if (className) el.className = className;
    return el;
  }

  function button(text, action) {
    const btn = element('button', text);
    btn.type = 'button';
    btn.onclick = action;
    return btn;
  }

  function sequenceDemo() {
    const demo = document.getElementById('codon-demo');
    if (!demo) return;
    const examples = [
      ['原序列', 'GAA TAA TGA', '谷氨酸 → 终止', 'UAA 使翻译停止，后面的 UGA 没有被读到。'],
      ['同义', 'GAG TAA TGA', '谷氨酸 → 终止', 'GAA 变为 GAG，仍编码谷氨酸。'],
      ['错义', 'GTA TAA TGA', '缬氨酸 → 终止', 'GAA 变为 GTA，mRNA 上的 GUA 编码缬氨酸。'],
      ['无义', 'TAA TAA TGA', '提前终止', 'GAA 变为 TAA，mRNA 上出现了提前终止的 UAA。'],
      ['终止丢失', 'GAA CAA TGA', '谷氨酸 → 谷氨酰胺 → 终止', '原来的 TAA 变为 CAA，翻译继续到下一个终止密码子。'],
      ['移码', 'AAT AAT GA', '天冬酰胺 → 天冬酰胺 → …', '删去 GAA 的第一个 G，后面重新分组。末尾只剩两个碱基，需看下游序列才能继续翻译。']
    ];
    const controls = element('div', '', 'sequence-options');
    const result = element('div', '', 'sequence-result');
    result.setAttribute('aria-live', 'polite');
    demo.append(controls, result);
    function display(index) {
      const [, sequence, amino, explanation] = examples[index];
      for (const [i, btn] of [...controls.children].entries()) {
        btn.setAttribute('aria-pressed', String(i === index));
      }
      result.replaceChildren();
      for (const [label, bases] of [['DNA 编码链', 'ATG ' + sequence], ['mRNA', 'AUG ' + sequence.replaceAll('T', 'U')]]) {
        const row = element('code', '5′–');
        for (const [i, codon] of bases.split(' ').entries()) {
          if (i) row.append(' ');
          const changed = index > 0 && (index === 5 ? i > 0 : i === (index === 4 ? 2 : 1));
          row.append(changed ? element('mark', codon) : codon);
        }
        row.append('–3′');
        result.append(element('small', label), row);
      }
      result.append(element('p', '甲硫氨酸 → ' + amino), element('p', explanation));
    }
    examples.forEach(([label], index) => controls.append(button(label, () => display(index))));
    display(0);
  }

  function status() {
    const answered = questions.filter(q => results[q.id]);
    const wrong = answered.filter(q => !results[q.id].correct);
    return '已答 ' + answered.length + ' / ' + questions.length + '　答对 ' +
      (answered.length - wrong.length) + '　错题 ' + wrong.length;
  }

  function record(q, result) {
    retrying.delete(q.id);
    results[q.id] = result;
    try {
      localStorage.setItem(key, JSON.stringify(results));
    } catch {
      notice.textContent = '当前浏览器无法保存记录，刷新后将丢失本次进度。';
    }
    progress.textContent = status();
    refresh(q);
  }

  function refresh(q) {
    for (const slot of quick) {
      if (slot.dataset.quick === q.id) renderQuestion(slot, q);
    }
    if (queue[index] === q) {
      renderQuestion(card, q);
      renderControls();
    }
  }

  function retry(q) {
    drafts.delete(q.id);
    revealed.delete(q.id);
    retrying.add(q.id);
    refresh(q);
  }

  function renderQuestion(container, q) {
    const result = retrying.has(q.id) ? null : results[q.id];
    const prompt = element('p', q.prompt, 'question-prompt');
    container.replaceChildren(prompt);
    if (q.options) {
      q.options.forEach((option, i) => {
        const label = q.type === '选择' ? String.fromCharCode(65 + i) + '　' + option : option;
        const choice = button(label, () => record(q, {choice: i, correct: i === q.answer}));
        choice.className = 'choice';
        if (result) {
          choice.disabled = true;
          if (i === q.answer) choice.classList.add('right');
          if (i === result.choice && !result.correct) choice.classList.add('wrong');
        }
        container.append(choice);
      });
    } else {
      const draft = drafts.get(q.id) || '';
      const input = element('textarea', '');
      input.rows = 4;
      input.value = draft;
      input.readOnly = Boolean(result || revealed.has(q.id));
      input.placeholder = '在这里默写，或先在纸上作答';
      input.setAttribute('aria-label', '默写答案');
      input.oninput = () => drafts.set(q.id, input.value);
      container.append(input);
      if (!result && !revealed.has(q.id)) {
        container.append(button('查看参考答案', () => {
          revealed.add(q.id);
          renderQuestion(container, q);
        }));
        return;
      }
    }
    if (!result && q.options) return;
    const feedback = element('div', '', 'feedback');
    feedback.setAttribute('role', 'status');
    const label = result ? (result.correct ? '答对了' : '答错了') : '参考答案';
    const answer = q.options ? ' · ' + q.options[q.answer] : '';
    feedback.append(element('b', label + answer), element('p', q.explanation));
    container.append(feedback);
    if (!q.options && !result) {
      container.append(
        button('答对了', () => record(q, {correct: true})),
        button('需重练', () => record(q, {correct: false}))
      );
    }
    if (result) {
      container.append(button('重做本题', () => retry(q)));
    }
  }

  const progress = element('p', status(), 'bank-progress');
  const notice = element('small', '');
  const tabs = element('div', '', 'bank-tabs');
  const position = element('div', '', 'bank-position');
  const card = element('div', '', 'bank-card');
  const actions = element('div', '', 'bank-actions');
  const heading = element('h3', '本章练习');
  const topicPicker = element('select', '', 'bank-topics');
  topicPicker.setAttribute('aria-label', '选择知识点');
  topicPicker.add(new Option('全章知识点', 'all'));
  for (const [label, ids] of topics) topicPicker.add(new Option(label, ids.join(' ')));
  topicPicker.onchange = () => start('全部');
  bank.append(heading, progress, notice, topicPicker, tabs, position, card, actions);
  for (const name of filters) {
    tabs.append(button(name, () => start(name)));
  }

  function start(name) {
    filter = name;
    const selected = topicPicker.value.split(' ');
    queue = questions.filter(q => (topicPicker.value === 'all' || selected.includes(q.topic)) &&
      (name === '全部' || q.type === name || (name === '错题' && results[q.id]?.correct === false)));
    for (const tab of tabs.children) {
      tab.setAttribute('aria-pressed', String(tab.textContent === name));
    }
    if (name === '错题') queue.forEach(retry);
    const pending = queue.findIndex(q => !results[q.id] || retrying.has(q.id));
    index = pending < 0 ? 0 : pending;
    showQuestion();
  }

  function showQuestion() {
    const q = queue[index];
    position.replaceChildren();
    if (q) {
      const topic = document.getElementById(q.topic);
      const label = topic?.dataset?.kpTitle || topic?.dataset?.kpNum || topic?.querySelector('h3')?.textContent || q.topic;
      const link = element('a', '回看 ' + label);
      link.href = '#' + q.topic;
      position.append(element('small', q.type + '　' + (index + 1) + ' / ' + queue.length), link);
      renderQuestion(card, q);
    } else {
      card.replaceChildren(element('p', filter === '错题'
        ? '这个范围内目前没有错题。' : '这个范围内没有此类题目。'));
    }
    renderControls();
  }

  function renderControls() {
    actions.replaceChildren();
    if (!queue.length) return;
    const prev = button('上一题', () => move(-1));
    prev.disabled = index === 0;
    const next = button('下一题', () => move(1));
    next.disabled = index === queue.length - 1;
    actions.append(prev, next);
    if (index === queue.length - 1 && queue.every(q => results[q.id] && !retrying.has(q.id))) {
      const count = queue.filter(q => !results[q.id].correct).length;
      actions.append(element('p', '本组已完成，答对 ' + (queue.length - count) + ' / ' + queue.length + ' 题。'));
      if (count) actions.append(button('重练错题', () => start('错题')));
      else if (filter !== '全部' || topicPicker.value !== 'all') {
        actions.append(button('返回全部题目', () => {
          topicPicker.value = 'all';
          start('全部');
        }));
      }
    }
  }

  function move(step) {
    index += step;
    showQuestion();
    bank.scrollIntoView({block: 'start'});
  }

  for (const slot of quick) {
    const q = questions.find(item => item.id === slot.dataset.quick);
    renderQuestion(slot, q);
  }
  sequenceDemo();
  start(initialFilter);
})();
