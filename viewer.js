// The menu is see-through over the opening photo and turns solid white below it.
document.documentElement.classList.add('js');
const bar = document.querySelector('.bar');
new IntersectionObserver(([e]) => bar.classList.toggle('solid', !e.isIntersecting), { rootMargin: '-60px 0px 0px' })
  .observe(document.querySelector('.hero'));

// Full-screen photo viewer. Without JavaScript each photo still opens as a plain link.
const links = [...document.querySelectorAll('.photos a')];
const box = document.getElementById('viewer');
const img = box.querySelector('img');
const count = box.querySelector('span');
let at = 0;
function show(i) {
  at = (i + links.length) % links.length;
  img.src = links[at].href;
  img.alt = links[at].querySelector('img').alt;
  count.textContent = `${at + 1} of ${links.length}`;
}
links.forEach((a, i) => a.addEventListener('click', e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault(); show(i); box.showModal();
}));
box.addEventListener('click', e => {
  if (e.target.dataset.step) show(at + Number(e.target.dataset.step));
  else if ('close' in e.target.dataset) box.close();
});
box.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') show(at + 1);
  if (e.key === 'ArrowLeft') show(at - 1);
});
box.addEventListener('close', () => links[at].focus());
let x0 = null;
img.addEventListener('touchstart', e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
img.addEventListener('touchend', e => {
  if (x0 === null) return;
  const dx = e.changedTouches[0].clientX - x0;
  if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
});
