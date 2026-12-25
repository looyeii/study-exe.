(() => {
  const updater = window.CourseUpdates;
  const options = document.getElementById('update-options');
  const input = document.getElementById('update-url');
  const status = document.getElementById('update-status');
  const check = document.getElementById('check-update');
  const save = document.getElementById('save-update');
  const clear = document.getElementById('clear-update');
  const list = document.getElementById('update-list');

  if (!updater) {
    status.textContent = '请在安卓版中检查更新。';
    check.disabled = true;
    options.hidden = true;
    return;
  }

  const defaultUrl = updater.defaultAddress();
  function refresh() {
    const current = updater.address();
    list.replaceChildren();
    const addresses = [defaultUrl, ...JSON.parse(updater.addresses())].filter((address, i, all) => address && all.indexOf(address) === i);
    for (const address of addresses) {
      const label = document.createElement('label');
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'update-address';
      radio.checked = address === current;
      radio.value = address;
      radio.onchange = () => {
        if (updater.save(address)) refresh();
      };
      const caption = document.createElement('span');
      caption.textContent = (address === defaultUrl ? '默认 · ' : '') + address;
      label.append(radio, caption);
      list.append(label);
    }
    if (!addresses.length) {
      const hint = document.createElement('p');
      hint.textContent = '尚未设置默认更新地址，可在下方添加 latest.yml 所在目录的 HTTPS 链接。';
      hint.style.cssText = 'margin:0 0 8px;font-size:11.5px;color:var(--muted)';
      list.append(hint);
    }
    clear.hidden = current === defaultUrl;
    status.textContent = current === defaultUrl
      ? (defaultUrl ? '启动时检查默认地址' : '尚未设置更新地址')
      : '启动时检查所选地址';
  }

  refresh();
  check.onclick = () => updater.check();
  save.onclick = () => {
    const address = input.value.trim();
    if (!address || !updater.save(address)) {
      input.focus();
      status.textContent = '请填写有效的 HTTPS 链接。';
      return;
    }
    input.value = '';
    refresh();
    updater.check();
  };
  clear.onclick = () => {
    updater.removeCurrent();
    refresh();
  };
})();
