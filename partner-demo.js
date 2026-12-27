const moments = {
  compose: {
    name: 'Compose', typed: 'Turn', mirrored: 'Turn',
    quote: '“Where do I turn after the bridge?”',
    speakerOnly: 'The partner sees the speaker working and waits for the device to speak.',
    shared: 'The display shows “Turn”. The next word is still private.'
  },
  respond: {
    name: 'Respond', typed: 'Turn ri', mirrored: 'Turn',
    quote: 'The speaker starts typing “right”.',
    speakerOnly: 'The partner waits to hear the full response.',
    shared: 'The display still reads “Turn”. The partner guesses “Left?”'
  },
  confirm: {
    name: 'Confirm', typed: 'Turn right.', mirrored: 'Turn right.',
    quote: '“Turn right.”',
    speakerOnly: 'The partner marks the route after hearing the device speak.',
    shared: 'The period releases “right” to the partner, who corrects the guess.'
  }
};

const story = document.querySelector('#story-step');
const storyNext = document.querySelector('#story-next');
const canvas = document.querySelector('#story-map');
const stages = Object.keys(moments);
const routeIn = [[74, 221], [150, 221], [178, 169], [271, 169], [299, 147]];
const guessedRoute = [[299, 147], [340, 119], [340, 66], [430, 66]];
const confirmedRoute = [[299, 147], [380, 147], [413, 191], [491, 191]];

function strokeRoute(context, points, color, width, dash = []) {
  context.beginPath();
  context.moveTo(...points[0]);
  points.slice(1).forEach(point => context.lineTo(...point));
  context.strokeStyle = color;
  context.lineWidth = width;
  context.setLineDash(dash);
  context.stroke();
  context.setLineDash([]);
}

function drawMap(stage) {
  const context = canvas.getContext('2d');
  const { width, height } = canvas.getBoundingClientRect();
  if (!context || !width || !height) return;
  const density = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * density);
  canvas.height = Math.round(height * density);
  context.setTransform(density, 0, 0, density, 0, 0);
  context.fillStyle = '#e6d7c1';
  context.fillRect(0, 0, width, height);
  context.strokeStyle = '#cdbda4';
  context.lineWidth = 1;
  for (let x = 15.5; x < width; x += 24) {
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, height);
    context.stroke();
  }
  for (let y = 15.5; y < height; y += 24) {
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(width, y);
    context.stroke();
  }

  const scale = Math.min(width / 570, height / 290);
  context.translate((width - 570 * scale) / 2, (height - 290 * scale) / 2);
  context.scale(scale, scale);
  context.lineJoin = 'round';
  context.lineCap = 'round';
  context.strokeStyle = '#9eafb0';
  context.lineWidth = 28;
  context.beginPath();
  context.moveTo(189, 10);
  context.bezierCurveTo(286, 57, 176, 159, 244, 277);
  context.stroke();
  strokeRoute(context, [[184, 169], [245, 169]], '#fff8e8', 14);
  strokeRoute(context, routeIn, '#283e3e', 5);
  strokeRoute(context, guessedRoute, stage === 'respond' ? '#a33420' : '#7b796d', stage === 'respond' ? 4 : 2, [8, 7]);
  strokeRoute(context, confirmedRoute, stage === 'confirm' ? '#a33420' : '#7b796d', stage === 'confirm' ? 5 : 2, stage === 'confirm' ? [] : [8, 7]);

  context.fillStyle = '#283e3e';
  context.beginPath();
  context.arc(74, 221, 7, 0, Math.PI * 2);
  context.fill();
  context.font = '600 16px ui-monospace, monospace';
  context.fillText('START', 55, 254);
  context.fillText('BRIDGE', 166, 143);
  if (stage !== 'compose') {
    const confirmed = stage === 'confirm';
    const [x, y] = confirmed ? [491, 191] : [430, 66];
    context.fillStyle = '#a33420';
    context.beginPath();
    context.arc(x, y, 9, 0, Math.PI * 2);
    context.fill();
    context.fillText(confirmed ? 'CONFIRMED' : 'PARTNER GUESS', x - (confirmed ? 95 : 55), y + (confirmed ? 34 : -18));
  }
}

function renderStory(stage) {
  const { name, quote, speakerOnly, shared, typed, mirrored } = moments[stage];
  document.querySelector('#story-stage').dataset.stage = stage;
  document.querySelector('#story-prompt').textContent = quote;
  document.querySelector('#story-private').textContent = speakerOnly;
  document.querySelector('#story-visible').textContent = shared;
  document.querySelector('#story-status').textContent =
    `${name}. ${quote} Speaker display reads ${typed}. Partner display reads ${mirrored}. Speaker display only. ${speakerOnly} Partner display added. ${shared}`;
  document.querySelector('#typed').textContent = typed;
  document.querySelector('#mirrored').textContent = mirrored;
  storyNext.textContent = stage === 'confirm' ? 'Start again' : 'Next moment';
  drawMap(stage);
}

function advanceStory() {
  const stage = story.querySelector(':checked').value;
  const next = stages[(stages.indexOf(stage) + 1) % stages.length];
  story.querySelector(`[value="${next}"]`).checked = true;
  renderStory(next);
}

storyNext.hidden = false;
storyNext.addEventListener('click', advanceStory);
story.addEventListener('change', ({ target }) => renderStory(target.value));
const mapResize = new ResizeObserver(() => drawMap(story.querySelector(':checked').value));
mapResize.observe(canvas);
