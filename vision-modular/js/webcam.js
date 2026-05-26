let _webcam = null;

async function initWebcam(containerId, width = 200, height = 200) {
  const container = document.getElementById(containerId);
  if (!container) throw new Error(`Contenedor '${containerId}' no encontrado.`);

  // tmPose.Webcam para modelos de pose
  _webcam = new tmPose.Webcam(width, height, true);
  await _webcam.setup();
  await _webcam.play();
  container.innerHTML = '';
  container.appendChild(_webcam.canvas);
}

function updateWebcam() { if (_webcam) _webcam.update(); }
function getCanvas()    { return _webcam ? _webcam.canvas : null; }
function stopWebcam()   { if (_webcam) { _webcam.stop(); _webcam = null; } }
function isActive()     { return _webcam !== null; }