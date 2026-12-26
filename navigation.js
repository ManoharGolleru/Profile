const projects = document.querySelector('#projects');
document.addEventListener('click', event => {
  if (!projects.contains(event.target) || event.target.closest('a')) projects.open = false;
});
document.addEventListener('focusin', event => {
  if (!projects.contains(event.target)) projects.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && projects.open) {
    projects.open = false;
    projects.querySelector('summary').focus();
  }
});
