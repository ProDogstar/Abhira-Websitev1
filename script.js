const config = window.ABHIRA_CONFIG || {};
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menuButton.setAttribute('aria-expanded','false'); menuButton.textContent='☰'; }));
document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelectorAll('[data-social]').forEach(a => { const u = config.social?.[a.dataset.social]; if (u && !u.endsWith('instagram.com/') && !u.endsWith('facebook.com/') && !u.includes('919XXXXXXXXX')) a.href = u; });
const grid = document.querySelector('#property-grid');
const empty = document.querySelector('#empty-properties');
let properties = [];
function renderProperties() {
  const term = document.querySelector('#property-search').value.trim().toLowerCase();
  const type = document.querySelector('#type-filter').value;
  const guests = Number(document.querySelector('#guest-filter').value || 0);
  const shown = properties.filter(p => (!term || `${p.name} ${p.city} ${p.state} ${p.description}`.toLowerCase().includes(term)) && (!type || p.type === type) && (!guests || Number(p.guests || 0) >= guests));
  grid.innerHTML = shown.map(p => `<article class="property-card"><img loading="lazy" src="${escapeAttr(p.image)}" alt="${escapeAttr(p.name)}"><div class="property-info"><span>${escapeHtml(p.type)} · ${escapeHtml(p.city || '')}</span><h3>${escapeHtml(p.name)}</h3><p>${escapeHtml(p.description || '')}</p><div class="property-meta">${p.bedrooms ? `<span>${escapeHtml(p.bedrooms)} bedrooms</span>` : ''}${p.guests ? `<span>Up to ${Number(p.guests)} guests</span>` : ''}</div><a href="#guest-form" class="property-enquire" data-property="${escapeAttr(p.name)}">Enquire about this stay ↗</a></div></article>`).join('');
  empty.hidden = shown.length > 0;
  grid.hidden = shown.length === 0;
}
function escapeHtml(v='') { return String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function escapeAttr(v='') { return escapeHtml(v); }
['property-search','type-filter','guest-filter'].forEach(id => document.getElementById(id).addEventListener('input', renderProperties));
document.querySelectorAll('[data-category-link]').forEach(a => a.addEventListener('click', () => { document.querySelector('#type-filter').value = a.dataset.categoryLink; renderProperties(); }));
fetch('data/properties.json').then(r => { if (!r.ok) throw new Error('No property data'); return r.json(); }).then(data => { properties = Array.isArray(data) ? data : []; renderProperties(); }).catch(() => renderProperties());
function sendWhatsApp(form, heading) {
  const number = String(config.whatsappNumber || '').replace(/\D/g, '');
  if (!number || number.includes('919XXXXXXXXX') || number.length < 10) { alert('Abhira WhatsApp number is not configured yet. Please update config.js.'); return; }
  const values = new FormData(form); const lines = [`${heading} — Abhira Website`];
  for (const [key,value] of values.entries()) if (String(value).trim()) lines.push(`${key}: ${value}`);
  const url = `https://wa.me/${number}?text=${encodeURIComponent(lines.join('\n'))}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}
document.querySelector('#guest-form').addEventListener('submit', e => { e.preventDefault(); sendWhatsApp(e.currentTarget, 'Guest enquiry'); });
document.querySelector('#owner-form').addEventListener('submit', e => { e.preventDefault(); sendWhatsApp(e.currentTarget, 'Property partner registration'); });
document.addEventListener('click', e => { const link = e.target.closest('[data-property]'); if (link) { const field = document.querySelector('#guest-form [name="message"]'); field.value = `I am interested in ${link.dataset.property}. Please share availability and details.`; } });
