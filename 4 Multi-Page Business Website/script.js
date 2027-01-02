const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
document.documentElement.classList.add('js');

// Mobile menu
$('#menu').addEventListener('click', () => {
  const open = $('#nav').classList.toggle('open');
  $('#menu').setAttribute('aria-expanded', open);
});

// Service filters
$$('[data-f]').forEach(btn => btn.addEventListener('click', () => {
  $$('[data-f]').forEach(b => b.setAttribute('aria-pressed', b === btn));
  $$('.row').forEach(r => r.hidden = btn.dataset.f !== 'all' && r.dataset.type !== btn.dataset.f);
}));

// Estimate (includes ticked jobs hidden by a filter)
$$('.row input').forEach(box => box.addEventListener('change', () => {
  const sum = [...$$('.row input:checked')].reduce((t, b) => t + Number(b.value), 0);
  $('#total').textContent = '$' + sum;
}));

// FAQ search
$('#search')?.addEventListener('input', e => {
  const term = e.target.value.trim().toLowerCase();
  $$('details').forEach(d => d.hidden = !d.textContent.toLowerCase().includes(term));
  $('#none').hidden = [...$$('details')].some(d => !d.hidden);
});

// Contact form (delivered by Netlify Forms once deployed)
$('form')?.addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.target, status = $('#status'), button = form.querySelector('button');
  button.disabled = true;
  status.textContent = 'Sending…';
  try {
    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form)).toString()
    });
    if (!res.ok) throw new Error(res.status);
    form.reset();
    status.textContent = 'Request sent. We’ll reply by email.';
  } catch {
    status.textContent = 'Your request wasn’t sent. Check your connection and try again.';
  }
  button.disabled = false;
});

// Close the mobile menu after choosing a section
$$('#nav a').forEach(a => a.addEventListener('click', () => {
  $('#nav').classList.remove('open');
  $('#menu').setAttribute('aria-expanded', false);
}));