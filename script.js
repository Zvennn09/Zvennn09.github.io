// Fade cards in as they scroll into view
if ('IntersectionObserver' in window) {
  const watcher = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.remove('hidden'); watcher.unobserve(e.target); }
  }));
  document.querySelectorAll('.reveal').forEach(el => { el.classList.add('hidden'); watcher.observe(el); });
}
// Enlarge certificates
const viewer = document.getElementById('viewer');
if (viewer) {
  document.querySelectorAll('.zoom img').forEach(img => img.parentElement.addEventListener('click', () => {
    const big = viewer.querySelector('img');
    big.src = img.src; big.alt = img.alt;
    viewer.showModal();
  }));
  viewer.addEventListener('click', () => viewer.close());
}
