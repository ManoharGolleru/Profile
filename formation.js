// This exhibit samples a silhouette. Its points stay in canvas coordinates.
const drawing = document.querySelector('#points');
const view = drawing.getContext('2d');
const spacing = document.querySelector('#spacing');
const upload = document.querySelector('#upload');
const statusLine = document.querySelector('#count');
const buttons = [...document.querySelectorAll('#shapes button')];
const source = document.createElement('canvas');
source.width = source.height = 400;
const pen = source.getContext('2d', {willReadFrequently:true});
let label;
function clearSource(name) {
  label = name;
  pen.fillStyle = 'white';
  pen.fillRect(0,0,400,400);
  pen.fillStyle = '#151f3e';
  buttons.forEach(b => b.setAttribute('aria-pressed', b.textContent === name));
}
function render() {
  const distance = Number(spacing.value);
  const pixels = pen.getImageData(0,0,400,400).data;
  view.fillStyle = '#101836';
  view.fillRect(0,0,900,560);
  view.fillStyle = 'white';
  view.font = 'bold 30px system-ui';
  view.fillText('Image',32,64);
  view.fillText('Sampled points',473,64);
  view.drawImage(source,30,104);
  let count = 0;
  view.fillStyle = '#98edff';
  // Within each grid cell, keep one representative point on the dark edge.
  const bins = new Map();
  const dark = i => pixels[i]*.299+pixels[i+1]*.587+pixels[i+2]*.114 < 148;
  for (let y=1; y<399; y++) {
    for (let x=1; x<399; x++) {
      const i = (400*y+x)*4;
      if (!dark(i) || (dark(i-4) && dark(i+4) && dark(i-1600) && dark(i+1600))) continue;
      const key = Math.floor(y/distance)*400 + Math.floor(x/distance);
      if (!bins.has(key)) bins.set(key,[x,y]);
    }
  }
  for (const [x,y] of bins.values()) {
      view.beginPath();
      view.arc(x+470,y+104,Math.min(4,distance*.33),0,Math.PI*2);
      view.fill();
      count++;
  }
  statusLine.textContent = label+' · '+distance+' px spacing · '+count+' points'+(count ? '' : '. Try a darker silhouette.');
  drawing.setAttribute('aria-label',statusLine.textContent);
}
function sample(name) {
  upload.value = '';
  clearSource(name);
  if (name === 'Triangle') {
    pen.fill(new Path2D('M200 38 L364 360 L36 360 Z'));
  } else if (name === 'Ring') {
    pen.beginPath();
    pen.arc(200,200,139,0,Math.PI*2);
    pen.lineWidth=44;
    pen.stroke();
  } else {
    pen.fill(new Path2D(name === 'Plane' ? 'M16 178 L382 60 L284 343 L186 265 L116 319 L130 216 L301 112 L100 207 Z M160 253 L140 282 L149 240 Z' :
      'M200 356 C-149 132 116 -45 200 102 C284 -45 549 132 200 356'));
  }
  render();
}
buttons.forEach(b => b.onclick = () => sample(b.textContent));
spacing.oninput = render;
upload.onchange = async () => {
  const file = upload.files[0];
  if (!file) return;
  if (!['image/jpeg','image/png'].includes(file.type) || file.size > 10000000) {
    statusLine.textContent = 'Choose a PNG or JPEG under 10 MB. The previous shape is still shown.';
    return;
  }
  try {
    const bitmap = await createImageBitmap(file);
    if (upload.files[0] !== file) { bitmap.close(); return; }
    const scale = 380/Math.max(bitmap.width,bitmap.height);
    const w = bitmap.width*scale, h = bitmap.height*scale;
    clearSource('Local image');
    pen.drawImage(bitmap,200-w/2,200-h/2,w,h);
    bitmap.close();
    render();
  } catch {
    statusLine.textContent = 'This image could not be opened. Try a different PNG or JPEG.';
  }
};
sample('Triangle');

const guides = document.querySelector('#guides');
guides.addEventListener('click', () => {
  const show = guides.getAttribute('aria-pressed') !== 'true';
  guides.setAttribute('aria-pressed', show);
  document.querySelector('#overlay').setAttribute('visibility', show ? 'visible' : 'hidden');
});

const recording = document.querySelector('.recording');
recording.addEventListener('toggle', () => {
  const template = recording.querySelector('template');
  if (recording.open) template.after(template.content.cloneNode(true));
  else recording.querySelector('iframe')?.remove();
});
