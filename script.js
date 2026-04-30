const clockEl = document.getElementById('clock');
const form = document.getElementById('alarm-form');
const timeInput = document.getElementById('time-input');
const statusEl = document.getElementById('status');
const stopBtn = document.getElementById('stop-btn');

let alarmTime = null;
let triggered = false;
let audioCtx = null;
let beepInterval = null;

function pad(n) { return String(n).padStart(2, '0'); }

function updateClock() {
  const now = new Date();
  const hh = pad(now.getHours());
  const mm = pad(now.getMinutes());
  const ss = pad(now.getSeconds());
  clockEl.textContent = `${hh}:${mm}:${ss}`;

  if (alarmTime && !triggered && `${hh}:${mm}` === alarmTime) {
    triggerAlarm();
  }
}

function triggerAlarm() {
  triggered = true;
  statusEl.textContent = '⏰ アラーム鳴動中';
  statusEl.classList.add('active');
  stopBtn.classList.remove('hidden');
  startBeep();
}

function startBeep() {
  try {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const beep = () => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.frequency.value = 880;
      osc.type = 'sine';
      gain.gain.value = 0.3;
      osc.connect(gain).connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.3);
    };
    beep();
    beepInterval = setInterval(beep, 600);
  } catch (e) {}
}

function stopAlarm() {
  if (beepInterval) clearInterval(beepInterval);
  if (audioCtx) audioCtx.close();
  alarmTime = null;
  triggered = false;
  statusEl.textContent = 'アラーム未設定';
  statusEl.classList.remove('active');
  stopBtn.classList.add('hidden');
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  alarmTime = timeInput.value;
  triggered = false;
  statusEl.textContent = `⏰ ${alarmTime} にセット済み`;
  statusEl.classList.remove('active');
  stopBtn.classList.add('hidden');
});

stopBtn.addEventListener('click', stopAlarm);

setInterval(updateClock, 1000);
updateClock();
