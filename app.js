(() => {
  const $ = (selector) => document.querySelector(selector);
  const form = $('#calculator-form');
  const calculate = () => {
    const values = ['price', 'fee', 'variable', 'fixed'].map(id => {
      const input = document.getElementById(id);
      return input.value.trim() === '' ? NaN : Number(input.value);
    });
    const [price, fee, variable, fixed] = values;
    const valid = values.every(Number.isFinite) && price >= 0 && fee >= 0 && fee <= 100 && variable >= 0 && fixed >= 0;
    if (!valid) {
      $('#contribution').textContent = '—'; $('#breakeven').textContent = '—';
      $('#calc-message').textContent = '请输入非负数字，平台费率应在 0% 到 100% 之间。';
      return;
    }
    const contribution = price * (1 - fee / 100) - variable;
    $('#contribution').textContent = `¥${contribution.toFixed(2)}`;
    if (contribution <= 0) {
      $('#breakeven').textContent = fixed === 0 ? '不适用' : '无法回本';
      $('#calc-message').textContent = '单份贡献不大于 0，增加销量无法收回正数固定投入。请调整假设。';
    } else {
      $('#breakeven').textContent = `${Math.ceil(fixed / contribution)} 份`;
      $('#calc-message').textContent = '按输入假设测算；请使用真实平台费率和成本。';
    }
  };
  form.addEventListener('input', calculate); form.addEventListener('submit', e => e.preventDefault()); calculate();
  const key = 'asset-lab-checklist-v1';
  const checks = Array.from(document.querySelectorAll('[data-task]'));
  let storageAvailable = true;
  try { const saved = JSON.parse(localStorage.getItem(key) || '{}'); checks.forEach(input => { input.checked = saved[input.dataset.task] === true; }); }
  catch (_) { storageAvailable = false; $('#storage-message').textContent = '浏览器存储不可用，本次勾选无法保存。'; }
  const update = () => {
    $('#progress').textContent = `${checks.filter(input => input.checked).length} / ${checks.length}`;
    if (storageAvailable) {
      try { localStorage.setItem(key, JSON.stringify(Object.fromEntries(checks.map(input => [input.dataset.task, input.checked])))); }
      catch (_) { storageAvailable = false; $('#storage-message').textContent = '浏览器存储不可用，本次勾选无法保存。'; }
    }
  };
  checks.forEach(input => input.addEventListener('change', update));
  $('#reset-checklist').addEventListener('click', () => { checks.forEach(input => { input.checked = false; }); update(); });
  update();
  const area = $('#research-area');
  const safe = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  fetch('./research.json').then(r => { if (!r.ok) throw new Error('missing'); return r.json(); }).then(data => {
    const items = Array.isArray(data) ? data : (Array.isArray(data.projects) ? data.projects : []);
    if (!items.length) throw new Error('empty');
    const metadata = !Array.isArray(data) && data.description ? `<p>${safe(data.description)}</p>` : '';
    area.innerHTML = metadata + '<div class="research-list">' + items.map(item => {
      const url = String(item.url || item.html_url || '');
      const link = /^https:\/\/github\.com\//.test(url) ? `<a href="${safe(url)}" target="_blank" rel="noopener noreferrer">${safe(item.name || url)} ↗</a>` : `<strong>${safe(item.name || '研究项目')}</strong>`;
      return `<article class="research-item">${link}<p>${safe(item.summary || item.description || item.reason || '')}</p></article>`;
    }).join('') + '</div>';
  }).catch(() => { area.innerHTML = '<p>研究资料暂未载入。可先查看 <a href="https://github.com/topics/design-system">GitHub design-system 专题</a>、<a href="https://github.com/langgenius/dify">Dify</a> 与 <a href="https://github.com/FlowiseAI/Flowise">Flowise</a> 的官方仓库；适配和运行情况需要单独核验。</p>'; });
})();
