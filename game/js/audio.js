// Audio: tiny WebAudio blips made in code — no sound files, no network.

let ctx = null;
function ensureCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  return ctx;
}
function blip(freq, dur, type, gainValue) {
  const ac = ensureCtx();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type || 'sine';
  osc.frequency.value = freq;
  gain.gain.value = gainValue || 0.06;
  gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
  osc.connect(gain); gain.connect(ac.destination);
  osc.start(); osc.stop(ac.currentTime + dur);
}
export function clickSound() { blip(660, 0.08, 'triangle', 0.05); }
export function pickupSound() { blip(520, 0.1, 'sine', 0.06); setTimeout(() => blip(780, 0.12, 'sine', 0.06), 70); }
export function successSound() { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => blip(f, 0.22, 'triangle', 0.07), i * 110)); }
export function thudSound() { blip(140, 0.16, 'square', 0.05); }
