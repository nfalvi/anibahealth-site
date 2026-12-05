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

// Formspree submit (stays on page)
const form = document.getElementById('orderForm');
const status = document.getElementById('formStatus');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  status.className = 'form-status';
  status.textContent = 'Sending…';
  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });
    if (res.ok) {
      form.reset();
      status.classList.add('ok');
      status.textContent = 'Thank you — your order request was received. We’ll be in touch shortly.';
    } else {
      throw new Error();
    }
  } catch {
    status.classList.add('err');
    status.textContent = 'Something went wrong. Please try again in a moment.';
  } finally {
    btn.disabled = false;
  }
});
