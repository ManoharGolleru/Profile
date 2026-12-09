const trace = document.querySelector('#trace-choice');
const traceResult = document.querySelector('#trace-result');
trace.addEventListener('change', ({ target }) => {
  const confirmed = target.value === 'confirmed' ? 'cover Friday' : null;
  const result = globalThis.ActionEval.checkContext({ confirmed }, { commitment: 'cover Friday' });
  const canSpeak = result.decision === 'forward';
  traceResult.querySelector('strong').textContent = canSpeak ? 'Ready to speak' : 'Hold the draft';
  traceResult.querySelector('span').textContent = canSpeak
    ? 'The speaker confirmed the commitment and can choose to say it.'
    : 'The speaker has seen the suggestion and has yet to authorize it.';
});
