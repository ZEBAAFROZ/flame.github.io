// Scroll reveal
const revealEls = document.querySelectorAll('.sr');
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
}, { threshold: 0.08 });
revealEls.forEach(el => io.observe(el));

// Sidebar shadow on scroll
const main = document.getElementById('main');
const sidebar = document.getElementById('sidebar');
if (main && sidebar) {
  main.addEventListener('scroll', () => {
    sidebar.style.boxShadow = main.scrollTop > 10 ? '4px 0 20px rgba(0,0,0,.5)' : 'none';
  }, { passive: true });
}

// Custom cursor (desktop only)
if (window.innerWidth > 900) {
  document.body.style.cursor = 'none';
  const dot = document.createElement('div');
  dot.id = 'cur';
  dot.style.cssText = 'position:fixed;width:10px;height:10px;background:#ff3d00;border-radius:50%;pointer-events:none;z-index:9999;transform:translate(-50%,-50%);mix-blend-mode:screen;transition:transform .1s';
  const ring = document.createElement('div');
  ring.id = 'cur2';
  ring.style.cssText = 'position:fixed;width:32px;height:32px;border:1px solid rgba(255,61,0,.4);border-radius:50%;pointer-events:none;z-index:9998;transform:translate(-50%,-50%)';
  document.body.appendChild(dot);
  document.body.appendChild(ring);
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
  });
  (function loop() {
    rx += (mx - rx) * .12; ry += (my - ry) * .12;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(loop);
  })();
}
