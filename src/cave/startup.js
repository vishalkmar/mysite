// Keep the supplied standalone scene isolated from the site's styles and router.
// Run once per document load, so internal navigation never restarts the intro.
export function mountCaveIntro(onReady) {
  const shell = document.getElementById('cave-intro');
  if (!document.documentElement.classList.contains('cave-intro-active')) {
    shell?.remove();
    return;
  }
  const root = document.getElementById('root');
  root.inert = true;
  // Resolves when the website may render: when the intro ends, or earlier on
  // phones, as soon as the cave's portal exit starts (the site stays hidden
  // and inert until finish()), so it is ready the moment the cave ends.
  let resolveIntro;
  const completed = new Promise(resolve => { resolveIntro = resolve; });
  const previousRestoration = history.scrollRestoration;
  history.scrollRestoration = 'manual';
  const frame = document.createElement('iframe');
  frame.title = 'NexaTech guided cave tour';
  frame.allow = 'autoplay';
  frame.src = '/cave/index.html';
  shell.prepend(frame);
  const skip = shell.querySelector('button');
  function finish() {
    window.removeEventListener('message', onMessage);
    window.removeEventListener('keydown', onKey);
    frame.contentWindow?.postMessage({ type: 'nexa:cave-stop' }, location.origin);
    shell.remove();
    root.inert = false;
    document.documentElement.classList.remove('cave-intro-active');
    history.scrollRestoration = previousRestoration;
    window.scrollTo({ top: 0, behavior: 'instant' });
    root.tabIndex = -1;
    root.focus({ preventScroll: true });
    resolveIntro();
  }
  function onMessage(event) {
    if (event.origin !== location.origin || event.source !== frame.contentWindow) return;
    if (event.data?.type === 'nexa:cave-ready') onReady?.();
    if (event.data?.type === 'nexa:cave-exiting') resolveIntro();
    if (event.data?.type === 'nexa:cave-complete') finish();
  }
  function onKey(event) { if (event.key === 'Escape') finish(); }
  skip.addEventListener('click', finish, { once: true });
  window.addEventListener('message', onMessage);
  window.addEventListener('keydown', onKey);
  frame.addEventListener('load', () => frame.focus(), { once: true });
  return completed;
}
