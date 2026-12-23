(() => {
  const items = [...document.querySelectorAll('.faq-item')];
  const control = document.querySelector('.faq-ctrl-btn');
  const expanded = () => items.every(item => item.open);
  function update() {
    const all = expanded();
    control.querySelector('.en').textContent = all ? 'Collapse all' : 'Expand all';
    control.querySelector('.zh').textContent = all ? '全部收合' : '全部展開';
  }
  control.addEventListener('click', () => {
    const open = !expanded();
    items.forEach(item => { item.open = open; });
    update();
  });
  items.forEach(item => item.addEventListener('toggle', update));
  document.querySelector('.faq-list').addEventListener('click', async event => {
    const btn = event.target.closest('.faq-copy-btn');
    if (!btn || btn.disabled) return;
    const url = new URL(location.pathname, location.href);
    url.hash = btn.closest('details').id;
    btn.disabled = true;
    try {
      await navigator.clipboard.writeText(url.href);
      const label = btn.innerHTML;
      btn.innerHTML = '<span class="en">Copied</span><span class="zh">已複製</span>';
      setTimeout(() => { btn.innerHTML = label; btn.disabled = false; }, 1400);
    } catch {
      let field = btn.previousElementSibling;
      if (!field) {
        field = document.createElement('input');
        field.readOnly = true;
        field.setAttribute('aria-label','Link / 連結');
        btn.before(field);
      }
      field.value = url.href;
      field.focus();
      field.select();
      btn.disabled = false;
    }
  });
  update();
})();
