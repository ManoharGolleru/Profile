const samples = [[78,144],[120,130],[106,108],[130,93],[147,118],[133,124],[197,190],[354,224],[388,210],[417,245],[398,252],[390,235],[376,229],[336,160],[164,109],[134,116],[117,94]];
const plot = document.querySelector('#samples');
const pathButton = document.querySelector('#path');
const heatButton = document.querySelector('#heat');
function drawTrace(heat) {
  plot.replaceChildren();
  function mark(tag, attrs) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    plot.append(node);
    return node;
  }
  if (!heat) mark('polyline', {points:samples.join(' '), fill:'none',stroke:'#bbefe3','stroke-width':2});
  for (const [cx,cy] of samples) mark('circle', {cx, cy, r:heat ? 68 : 6, fill:heat ? 'url(#spot)' : '#ffae75'});
  if (!heat) {
    mark('text', {x:46,y:174,fill:'white','font-size':19}).textContent='Start';
    mark('text', {x:95,y:73,fill:'white','font-size':19}).textContent='End';
  }
  pathButton.setAttribute('aria-pressed', !heat);
  heatButton.setAttribute('aria-pressed', heat);
  document.querySelector('#explain').textContent = heat
    ? 'The same samples form two clusters. Their order is no longer visible.'
    : 'The gaze starts on the left, moves right, then returns left.';
}
pathButton.onclick = () => drawTrace(false);
heatButton.onclick = () => drawTrace(true);
drawTrace(false);
