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

