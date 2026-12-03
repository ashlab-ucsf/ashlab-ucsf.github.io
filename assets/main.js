// Footer year stays current (UCSF policy requires an up-to-date copyright year)
document.getElementById('year').textContent = new Date().getFullYear();

// Highlight the nav tab for the section currently in view
const links = document.querySelectorAll('.site-header nav a');
const byId = Object.fromEntries([...links].map(a => [a.hash.slice(1), a]));
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.removeAttribute('aria-current'));
    const link = byId[e.target.id];
    if (link) link.setAttribute('aria-current', 'true');
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => observer.observe(s));

// Projects: one panel open at a time, shown below the row of cards
const toggles = document.querySelectorAll('.project-toggle');
toggles.forEach(btn => btn.addEventListener('click', () => {
  const opening = btn.getAttribute('aria-expanded') !== 'true';
  toggles.forEach(b => {
    b.setAttribute('aria-expanded', 'false');
    document.getElementById(b.getAttribute('aria-controls')).hidden = true;
  });
  if (opening) {
    btn.setAttribute('aria-expanded', 'true');
    document.getElementById(btn.getAttribute('aria-controls')).hidden = false;
  }
}));
