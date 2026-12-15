const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const zh = document.documentElement.lang.startsWith('zh');
const dwellMs = 5600;

function installPlayer(demo: HTMLElement) {
  const choices = [...demo.querySelectorAll<HTMLButtonElement>('[data-choice]')];
  const play = demo.querySelector<HTMLButtonElement>('[data-playback]')!;
  const dialog = demo.querySelector('dialog')!;
  const frame = demo.querySelector<HTMLElement>('[data-frame]')!;
  const screen = frame.parentElement!;
  const large = dialog.querySelector<HTMLElement>('.screen')!;
  const viewPlay = dialog.querySelector<HTMLButtonElement>('[data-view-play]')!;
  const track = demo.querySelector<HTMLElement>('.track i')!;
  const counter = demo.querySelector<HTMLElement>('[data-index]')!;
  const heading = dialog.querySelector('strong')!;
  const key = (i:number) => choices[i].dataset.choice!;
  let stage: ReturnType<typeof import('./stage').createStage> | undefined;
  let step = 0;
  let requested = 0;
  let running = !reduced.matches;
  let visible = false;

  // One clock for the progress bar and the player. Adjacent demos have
  // different reading times so that their panels don't change in lockstep.
  const duration = demo.dataset.studio === 'wechat' ? 6500 : dwellMs;
  const progress = track.animate([], {duration, fill:'both'});
  progress.pause();
  function resetClock() {
    const effect = progress.effect as KeyframeEffect;
    effect.setKeyframes([step,step+1].map(i => ({
      transform:'scaleX(' + i/choices.length + ')'
    })));
    progress.currentTime = 0;
  }
  function sync() {
    play.textContent = viewPlay.textContent = running ? (zh?'暂停':'Pause') : (zh?'播放':'Play');
    const active = running && !document.hidden && (dialog.open || (visible && !document.querySelector('dialog[open]')));
    if (active) progress.play();
    else progress.pause();
  }
  async function select(index:number) {
    progress.pause();
    const next = (index + choices.length) % choices.length;
    const request = ++requested;
    if (!stage) {
      const {createStage} = await import('./stage');
      if (request !== requested) return;
      stage = createStage(frame, key(0), zh);
    }
    step = next;
    stage(key(step), reduced.matches);
    choices.forEach((button,i) => button.setAttribute('aria-pressed', String(i === step)));
    heading.textContent = choices[step].textContent;
    counter.textContent = (step+1)+' / '+choices.length;
    resetClock();
    sync();
  }
  progress.onfinish = () => { if (running) void select(step+1) };
  choices.forEach((button,i) => button.onclick = () => void select(i));
  play.onclick = viewPlay.onclick = () => {
    running = !running;
    sync();
  };

  // Move the same stage. Never re-render, recenter or scroll on each step.
  function open() {
    if (dialog.open) return;
    heading.textContent = choices[step].textContent;
    large.append(frame);
    dialog.showModal();
    document.dispatchEvent(new Event('tour-dialog-change'));
  }
  frame.onclick = open;
  demo.querySelector('[data-tour-expand]')!.addEventListener('click', open);
  dialog.querySelector('[data-close]')!.addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-prev]')!.addEventListener('click', () => select(step-1));
  dialog.querySelector('[data-next]')!.addEventListener('click', () => select(step+1));
  dialog.onkeydown = e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      void select(step+(e.key === 'ArrowRight'?1:-1));
    }
  };
  dialog.onclick = e => { if (e.target === dialog) dialog.close() };
  dialog.onclose = () => {
    screen.append(frame);
    document.dispatchEvent(new Event('tour-dialog-change'));
  };
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && entry.intersectionRatio >= .25;
    sync();
  }, {threshold:.25}).observe(screen);
  document.addEventListener('tour-dialog-change',sync);
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change', () => {running = !reduced.matches;sync()});
  resetClock();
  sync();
}

export function installTours() {
  document.querySelectorAll<HTMLElement>('[data-studio]').forEach(installPlayer);
}
