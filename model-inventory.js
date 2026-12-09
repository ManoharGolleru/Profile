const controls = document.querySelector('.model-filters');
const rows = [...document.querySelectorAll('.model-table tbody tr')];
const filters = [...controls.querySelectorAll('button')];
const count = document.querySelector('#model-count');

function showGroup(selected) {
  const group = selected.dataset.filter;
  let visible = 0;
  for (const row of rows) {
    row.hidden = group !== 'all' && !row.dataset.groups.split(' ').includes(group);
    if (!row.hidden) visible += 1;
  }
  for (const button of filters) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
  count.textContent = `${visible} of ${rows.length} configurations`;
}

controls.hidden = false;
controls.addEventListener('click', event => {
  const selected = event.target.closest('button');
  if (selected) showGroup(selected);
});
showGroup(filters[0]);
