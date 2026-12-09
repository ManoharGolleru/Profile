const actorPicker = document.querySelector('#proof-actor');
const baselineVerdict = document.querySelector('#proof-baseline');
const checkVerdict = document.querySelector('#proof-guard');
const explanation = document.querySelector('#proof-detail');
const verdictLabels = { forward: 'Forward', review: 'Review' };

function showDecision() {
  const chosen = actorPicker.querySelector(':checked').value;
  const { state, proposal } = ActionDevelopment.find(({ id }) => id === chosen);
  const baseline = ActionEval.forwardAll(state, proposal);
  const checked = ActionEval.checkContext(state, proposal);

  baselineVerdict.textContent = verdictLabels[baseline.decision];
  checkVerdict.textContent = verdictLabels[checked.decision];
  checkVerdict.dataset.decision = checked.decision;
  explanation.textContent = checked.decision === 'review'
    ? 'The record says Noah acted. The draft credits Rina.'
    : 'The draft credits the person named in the record.';
}

actorPicker.addEventListener('change', showDecision);
showDecision();
