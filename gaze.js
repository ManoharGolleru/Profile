const samples = [[78,144],[120,130],[106,108],[130,93],[147,118],[133,124],[197,190],[354,224],[388,210],[417,245],[398,252],[390,235],[376,229],[336,160],[164,109],[134,116],[117,94]];
const plot = document.querySelector('#samples');
const pathButton = document.querySelector('#path');
const heatButton = document.querySelector('#heat');
const slider = document.querySelector('#sample-count');
const sampleNumber = document.querySelector('#sample-number');
function drawTrace(heat, target = plot) {
  const points = target === plot ? samples.slice(0, Number(slider.value)) : samples;
  if (target === plot) sampleNumber.textContent = points.length + ' / ' + samples.length;
  target.replaceChildren();
  function mark(tag, attrs) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    target.append(node);
    return node;
  }
  if (!heat) mark('polyline', {points:points.join(' '), fill:'none',stroke:'#bbefe3','stroke-width':2});
  for (const [cx,cy] of points) mark('circle', {cx, cy, r:heat ? 68 : 6, fill:heat ? 'url(#spot)' : '#ffae75'});
  if (!heat) {
    const [x,y] = points[points.length - 1];
    mark('circle', {cx:x,cy:y,r:11,fill:'none',stroke:'white','stroke-width':2});
    mark('text', {x:46,y:176,fill:'white','font-size':19}).textContent='Start';
    mark('text', {x:x+14,y:y-15,fill:'white','font-size':19}).textContent=String(points.length);
  }
  if (target !== plot) return;
  pathButton.setAttribute('aria-pressed', !heat);
  heatButton.setAttribute('aria-pressed', heat);
  const order = points.length <= 7 ? 'The trace begins on the left.' : points.length < 15 ? 'The trace moves to the right.' : 'The gaze moves right, then returns left.';
  const density = points.length <= 7 ? 'The visible samples are on the left.' : 'Two clusters are visible. Their order is lost.';
  const description = heat ? density : order;
  document.querySelector('#explain').textContent = description;
  document.querySelector('#trace').setAttribute('aria-label', 'Fictional gaze samples. ' + description);
}
slider.oninput = () => drawTrace(heatButton.getAttribute('aria-pressed') === 'true');
pathButton.onclick = () => drawTrace(false);
heatButton.onclick = () => drawTrace(true);
drawTrace(false);

drawTrace(false, document.querySelector('#static-order'));
drawTrace(true, document.querySelector('#static-density'));
