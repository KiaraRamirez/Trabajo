const CONFIDENCE_THRESHOLD = 0.85;
let frameCount = 0, lastFpsUpdate = 0;

function setStatus(state, message) {
  const colors = { idle:'var(--muted)', loading:'var(--yellow)', online:'var(--green)', error:'var(--red)' };
  document.getElementById('statusDot').className = `status-dot ${state !== 'idle' ? state : ''}`;
  const t = document.getElementById('statusText');
  t.textContent = message;
  t.style.color = colors[state] || colors.idle;
}

function tickFps() {
  frameCount++;
  const now = performance.now();
  if (now - lastFpsUpdate >= 1000) {
    document.getElementById('fpsTag').textContent = `${frameCount} FPS`;
    frameCount = 0; lastFpsUpdate = now;
  }
}

function showRole(role) {
  const labels = { visitor:'Visitante', admin:'Administrador' };
  const badge = document.getElementById('roleBadge');
  badge.textContent = labels[role] || role;
  badge.className = `role-badge ${role}`;
  document.getElementById('headerSub').textContent = role === 'admin'
    ? 'Acceso completo · Voz habilitada'
    : 'Acceso visitante · Voz desactivada';
}

function activateCameraUI() {
  document.getElementById('camPlaceholder').style.display = 'none';
  document.getElementById('scanBar').classList.add('active');
}

function resetCameraUI() {
  document.getElementById('camPlaceholder').style.display = 'flex';
  document.getElementById('scanBar').classList.remove('active');
  document.getElementById('webcamContainer').innerHTML = '';
}

function buildClassRows(classLabels) {
  const list = document.getElementById('classesList');
  list.innerHTML = '';
  classLabels.forEach((name, idx) => {
    const row = document.createElement('div');
    row.className = 'class-row';
    row.innerHTML = `
      <div class="class-row-header">
        <span class="class-name">${name}</span>
        <span class="class-pct-label" id="classPct_${idx}">0.00%</span>
      </div>
      <div class="class-track">
        <div class="class-bar" id="classBar_${idx}" style="width:0%"></div>
      </div>`;
    list.appendChild(row);
  });
}

function renderPredictions(predictions) {
  if (!predictions?.length) return;
  const best    = predictions[0];
  const bestPct = (best.probability * 100).toFixed(2);

  document.getElementById('dominantBar').style.width = `${bestPct}%`;
  document.getElementById('dominantPct').textContent = `${bestPct}%`;

  if (best.probability >= CONFIDENCE_THRESHOLD) {
    document.getElementById('dominantClass').textContent = best.className;
    document.getElementById('dominantClass').style.color = 'var(--accent)';
    document.getElementById('dominantPct').style.color   = 'var(--green)';
  } else {
    document.getElementById('dominantClass').textContent = 'Confianza insuficiente';
    document.getElementById('dominantClass').style.color = 'var(--muted)';
    document.getElementById('dominantPct').style.color   = 'var(--yellow)';
  }

  predictions.forEach((pred, idx) => {
    const pct   = (pred.probability * 100).toFixed(2);
    const pctEl = document.getElementById(`classPct_${idx}`);
    const barEl = document.getElementById(`classBar_${idx}`);
    if (!pctEl || !barEl) return;
    pctEl.textContent = `${pct}%`;
    barEl.style.width = `${pct}%`;
    barEl.className = `class-bar ${idx === 0 ? 'top' : pred.probability < 0.1 ? 'low' : ''}`;
  });
}

function setVoicePanelVisible(v) {
  document.getElementById('voicePanel').style.display = v ? 'block' : 'none';
}

function updateVoiceStatus(text) {
  document.getElementById('voiceLast').textContent = `🔊 "${text}"`;
}