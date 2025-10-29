// Small interaction: blur header on scroll
document.addEventListener('scroll', () => {
  const header = document.querySelector('.site-header');
  if (window.scrollY > 30) {
    header.style.backdropFilter = 'saturate(120%) blur(6px)';
  } else {
    header.style.backdropFilter = 'none';
  }
});
