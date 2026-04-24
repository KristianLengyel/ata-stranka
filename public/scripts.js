// THEME TOGGLE
const html = document.documentElement;
const themeBtn = document.getElementById('themeToggle');
const saved = localStorage.getItem('st-theme') || 'light';
html.dataset.theme = saved;
themeBtn.textContent = saved === 'dark' ? '\u2600' : '\u263D';

themeBtn.addEventListener('click', () => {
  const next = html.dataset.theme === 'dark' ? 'light' : 'dark';
  html.dataset.theme = next;
  themeBtn.textContent = next === 'dark' ? '\u2600' : '\u263D';
  localStorage.setItem('st-theme', next);
});

// SCROLL REVEAL
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
reveals.forEach((el) => io.observe(el));

// TWEAKS
window.addEventListener('message', (event) => {
  if (event.data?.type === '__activate_edit_mode') {
    document.getElementById('tweaks-panel').classList.add('open');
  }

  if (event.data?.type === '__deactivate_edit_mode') {
    document.getElementById('tweaks-panel').classList.remove('open');
  }
});
window.parent.postMessage({ type: '__edit_mode_available' }, '*');

const twAccent = document.getElementById('tw-accent');
const twTagline = document.getElementById('tw-tagline');
const twTestimonials = document.getElementById('tw-testimonials');

twAccent.addEventListener('input', () => {
  document.documentElement.style.setProperty('--caramel', twAccent.value);
  document.documentElement.style.setProperty('--accent', twAccent.value);
  window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { accentColor: twAccent.value } }, '*');
});

twTagline.addEventListener('input', () => {
  document.getElementById('hero-tagline-el').textContent = twTagline.value;
  window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { heroTagline: twTagline.value } }, '*');
});

twTestimonials.addEventListener('change', () => {
  document.querySelector('.testimonials-section').style.display = twTestimonials.checked ? '' : 'none';
  window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { showTestimonials: twTestimonials.checked } }, '*');
});
