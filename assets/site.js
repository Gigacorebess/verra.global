// Theme preview: ?theme=midnight|forest|cobalt|plum, remembered for this tab.
// ponytail: preview-only switcher; drop it once a final palette is chosen.
let theme = new URLSearchParams(location.search).get('theme');
try {
  if (theme && window === top) sessionStorage.setItem('theme', theme);
  else if (!theme) theme = sessionStorage.getItem('theme');
} catch {}
if (theme && theme !== 'mineral') document.documentElement.dataset.theme = theme;

// Mobile menu toggle.
const nav = document.querySelector('.nav');
const menuBtn = document.querySelector('.menu-btn');
menuBtn?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});

// Prices page: an offer price shows only up to its valid-until date (UAE time).
// The HTML default is "Request a quote", so an expired or unscripted page never shows a stale price.
const uaeToday = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dubai' }).format(new Date());
document.querySelectorAll('td.price[data-until]').forEach((td) => {
  if (uaeToday > td.dataset.until) return;
  const until = new Date(td.dataset.until + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  td.innerHTML = `<b>${td.dataset.price}</b><small>Valid to ${until}</small>`;
});

// Competitor category filter (compare.html).
const filterBtns = document.querySelectorAll('.filters button');
filterBtns.forEach((btn) =>
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.setAttribute('aria-pressed', b === btn));
    const cat = btn.dataset.filter;
    document.querySelectorAll('#competitors tbody tr').forEach((tr) => {
      tr.hidden = cat !== 'all' && tr.dataset.cat !== cat;
    });
  }),
);
