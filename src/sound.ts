// A slow, filtered gust of wind and a quiet open fifth. Created only on request.
function wind() {
  const ctx = new AudioContext();
  const output = ctx.createGain();
  output.gain.value = 0;
  output.connect(ctx.destination);

  const buffer = ctx.createBuffer(1, ctx.sampleRate * 6, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 520;
  source.connect(filter).connect(output);
  source.start();

  const breeze = ctx.createOscillator();
  breeze.frequency.value = 0.073;
  const depth = ctx.createGain();
  depth.gain.value = 260;
  breeze.connect(depth).connect(filter.frequency);
  breeze.start();

  for (const frequency of [146.83, 220, 220.14, 293.66]) {
    const tone = ctx.createOscillator();
    tone.frequency.value = frequency;
    const gain = ctx.createGain();
    gain.gain.value = 0.035;
    tone.connect(gain).connect(output);
    tone.start();
  }
  return { ctx, output };
}

export function setupAmbientSound() {
  if (!window.AudioContext) return;
  const button = document.querySelector<HTMLButtonElement>('#sound')!;
  const label = document.querySelector('#sound-state')!;
  button.hidden = false;
  let audio: ReturnType<typeof wind> | undefined;
  let timer: number;
  function toggle(on: boolean) {
    window.clearTimeout(timer);
    if (on) {
      audio ??= wind();
      audio.ctx.resume().catch(() => toggle(false));
    } else {
      timer = window.setTimeout(() => audio?.ctx.suspend(), 500);
    }
    if (audio) audio.output.gain.setTargetAtTime(on ? 0.3 : 0, audio.ctx.currentTime, on ? 0.6 : 0.07);
    label.textContent = on ? 'Sound on' : 'Sound off';
    button.setAttribute('aria-pressed', String(on));
  }
  button.addEventListener('click', () => toggle(button.getAttribute('aria-pressed') !== 'true'));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && audio) toggle(false);
  });
}
