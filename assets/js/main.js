// Mobile menu
const body = document.body;
const toggle = document.getElementById('navToggle');
toggle.addEventListener('click', () => {
  const open = body.classList.toggle('nav-open');
  toggle.setAttribute('aria-expanded', open);
});
document.querySelectorAll('#nav a').forEach(a =>
  a.addEventListener('click', () => {
    body.classList.remove('nav-open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// Logo: scroll back to the very top (the header is sticky, so #top alone doesn't move the page)
document.querySelector('.brand').addEventListener('click', (e) => {
  e.preventDefault();
  body.classList.remove('nav-open');
  toggle.setAttribute('aria-expanded', 'false');
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
  history.replaceState(null, '', location.pathname);
});

// Header border on scroll
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Reveal on scroll
const revealEls = document.querySelectorAll('.section-head, .feature, .use-card, .timeline li, .safety-grid > *, .about-grid > *, .table-wrap');
if ('IntersectionObserver' in window) {
  revealEls.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => io.observe(el));
}

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Order form: order vs message-only, validation, Formspree submit (stays on page)
const form = document.getElementById('orderForm');
const status = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');
const subject = form.querySelector('input[name="_subject"]');
const orderOnly = form.querySelectorAll('.order-only');

const mode = () => form.querySelector('input[name="request_type"]:checked').value === 'Order' ? 'order' : 'message';

function applyMode() {
  const isOrder = mode() === 'order';
  orderOnly.forEach(el => {
    el.hidden = !isOrder;
    // disabled fields are not sent, so a message-only request has no empty order fields
    el.querySelectorAll('input, select, textarea').forEach(f => { f.disabled = !isOrder; clearError(f); });
  });
  submitBtn.textContent = isOrder ? 'Submit order request' : 'Send message';
  subject.value = isOrder ? 'New Elliptica order request' : 'New message from anibahealth.com';
  form.querySelector('textarea[name="message"]').placeholder = isOrder ? 'Anything else we should know?' : 'How can we help?';
  form.querySelectorAll('[data-required]').forEach(f => { if (f.classList.contains('is-invalid')) clearError(f); });
}

function isRequired(f) {
  const r = f.dataset.required;
  return !f.disabled && (r === 'always' || r === mode());
}

function errorText(f) {
  if (f.name === 'quantity') return 'Please select a quantity.';
  if (f.name === 'email' && f.value.trim()) return 'Please enter a valid email address.';
  if (f.name === 'message') return 'Please enter your message.';
  return 'Please fill in this field.';
}

function showError(f, msg) {
  f.classList.add('is-invalid');
  f.setAttribute('aria-invalid', 'true');
  let e = f.parentElement.querySelector('.field-error');
  if (!e) { e = document.createElement('span'); e.className = 'field-error'; f.insertAdjacentElement('afterend', e); }
  e.textContent = msg;
}

function clearError(f) {
  f.classList.remove('is-invalid');
  f.removeAttribute('aria-invalid');
  const e = f.parentElement.querySelector('.field-error');
  if (e) e.remove();
}

function validate() {
  let first = null;
  form.querySelectorAll('[data-required], input[type="email"]').forEach(f => {
    clearError(f);
    if (f.disabled) return;
    const empty = !f.value.trim();
    const badEmail = f.type === 'email' && !empty && !f.checkValidity();
    if ((isRequired(f) && empty) || badEmail) {
      showError(f, errorText(f));
      if (!first) first = f;
    }
  });
  if (first) first.focus();
  return !first;
}

form.querySelectorAll('input[name="request_type"]').forEach(r => r.addEventListener('change', applyMode));
form.addEventListener('input', e => { if (e.target.classList.contains('is-invalid')) clearError(e.target); });
form.addEventListener('change', e => { if (e.target.classList.contains('is-invalid')) clearError(e.target); });
applyMode();

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  status.className = 'form-status';
  status.textContent = '';
  if (!validate()) return;
  const isOrder = mode() === 'order';
  submitBtn.disabled = true;
  status.textContent = 'Sending…';
  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });
    if (res.ok) {
      form.reset();
      applyMode();
      status.classList.add('ok');
      status.textContent = isOrder
        ? 'Thank you — your order request was received. We’ll be in touch shortly.'
        : 'Thank you — your message was received. We’ll be in touch shortly.';
    } else {
      throw new Error();
    }
  } catch {
    status.classList.add('err');
    status.textContent = 'Something went wrong. Please try again in a moment.';
  } finally {
    submitBtn.disabled = false;
  }
});
