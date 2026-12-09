const sceneControl = document.querySelector('#quest-scene');
const responseControl = document.querySelector('#quest-response');
const visual = document.querySelector('.quest-visual');
const readout = document.querySelector('#quest-readout');

const scenes = {
  space: {
    observes: 'Stops with room to spare.',
    breaks: 'Stops closer to the person.',
    question: 'What distance feels comfortable when the robot approaches?'
  },
  turn: {
    observes: 'Waits for the person to finish.',
    breaks: 'Begins speaking while the person is still talking.',
    question: 'How does the timing affect the person’s response?'
  },
  path: {
    observes: 'Pauses outside the walking path.',
    breaks: 'Moves into the person’s path.',
    question: 'Who yields when their routes cross?'
  }
};

function updateScene() {
  const scene = sceneControl.querySelector(':checked').value;
  const response = responseControl.querySelector(':checked').value;
  visual.dataset.scene = scene;
  visual.dataset.response = response;
  readout.querySelector('strong').textContent = scenes[scene][response];
  readout.querySelector('span').textContent = scenes[scene].question;
}

sceneControl.addEventListener('change', updateScene);
responseControl.addEventListener('change', updateScene);
