let isRunning   = false;
let modelLoaded = false;

window.addEventListener('auth:login', async (e) => {
  const { role } = e.detail;
  showRole(role);
  if (role === 'admin') { enableVoice(); setVoicePanelVisible(true); }
  else                  { disableVoice(); setVoicePanelVisible(false); }
  await startVisionSystem();
});

window.addEventListener('auth:logout', () => {
  isRunning = false;
  stopWebcam(); disableVoice(); resetVoiceState(); resetCameraUI();
  setStatus('idle', 'Sistema detenido.');
});

async function startVisionSystem() {
  try {
    if (!modelLoaded) {
      setStatus('loading', 'Cargando modelo...');
      await loadModel();
      modelLoaded = true;
      buildClassRows(getClassLabels());
    }
    setStatus('loading', 'Solicitando acceso a la cámara...');
    await initWebcam('webcamContainer', 200, 200);
    activateCameraUI();
    isRunning = true;
    setStatus('online', `Clasificando en tiempo real · ${getTotalClasses()} clases`);
    requestAnimationFrame(predictionLoop);
  } catch (err) {
    let msg = 'Error inesperado.';
    if (err.name === 'NotAllowedError')      msg = 'Permiso de cámara denegado.';
    else if (err.message?.includes('fetch')) msg = 'No se pudo cargar el modelo.';
    else if (err.message)                    msg = err.message;
    setStatus('error', msg);
    console.error('[App]', err);
  }
}

async function predictionLoop() {
  if (!isRunning) return;
  updateWebcam();
  const canvas = getCanvas();
  if (canvas) {
    try {
      const predictions = await predict(canvas);
      renderPredictions(predictions);
      if (isVoiceEnabled() && predictions.length > 0) {
        const spoken = announceIfNeeded(
          predictions[0].className,
          predictions[0].probability,
          CONFIDENCE_THRESHOLD
        );
        if (spoken) updateVoiceStatus(spoken);
      }
    } catch (e) {
      console.warn('[Loop]', e.message);
    }
  }
  tickFps();
  requestAnimationFrame(predictionLoop);
}