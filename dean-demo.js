const draft = document.querySelector('#draft');
const confirmReply = document.querySelector('#confirm');
const feedback = document.querySelector('#feedback');
function edit() {
  confirmReply.disabled = !draft.value.trim();
  feedback.textContent = draft.value.trim() ? 'Draft only. You can still change it.' : 'No reply confirmed.';
}
function replaceDraft(text) {
  draft.value = text;
  edit();
  draft.focus();
}
document.querySelectorAll('#replies button').forEach(button => {
  button.addEventListener('click', () => replaceDraft(button.textContent));
});
draft.addEventListener('input', edit);
confirmReply.addEventListener('click', () => {
  feedback.textContent = 'Confirmed reply — “' + draft.value.trim() + '”';
});
document.querySelector('#clear').addEventListener('click', () => replaceDraft(''));
edit();
