let _voiceEnabled  = false;
let _lastAnnounced = '';
let _lastTime      = 0;
const VOICE_COOLDOWN = 3000;

// Desbloquear síntesis de voz con interacción del usuario
function unlockVoice() {
  const u = new SpeechSynthesisUtterance('');
  speechSynthesis.speak(u);
}

function enableVoice() {
  _voiceEnabled = true;
  unlockVoice();
}

function disableVoice()    { _voiceEnabled = false; }
function isVoiceEnabled()  { return _voiceEnabled; }
function resetVoiceState() { _lastAnnounced = ''; _lastTime = 0; }

function announceIfNeeded(className, probability, threshold) {
  if (!_voiceEnabled) return null;
  if (probability < threshold) return null;
  const now = Date.now();
  if (className === _lastAnnounced && now - _lastTime < VOICE_COOLDOWN) return null;
  _lastAnnounced = className;
  _lastTime = now;

  // Cancelar cualquier voz anterior y hablar
  speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(className);
  utter.lang  = 'es-ES';
  utter.rate  = 1;
  utter.pitch = 1;

  // Esperar voces cargadas
  const speak = () => {
    const voices = speechSynthesis.getVoices();
    const esVoz  = voices.find(v => v.lang.startsWith('es'));
    if (esVoz) utter.voice = esVoz;
    speechSynthesis.speak(utter);
  };

  if (speechSynthesis.getVoices().length > 0) {
    speak();
  } else {
    speechSynthesis.addEventListener('voiceschanged', speak, { once: true });
  }

  return className;
}