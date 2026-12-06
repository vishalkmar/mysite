import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import narration from './narration.json';
import { selectGuideCharacter, guideAudioUrl } from './characters';

export function createGuide({ scene, camera, route, boards, reducedMotion }) {
  const character = selectGuideCharacter();
  const guide = new T.Group();
  const avatar = new T.Group();
  guide.add(avatar);
  scene.add(guide);
  guide.visible = false;
  for (const [color, intensity, x, y, z] of [[0xffffff, 45, 0, 3, 2], [0x99c9ff, 25, 1, 2, -2]]) {
    const light = new T.PointLight(color, intensity, 12, 2);
    light.position.set(x, y, z);
    guide.add(light);
  }
  const status = document.querySelector('#guide-status');
  const tourButton = document.querySelector('#tour');
  const voiceButton = document.querySelector('#voice');
  const caption = document.querySelector('#guide-caption');
  const audio = new Audio();
  audio.preload = 'auto';
  let ready = false, disposed = false, mixer, activeAction;
  let auto = !reducedMotion, voice = true, speaking = false, needsTap = false;
  let lastZ = null, direction = -1, currentStage = 0;
  let holdUntil = Infinity, nextStop = 1, autoPosition = scrollY;
  let gesture = 0, sideOffset = -.65, audioVersion = 0;
  let narrationBoard = -1, narrationStarted = false, boardEnteredAt = 0;
  let speechPending = false, pendingSince = 0, retryAt = 0, attempts = 0;
  const actions = {}, bones = {}, faces = [];
  const abort = new AbortController();
  const listen = (target, event, fn, options = {}) => target.addEventListener(event, fn, { ...options, signal: abort.signal });
  const updateControls = () => {
    tourButton.textContent = auto ? 'Pause tour' : 'Start guided tour';
    tourButton.setAttribute('aria-pressed', String(auto));
    voiceButton.textContent = needsTap ? 'Enable voice' : `Voice: ${voice ? 'on' : 'off'}`;
    voiceButton.setAttribute('aria-pressed', String(voice && !needsTap));
  };
  function stopSpeech() {
    audioVersion++;
    audio.pause();
    speaking = false;
    speechPending = false;
  }
  async function speakStage(stage) {
    if (!voice || disposed || document.hidden || stage !== narrationBoard) return;
    stopSpeech();
    const version = audioVersion;
    speechPending = true;
    pendingSince = performance.now();
    attempts++;
    audio.src = guideAudioUrl(character, stage);
    try {
      await audio.play();
      if (version !== audioVersion || disposed) return;
      speechPending = false;
      speaking = true;
      // A board counts as narrated only after playback actually starts.
      narrationStarted = true;
      needsTap = false;
      if (auto) holdUntil = Math.max(holdUntil, performance.now() + (Number.isFinite(audio.duration) ? audio.duration * 1000 : 9000) + 1000);
    } catch (error) {
      if (version !== audioVersion || disposed) return;
      speechPending = false;
      narrationStarted = false;
      retryAt = performance.now() + 1500;
      needsTap = error.name === 'NotAllowedError';
      if (!needsTap) status.textContent = 'Narration unavailable. Follow the captions.';
    }
    updateControls();
  }
  listen(audio, 'ended', () => { speaking = false; });
  listen(audio, 'error', () => {
    speaking = false;
    speechPending = false;
    narrationStarted = false;
    retryAt = performance.now() + 1500;
  });
  function pauseTour() { auto = false; updateControls(); }
  listen(tourButton, 'click', () => {
    auto = !auto;
    autoPosition = scrollY;
    nextStop = Math.min(7, Math.floor(scrollY / innerHeight) + 1);
    if (ready) holdUntil = performance.now() + 8500;
    if (auto && narrationBoard >= 0) speakStage(narrationBoard);
    updateControls();
  });
  listen(voiceButton, 'click', () => {
    voice = needsTap || !voice;
    needsTap = false;
    if (voice && narrationBoard >= 0) speakStage(narrationBoard); else stopSpeech();
    updateControls();
  });
  listen(window, 'pointerdown', event => {
    if (needsTap && voice && narrationBoard >= 0 && !event.target.closest('#guide-controls')) speakStage(narrationBoard);
  });
  listen(window, 'wheel', pauseTour, { passive: true });
  listen(window, 'touchstart', event => {
    if (!event.target.closest('#guide-controls')) pauseTour();
  }, { passive: true });
  listen(window, 'keydown', event => {
    if (needsTap && voice && narrationBoard >= 0 && ['Enter', ' '].includes(event.key)) speakStage(narrationBoard);
    if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) pauseTour();
  });
  listen(document.querySelector('nav'), 'click', pauseTour);
  listen(document.querySelector('header'), 'click', pauseTour);
  listen(document, 'visibilitychange', () => {
    if (document.hidden) {
      pauseTour();
      stopSpeech();
      // Returning to the tab should replay an interrupted explanation.
      narrationStarted = false;
      attempts = 0;
    }
  });
  listen(window, 'resize', () => {
    autoPosition = scrollY;
    nextStop = Math.min(7, Math.floor(scrollY / innerHeight) + 1);
  });
  function playMove(name) {
    const next = actions[name] || actions.idle;
    if (!next || activeAction === next) return;
    next.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).fadeIn(.4).play();
    activeAction?.fadeOut(.4);
    activeAction = next;
  }
  new GLTFLoader().load(`/cave/${character.id}.glb`, gltf => {
    if (disposed) return;
    const model = gltf.scene;
    avatar.add(model);
    model.updateMatrixWorld(true);
    const bounds = new T.Box3().setFromObject(model);
    const height = bounds.getSize(new T.Vector3()).y;
    if (!Number.isFinite(height) || height < .001) { status.textContent = 'Guide unavailable. You can still explore the cave.'; holdUntil = 0; return; }
    model.scale.multiplyScalar((2.35 * 1.2) / height);
    model.updateMatrixWorld(true);
    bounds.setFromObject(model);
    model.position.x -= (bounds.min.x + bounds.max.x) / 2;
    model.position.z -= (bounds.min.z + bounds.max.z) / 2;
    model.position.y -= bounds.min.y;
    model.traverse(node => {
      if (node.isBone) bones[node.name.replace(/[^a-z]/gi, '').replace(/^mixamorig/i, '')] = node;
      if (node.morphTargetDictionary) faces.push(node);
    });
    mixer = new T.AnimationMixer(model);
    for (const clip of gltf.animations) actions[clip.name.toLowerCase()] = mixer.clipAction(clip);
    playMove('idle');
    ready = true;
    holdUntil = performance.now() + 8500;
    status.textContent = `${character.name} · Your lab guide`;
    if (window.parent !== window) window.parent.postMessage({ type: 'nexa:cave-ready' }, location.origin);
  }, event => {
    if (!disposed) status.textContent = event.total ? `Loading ${character.name}… ${Math.round(event.loaded / event.total * 100)}%` : `Loading ${character.name}…`;
  }, () => {
    if (disposed) return;
    status.textContent = 'Guide unavailable. You can still explore the cave.';
    holdUntil = 0;
  });
  updateControls();

  // Aim using world-space child directions; this also works with the model's
  // nonstandard bone axes. Blend over its own Talk animation, never a T-pose.
  function aimBone(bone, child, target, amount) {
    if (!bone || !child || amount < .001) return;
    guide.updateMatrixWorld(true);
    const origin = bone.getWorldPosition(new T.Vector3());
    const current = child.getWorldPosition(new T.Vector3()).sub(origin).normalize();
    const desired = target.clone().sub(origin).normalize();
    const rotation = new T.Quaternion().setFromUnitVectors(current, desired)
      .multiply(bone.getWorldQuaternion(new T.Quaternion()));
    const local = bone.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(rotation);
    bone.quaternion.slerp(local, amount);
  }
  function presentBoard(index, amount, time) {
    const board = boards[index].getWorldPosition(new T.Vector3());
    const local = guide.worldToLocal(board.clone());
    const handSide = local.x > 0 ? 'Left' : 'Right';
    const arm = bones[`${handSide}Arm`], forearm = bones[`${handSide}ForeArm`], hand = bones[`${handSide}Hand`];
    if (!arm || !forearm || !hand) return;
    const shoulder = arm.getWorldPosition(new T.Vector3());
    const elbowTarget = shoulder.clone().add(board.clone().sub(shoulder).normalize().multiplyScalar(.6));
    elbowTarget.y -= .22;
    aimBone(arm, forearm, elbowTarget, amount * .9);
    const handTarget = board.clone();
    handTarget.y += Math.sin(time * 1.7) * .14;
    aimBone(forearm, hand, handTarget, amount * .95);
  }
  function expression(time) {
    const mouth = speaking ? .12 + Math.abs(Math.sin(time * 10) * Math.sin(time * 17)) * .28 : 0;
    const blink = time % 4.7 < .14 ? Math.sin((time % 4.7) / .14 * Math.PI) : 0;
    for (const mesh of faces) {
      for (const [name, value] of Object.entries({ mouthSmileLeft: .42, mouthSmileRight: .42, cheekSquintLeft: .12, cheekSquintRight: .12, jawOpen: mouth, eyeBlinkLeft: blink, eyeBlinkRight: blink })) {
        const index = mesh.morphTargetDictionary[name];
        if (index !== undefined) mesh.morphTargetInfluences[index] = value;
      }
    }
  }
  function frame(z, nearest, focus, time, dt, exitProgress) {
    if (disposed || document.hidden) return;
    const now = performance.now();
    const velocity = lastZ === null ? 0 : (z - lastZ) / Math.max(dt, .001);
    lastZ = z;
    const moving = Math.abs(velocity) > .35;
    if (moving) direction = Math.sign(velocity);
    currentStage = nearest;

    // Each board is 32 route units apart. Enter a generous nearby zone and
    // leave a wider one: small scrolls must not cancel or restart a sentence.
    let nearbyBoard = -1;
    if (ready && exitProgress < .1) {
      if (narrationBoard >= 0 && Math.abs(z + narrationBoard * 32) < 16) nearbyBoard = narrationBoard;
      else if (Math.abs(z + nearest * 32) <= 12.8) nearbyBoard = nearest;
    }
    if (nearbyBoard !== narrationBoard) {
      stopSpeech();
      narrationBoard = nearbyBoard;
      narrationStarted = false;
      boardEnteredAt = now;
      attempts = 0;
      retryAt = 0;
      caption.textContent = nearbyBoard >= 0 ? narration[nearbyBoard] : '';
    }
    if (speechPending && now - pendingSince > 15000) {
      stopSpeech();
      narrationStarted = false;
      retryAt = now + 1500;
    }
    // Manual scrolling can continue inside the board zone. In the automatic
    // tour, wait for its planned stop so the camera frames the board first.
    if (narrationBoard >= 0 && !narrationStarted && !speechPending && !needsTap && voice && attempts < 3 && now >= retryAt && now - boardEnteredAt > 450 && (!auto || !moving)) {
      speakStage(narrationBoard);
    }
    if (auto && now > holdUntil && !speaking && !speechPending) {
      const end = document.querySelector('#exit-welcome').offsetTop;
      const destination = nextStop <= 6 ? nextStop * innerHeight : end;
      // After the last board, phones run the portal exit faster.
      const speed = nextStop > 6 && innerWidth <= 700 ? 1.1 : .42;
      autoPosition = Math.min(destination, autoPosition + dt * innerHeight * speed);
      window.scrollTo({ top: autoPosition, behavior: 'instant' });
      if (autoPosition >= destination && nextStop <= 6) {
        nextStop++;
        holdUntil = now + 9500;
      }
    }
    if (!ready) return;
    guide.visible = exitProgress < .6;
    const side = nearest === 0 ? 1 : nearest % 2 === 0 ? -1 : 1;
    sideOffset = T.MathUtils.damp(sideOffset, (innerWidth < 600 ? side : -side) * .65, 4, dt);
    const gz = z - 4.8;
    guide.position.copy(route(sideOffset, -1.22, gz));
    const travel = route(sideOffset, -1.22, gz + direction).sub(guide.position);
    const toCamera = camera.position.clone().sub(guide.position).normalize();
    const toBoard = boards[nearest].position.clone().sub(guide.position).normalize();
    const presentation = toCamera.multiplyScalar(.8).addScaledVector(toBoard, .2);
    const target = moving ? Math.atan2(travel.x, travel.z) : Math.atan2(presentation.x, presentation.z);
    const difference = Math.atan2(Math.sin(target - guide.rotation.y), Math.cos(target - guide.rotation.y));
    guide.rotation.y += difference * (1 - Math.exp(-9 * dt));
    playMove(moving && Math.abs(difference) < .8 ? 'walk' : moving ? 'idle' : nearest === 0 ? 'wave' : 'talk');
    mixer.update(dt);
    gesture = T.MathUtils.damp(gesture, !moving && nearest > 0 && narrationBoard === nearest ? 1 : 0, 5, dt);
    presentBoard(currentStage, gesture, time);
    expression(time);
    // Useful for accessibility/debugging without exposing the model or scene globally.
    guide.userData.direction = direction;
    document.body.dataset.guideMotion = moving ? (direction > 0 ? 'returning' : 'forward') : 'presenting';
  }
  function dispose() {
    disposed = true;
    stopSpeech();
    audio.removeAttribute('src');
    audio.load();
    abort.abort();
    mixer?.stopAllAction();
  }
  return { frame, dispose };
}
