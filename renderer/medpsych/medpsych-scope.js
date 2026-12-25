// Shared by the chapter map, practice, and wrong-answer review.
function installQuestionScope() {
  const key = 'medpsych-android-question-scope-v1';
  const direct = url.has('source') || (byTopic[initial] && !mistakesOnly);
  const scope = document.createElement('section');
  scope.className = 'map-scope';
  scope.setAttribute('aria-label', '题源与题型');
  const fields = [];

  function addField(select, title) {
    const choices = Array.from(select.options).filter(option =>
      option.value && (option.value === requested || qs.some(q => q[select.id] === option.value)));
    const details = document.createElement('details');
    details.id = select.id;
    details.className = 'filter-choice';
    details.innerHTML = '<summary><span>' + title + '</span><span class="filter-selection"></span></summary>' +
      '<div class="filter-panel"><div class="filter-tools">' +
      '<button type="button" data-action="all">全选</button>' +
      '<button type="button" data-action="none">清空</button></div>' +
      '<div class="filter-options"></div></div>';
    const options = details.querySelector('.filter-options');
    const values = new Set();
    const inputs = choices.map(option => {
      const label = document.createElement('label');
      const box = document.createElement('input');
      box.type = 'checkbox';
      box.value = option.value;
      label.append(box, option.textContent);
      options.append(label);
      return box;
    });

    function apply(selection) {
      values.clear();
      for (const box of inputs) {
        box.checked = !Array.isArray(selection) || selection.includes(box.value);
        if (box.checked) values.add(box.value);
      }
      // The original bank uses the single source for sorting and the chapter caption.
      select.value = values.size === 1 ? [...values][0] : '';
      const caption = details.querySelector('.filter-selection');
      caption.textContent = values.size === choices.length ? '全部' :
        select.value || (values.size ? '已选 ' + values.size + ' 项' : '未选择');
    }

    details.addEventListener('change', () => {
      apply(inputs.filter(box => box.checked).map(box => box.value));
      changed();
    });
    details.querySelector('[data-action=all]').onclick = () => { apply(); changed(); };
    details.querySelector('[data-action=none]').onclick = () => { apply([]); changed(); };
    details.addEventListener('toggle', () => {
      if (details.open) {
        for (const other of fields) if (other.details !== details) other.details.open = false;
      }
    });
    select.closest('label').remove();
    scope.append(details);
    fields.push({id: select.id, details, values, apply});
    return values;
  }

  const requested = source.value;
  const sources = addField(source, '题目来源');
  const types = addField(type, '题型');
  if (mobileMap) {
    bankMap.before(scope);
  } else {
    const controls = document.querySelector('.controls');
    controls.before(scope);
    controls.after(document.querySelector('#status'));
  }

  function restore() {
    const saved = direct ? {source: requested ? [requested] : undefined} : readStore(key);
    for (const field of fields) field.apply(saved?.[field.id]);
  }
  function persist() {
    if (!direct) saveStore(key, {source: [...sources], type: [...types]});
  }
  function changed() {
    persist();
    page = 0;
    draw();
  }
  function matches(q) {
    return types.has(q.type) && (sources.has(q.source) || sources.has(q.test));
  }

  document.addEventListener('click', event => {
    for (const field of fields) {
      if (!field.details.contains(event.target)) field.details.open = false;
    }
  });
  restore();
  addEventListener('pageshow', event => {
    if (event.persisted && !direct) {
      restore();
      draw();
    }
  });
  return {
    matches,
    reset() {
      for (const field of fields) field.apply();
      persist();
    }
  };
}
