const outcomePicker = document.querySelector('#outcome');
const bars = [...document.querySelectorAll('.meter-row')];
const outcomeName = document.querySelector('#chart-outcome');
const finding = document.querySelector('#chart-note');

// XGBoost accuracy percentages from Tables 4 and 5 of the HICSS paper.
const publishedResults = {
  brac: {
    name: 'Breath-alcohol threshold',
    accuracy: [79, 67, 80],
    finding: 'Combining accelerometry and other features gave the highest accuracy against the breath-alcohol outcome.'
  },
  sfst: {
    name: 'Field sobriety',
    accuracy: [78, 67, 74],
    finding: 'Accelerometry alone gave the highest accuracy against the field-sobriety outcome.'
  }
};

outcomePicker.addEventListener('change', () => {
  const result = publishedResults[outcomePicker.querySelector(':checked').value];
  outcomeName.textContent = result.name;
  finding.textContent = result.finding;
  bars.forEach((row, index) => {
    const displayValue = result.accuracy[index] + '%';
    row.querySelector('i').style.setProperty('--value', displayValue);
    row.querySelector('strong').textContent = displayValue;
  });
});
