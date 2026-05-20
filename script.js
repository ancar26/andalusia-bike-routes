// Newsletter form
const form = document.getElementById('newsletterForm');
const success = document.getElementById('nlSuccess');

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  form.hidden = true;
  success.hidden = false;
});

// Mobile nav toggle
const burger = document.querySelector('.nav-burger');
const navLinks = document.querySelector('.nav-links');

burger?.addEventListener('click', () => {
  const open = navLinks.style.display === 'flex';
  navLinks.style.display = open ? '' : 'flex';
  navLinks.style.flexDirection = open ? '' : 'column';
  navLinks.style.position = open ? '' : 'absolute';
  navLinks.style.top = open ? '' : '60px';
  navLinks.style.left = open ? '' : '0';
  navLinks.style.right = open ? '' : '0';
  navLinks.style.background = open ? '' : 'var(--bg-2)';
  navLinks.style.padding = open ? '' : '16px 24px 24px';
  navLinks.style.borderBottom = open ? '' : '1px solid var(--border)';
});

// Scroll-based nav shadow
window.addEventListener('scroll', () => {
  document.querySelector('.nav').style.boxShadow =
    window.scrollY > 10 ? '0 2px 20px rgba(0,0,0,.4)' : '';
});

// Simulate live road status updates (in a real implementation this would hit an API)
const mockUpdates = [
  { status: 'ok',   road: 'GR-3300 (Guadix sector)',   msg: 'Clear, no incidents reported.' },
  { status: 'warn', road: 'A-348 (Berja to Adra)',      msg: 'Loose gravel near km 8, ride cautiously.' },
  { status: 'ok',   road: 'CO-3402 (Subbetica)',        msg: 'Freshly resurfaced — excellent conditions.' },
];

let conditionIndex = 0;
setInterval(() => {
  const feed = document.getElementById('conditionsFeed');
  if (!feed) return;

  const update = mockUpdates[conditionIndex % mockUpdates.length];
  conditionIndex++;

  const el = document.createElement('div');
  el.className = `condition condition--${update.status}`;
  el.innerHTML = `<span class="cond-icon">${update.status === 'ok' ? '✓' : '⚠'}</span>
    <span><strong>${update.road}</strong> — ${update.msg}</span>`;
  el.style.opacity = '0';
  el.style.transition = 'opacity .4s';
  feed.prepend(el);
  requestAnimationFrame(() => { el.style.opacity = '1'; });

  // Keep only 3 items
  while (feed.children.length > 3) feed.removeChild(feed.lastChild);

  document.querySelector('.conditions-updated').textContent = 'Just updated';
}, 12000);
