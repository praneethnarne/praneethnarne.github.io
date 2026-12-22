// Full-screen photo viewer. Without JavaScript each photo still opens as a plain link.
const links = [...document.querySelectorAll('.ph')];
const box = document.getElementById('viewer');
const img = box.querySelector('img');
const count = box.querySelector('span');
let at = 0, leaving = false;
function show(i) {
  at = (i + links.length) % links.length;
  img.src = links[at].href;
  img.alt = links[at].querySelector('img').alt;
  count.textContent = `${at + 1} of ${links.length}`;
}
function step(n) { show(at + n); history.replaceState({ photo: at }, ''); }
links.forEach((a, i) => a.addEventListener('click', e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault(); if (leaving) return;
  history.pushState({ photo: i }, ''); show(i); box.showModal();
}));
// An open photo is one step in the browser's history, so the back button or back swipe closes it.
function leave() {
  if (leaving || history.state?.photo === undefined) return;
  leaving = true; history.back();
}
function sync() {
  leaving = false;
  const i = history.state?.photo;
  if (i === undefined) { if (box.open) { box.close(); links[at].focus({ preventScroll: true }); } }
  else { show(i); if (!box.open) box.showModal(); }
}
window.addEventListener('popstate', sync);
sync();
box.addEventListener('click', e => {
  if (e.target.dataset.step) step(Number(e.target.dataset.step));
  else if ('close' in e.target.dataset) leave();
});
box.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') step(1);
  if (e.key === 'ArrowLeft') step(-1);
});
box.addEventListener('cancel', e => { e.preventDefault(); leave(); });  // Esc
box.addEventListener('close', () => { if (!box.open) leave(); });  // if the browser closed it by itself
let x0 = null;
img.addEventListener('touchstart', e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
img.addEventListener('touchend', e => {
  if (x0 === null) return;
  const dx = e.changedTouches[0].clientX - x0;
  if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
});
