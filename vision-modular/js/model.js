const MODEL_URL = 'https://teachablemachine.withgoogle.com/models/ml-yjObhl/';

let _model = null;

async function loadModel() {
  if (_model) return;
  _model = await tmPose.load(MODEL_URL + 'model.json', MODEL_URL + 'metadata.json');
}

async function predict(canvas) {
  if (!_model) throw new Error('Modelo no cargado.');
  const { posenetOutput } = await _model.estimatePose(canvas);
  const predictions = await _model.predict(posenetOutput);
  return predictions.sort((a, b) => b.probability - a.probability);
}

function getClassLabels()  { return _model ? _model.getClassLabels() : []; }
function getTotalClasses() { return _model ? _model.getTotalClasses() : 0; }
function isLoaded()        { return _model !== null; }