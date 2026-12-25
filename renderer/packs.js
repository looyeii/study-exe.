(() => {
  const api = window.CoursePacks;
  if (!api) return;
  const links = [...document.querySelectorAll('.course-choices a.tile')];
  const restore = document.createElement('a');
  restore.href = '/restore-courses';
  restore.textContent = '从旧版 APK 恢复学科资源';
  restore.style.cssText = 'display:block;text-align:center;padding:10px;color:var(--brand);font-size:14px';
  document.querySelector('.course-choices').after(restore);
  const amount = n => n < 1e6 ? (n / 1000).toFixed(0) + ' KB' : (n / 1e6).toFixed(2) + ' MB';
  let pending, timer;
  function refresh() {
    clearTimeout(timer);
    let busy = false, missing = false;
    for (const link of links) {
      const state = api.status(link.pathname.split('/')[1]);
      const hint = link.querySelector('.pack-status');
      const bar = link.querySelector('progress');
      const loading = state.startsWith('downloading:');
      bar.style.display = loading ? 'block' : 'none';
      if (state === 'ready') {
        hint.style.display = 'none';
        hint.textContent = '';
        if (pending === link) {
          pending = null;
          location.assign(link.href);
          return;
        }
      } else {
        missing = true;
        hint.style.display = 'block';
        if (loading) {
          const [,bytes,total,speed] = state.split(':').map(Number);
          bar.max = total;
          bar.value = bytes;
          hint.textContent = Math.floor(bytes * 100 / total) + '% · ' + amount(bytes) + ' / ' +
            amount(total) + ' · ' + amount(speed) + '/s';
          busy = true;
        } else {
          if (hint.textContent !== state) hint.textContent = state;
          if (state.startsWith('正在恢复')) busy = true;
          if (pending === link) pending = null;
        }
      }
    }
    restore.style.display = missing ? 'block' : 'none';
    if (missing && !document.hidden) timer = setTimeout(refresh, busy ? 400 : 1500);
  }
  for (const link of links) {
    const hint = document.createElement('span');
    hint.className = 'pack-status';
    hint.style.cssText = 'font-size:13px;font-weight:400;color:var(--muted);margin-top:4px;line-height:1.5;font-variant-numeric:tabular-nums;white-space:normal';
    const bar = document.createElement('progress');
    bar.setAttribute('aria-label', link.textContent + '下载进度');
    bar.style.cssText = 'width:100%;height:9px;accent-color:var(--brand);margin-top:6px';
    link.querySelector('strong').append(bar, hint);
    link.addEventListener('click', e => {
      const id = link.pathname.split('/')[1];
      if (api.status(id) === 'ready') return;
      e.preventDefault();
      pending = link;
      api.download(id);
      refresh();
    });
  }
  addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', refresh);
  addEventListener('pagehide', () => { pending = null; clearTimeout(timer); });
  refresh();
})();
