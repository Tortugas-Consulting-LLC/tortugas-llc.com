// The page head adds the "js" class, which closes the phone menu. Without JavaScript the menu stays open.
const root = document.documentElement;

const menu = document.getElementById('menu');
const menuToggle = document.getElementById('menu-toggle');

function setMenu(open) {
  menu.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
}

menuToggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    menuToggle.focus();
  }
});

// Only animate the drawings that are on screen.
const scenes = document.querySelectorAll('.scene');
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) entry.target.classList.toggle('off', !entry.isIntersecting);
});
scenes.forEach((scene) => observer.observe(scene));

// Send the contact form without leaving the page. It needs JavaScript for the Turnstile check, so
// without it the page shows only the email address.
const form = document.getElementById('contact-form');
if (form) {
  const status = document.getElementById('form-status');
  const button = form.querySelector('button');
  const failed = `That didn’t go through. Please write to ${form.dataset.email} instead.`;
  const problems = {
    bad_name: 'Please check your name and try again.',
    bad_email: 'Please check your email address and try again.',
    bad_message: 'Please check your message and try again.',
    not_verified: `We couldn’t check that you’re a person. Try again, or write to ${form.dataset.email}.`,
    too_many: 'That’s a few messages in a row. Please wait a minute and try again.',
  };

  // Load Turnstile only when the visitor gets near the form.
  if (form.querySelector('.cf-turnstile')) {
    new IntersectionObserver((entries, self) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      self.disconnect();
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
      script.async = true;
      document.head.append(script);
    }, { rootMargin: '800px' }).observe(form);
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const endpoint = form.getAttribute('action');
    if (!endpoint) {
      status.textContent = 'Preview only: the form is not connected yet, so nothing was sent.';
      return;
    }
    const data = new FormData(form);
    if (!data.get('cf-turnstile-response')) {
      status.textContent = `Still checking that you’re a person. Try again in a moment, or write to ${form.dataset.email}.`;
      return;
    }
    button.disabled = true;
    status.textContent = 'Sending…';
    try {
      const response = await fetch(endpoint, { method: 'POST', body: data });
      const { result } = await response.json();
      if (response.ok) form.reset();
      status.textContent = response.ok ? 'Thanks. Your message is on its way to our team.' : problems[result] ?? failed;
    } catch {
      status.textContent = failed;
    } finally {
      button.disabled = false;
      // Each check is good for one attempt.
      window.turnstile?.reset();
    }
  });
}
