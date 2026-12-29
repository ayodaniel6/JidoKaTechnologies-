const menuButton = document.getElementById('menu-button');
const siteNav = document.getElementById('site-nav');

function setMenu(open) {
  siteNav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? 'Close' : 'Menu';
}
menuButton.addEventListener('click', () => setMenu(!siteNav.classList.contains('open')));
siteNav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && siteNav.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
});

// Sends the form without leaving the page. Without JavaScript the form still posts normally.
const form = document.getElementById('contact-form');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const button = form.querySelector('button');
  const status = document.getElementById('form-status');
  button.disabled = true;
  status.textContent = 'Sending…';
  try {
    const res = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form),
    });
    const result = await res.json();
    if (!result.success) throw new Error(result.message);
    form.reset();
    status.textContent = 'Thank you. Your message was sent, and we will reply within one business day.';
  } catch {
    status.textContent = `Your message was not sent. Please email ${form.dataset.email} instead.`;
  } finally {
    button.disabled = false;
  }
});
