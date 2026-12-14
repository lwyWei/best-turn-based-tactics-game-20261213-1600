// sound-synth.js — synthesized sound, no external files.
let audioContext = null;
export function playTone(freq, seconds = 0.12, type = 'triangle', gainValue = 0.05) {
  try {
    audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioContext.createOscillator(), gain = audioContext.createGain();
    osc.type = type; osc.frequency.value = freq;
    gain.gain.setValueAtTime(gainValue, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + seconds);
    osc.connect(gain).connect(audioContext.destination); osc.start(); osc.stop(audioContext.currentTime + seconds);
  } catch { /* sound is optional */ }
}
export const soundMove = () => playTone(330, 0.08);
export const soundHit = () => { playTone(140, 0.16, 'sawtooth', 0.06); playTone(90, 0.2, 'square', 0.04); };
export const soundMiss = () => playTone(520, 0.1, 'sine', 0.03);
export const soundVictory = () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => playTone(f, 0.22), i * 130));
