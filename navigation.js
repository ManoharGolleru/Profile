const menu = document.querySelector('.rail-menu');
const phoneLayout = window.matchMedia('(max-width: 760px)');

function updateMenuLayout() {
  menu.open = !phoneLayout.matches;
}

updateMenuLayout();
phoneLayout.addEventListener('change', updateMenuLayout);
