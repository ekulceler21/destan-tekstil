// Lightweight navigation and accessible campaign controls.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const intro = document.querySelector('.brand-intro');
try {
  if (!sessionStorage.getItem('destan-intro') && !reducedMotion.matches) {
    intro?.classList.add('is-visible');
    sessionStorage.setItem('destan-intro', 'seen');
    setTimeout(() => intro?.classList.remove('is-visible'), 1800);
  }
} catch { /* The page remains usable when storage is unavailable. */ }

const campaign = document.querySelector('.campaign');
if (campaign) {
  const images = [...campaign.querySelectorAll('.campaign__image')];
  const pause = campaign.querySelector('[data-slide-pause]');
  let current = 0;
  let paused = reducedMotion.matches;
  let timer;
  function show(index) {
    current = (index + images.length) % images.length;
    images.forEach((image, i) => image.classList.toggle('is-active', i === current));
    campaign.dataset.slide = current;
    campaign.querySelector('[data-slide-current]').textContent = String(current + 1).padStart(2, '0');
    campaign.querySelector('.campaign__product').href = current ? 'katalog.html?kategori=havlu' : 'katalog.html?kategori=onluk';
    const label = campaign.querySelector('.campaign__product [data-i18n]');
    label.dataset.i18n = current ? 'kategori.havlu' : 'kategori.onluk';
    label.textContent = window.DIL?.cevir(label.dataset.i18n) || (current ? 'Havlular' : 'Önlükler');
  }
  function schedule() {
    clearInterval(timer);
    pause.setAttribute('aria-pressed', String(paused));
    pause.textContent = paused ? '▷' : 'Ⅱ';
    pause.setAttribute('aria-label', window.DIL?.cevir(paused ? 'campaign.play' : 'campaign.pause') || (paused ? 'Slaytı oynat' : 'Slaytı duraklat'));
    if (!paused && !document.hidden && !campaign.contains(document.activeElement)) timer = setInterval(() => show(current + 1), 6500);
  }
  campaign.querySelector('[data-slide-next]').addEventListener('click', () => { show(current + 1); schedule(); });
  campaign.querySelector('[data-slide-prev]').addEventListener('click', () => { show(current - 1); schedule(); });
  pause.addEventListener('click', () => { paused = !paused; schedule(); });
  campaign.addEventListener('focusin', () => clearInterval(timer));
  campaign.addEventListener('focusout', () => setTimeout(schedule, 0));
  document.addEventListener('visibilitychange', schedule);
  reducedMotion.addEventListener('change', event => { paused = event.matches; schedule(); });
  window.DIL_DEGISTI_ISLEMLER = window.DIL_DEGISTI_ISLEMLER || [];
  window.DIL_DEGISTI_ISLEMLER.push(() => { show(current); schedule(); });
  schedule();
}
let cart = [];
try {
  const stored = JSON.parse(localStorage.getItem('cart') || '[]');
  if (Array.isArray(stored)) cart = stored;
} catch { /* An unavailable or stale cart must not interrupt navigation. */ }
const count = cart.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
document.querySelectorAll('.cart-count, .cart-count-mobile').forEach(el => { el.textContent = count; });

const button = document.querySelector('.mobile-menu-btn');
const menu = document.querySelector('.mobile-menu');
if (button && menu) {
  menu.id = 'mobile-navigation';
  button.setAttribute('aria-controls', menu.id);
  function setMenu(open) {
    menu.classList.toggle('active', open);
    menu.inert = !open;
    button.setAttribute('aria-expanded', String(open));
    button.querySelector('use')?.setAttribute('href', open ? '#icon-times' : '#icon-bars');
  }
  setMenu(false);
  button.addEventListener('click', () => setMenu(!menu.classList.contains('active')));
  menu.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target) && !button.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('active')) {
      setMenu(false);
      button.focus();
    }
  });
}
