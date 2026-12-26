// HICSS 2026, Tables 4 and 5. Rows follow movement, non-movement, combined.
const metric = document.querySelector('#metric');
const figures = document.querySelectorAll('#alcohol .study-chart');
const accuracy = [...figures].map(figure =>
  [...figure.querySelectorAll('.study-bar strong')].map(node => parseFloat(node.textContent))
);
const results = {
  accuracy: { values: accuracy, note: 'Accuracy counts all correctly classified windows.' },
  sensitivity: { values: [[77,60,78],[64.2,35.4,51.9]], note: 'Sensitivity asks how often the model detected positive windows. Movement alone detected 64.2% for field sobriety.' },
  specificity: { values: [[81,72,81],[85.6,83.6,84.7]], note: 'Specificity asks how often the model correctly identified negative windows. Movement and combined features tied for breath alcohol.' }
};
function showMetric() {
  const key = metric.querySelector(':checked').value;
  const { values, note } = results[key];
  figures.forEach((figure, study) => {
    figure.querySelector('.study-units').textContent = 'XGBoost ' + key;
    figure.querySelector('figcaption').hidden = key !== 'accuracy';
    figure.querySelectorAll('.study-bar').forEach((row, index) => {
      const percent = values[study][index] + '%';
      row.querySelector('strong').textContent = percent;
      row.querySelector('i').style.setProperty('--fill', percent);
    });
  });
  document.querySelector('#metric-note').textContent = note;
}
metric.hidden = false;
metric.addEventListener('change', showMetric);
showMetric();
