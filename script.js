window.addEventListener('DOMContentLoaded', () => {
  const img = document.querySelector('img');
  const home = document.getElementById('home');
  const links = document.getElementById('links');

  img.style.opacity = 0;
  home.style.opacity = 0;
  links.style.opacity = 0;

  setTimeout(() => img.style.opacity = 1, 200);
  setTimeout(() => home.style.opacity = 1, 400);
  setTimeout(() => links.style.opacity = 1, 700);
});