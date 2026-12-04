import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// Reuse the same optimized Mei model and authored animations as the cave intro.
export function createAboutCharacter(host, { getChapter, onStatus }) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch {
    onStatus('error');
    return { dispose() {}, wave() {}, pause() {} };
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, .1, 30);
  camera.position.set(.2, 2.38, 3);
  camera.lookAt(.2, 2.3, 0);
  scene.add(new THREE.HemisphereLight(0xe7f6ff, 0x46506c, 2.5));
  for (const [color, intensity, x, y, z] of [[0xfff4e8, 3.5, 3, 5, 5], [0x79dfff, 2, -3, 3, 2], [0x9ba6ff, 3, 1, 4, -3]]) {
    const light = new THREE.DirectionalLight(color, intensity);
    light.position.set(x, y, z);
    scene.add(light);
  }
  const avatar = new THREE.Group();
  scene.add(avatar);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(pointer: fine)');
  const abort = new AbortController();
  const listen = (target, name, handler, options = {}) => target.addEventListener(name, handler, { ...options, signal: abort.signal });
  let disposed = false, visible = true, paused = false, loaded = false, frame = 0;
  let mixer, model, activeAction, time = 0, last = performance.now(), waveUntil = 4.5;
  let scrollY = window.scrollY, scrollAt = -Infinity, direction = 1, pointerX = 0;
  const actions = {}, bones = {}, faces = [];
  const shots = [
    // Opening: a big waist-up greeting that fills the hero (hand stays in frame while waving).
    { distance: 2.55, focus: 2.42, turn: 0, motion: 'talk', framing: 'hero-close-up' },
    { distance: 3.25, focus: 2.12, turn: -.18, motion: 'confident', framing: 'half-body' },
    { distance: 8.2, focus: 1.4, turn: -.3, motion: 'think', framing: 'wide' },
    { distance: 4.7, focus: 1.83, turn: .15, motion: 'cheer', framing: 'three-quarter' },
  ];
  let currentChapter = 0, chapterSince = 0, focusY = 2.42, nextWaveAt = 9;

  function release(root) {
    const geometries = new Set(), materials = new Set(), textures = new Set(), skeletons = new Set();
    root.traverse(node => {
      if (node.geometry) geometries.add(node.geometry);
      if (node.skeleton) skeletons.add(node.skeleton);
      for (const material of node.material ? (Array.isArray(node.material) ? node.material : [node.material]) : []) {
        materials.add(material);
        for (const value of Object.values(material)) if (value?.isTexture) textures.add(value);
      }
    });
    textures.forEach(texture => texture.dispose());
    materials.forEach(material => material.dispose());
    geometries.forEach(geometry => geometry.dispose());
    skeletons.forEach(skeleton => skeleton.dispose());
  }
  function play(name) {
    const next = actions[name] || actions.idle;
    if (!next || next === activeAction) return;
    activeAction?.fadeOut(.35);
    next.reset().setEffectiveWeight(1).fadeIn(.35).play();
    activeAction = next;
    host.dataset.motion = next.getClip().name.toLowerCase();
  }
  function render(dt = 0) {
    if (loaded) {
      const still = reduced.matches || paused;
      const chapter = getChapter();
      if (chapter !== currentChapter) {
        currentChapter = chapter;
        chapterSince = time;
        waveUntil = 0;
      }
      const shot = shots[chapter] || shots[0];
      // In the opening, Mei keeps saying hi every few seconds.
      if (chapter === 0 && !still && time >= nextWaveAt) { waveUntil = time + 4.5; nextWaveAt = time + 11; actions.wave?.reset(); }
      const moving = !still && performance.now() - scrollAt < 180;
      const waving = !still && time < waveUntil;
      const celebrating = chapter === 3 && time - chapterSince < (actions.cheer?.getClip().duration || 8);
      const motion = chapter === 3 && !celebrating ? 'idle' : shot.motion;
      // Mei stays in place in the hero (no walking when the page scrolls).
      play(still ? 'idle' : waving ? 'wave' : motion);
      if (!paused) mixer.update(dt);
      const turn = still ? shot.turn : waving ? -.08 : shot.turn + pointerX * .09 + (moving ? direction * .12 : 0);
      avatar.rotation.y = THREE.MathUtils.damp(avatar.rotation.y, turn, 5, dt || 1);
      avatar.position.y = THREE.MathUtils.damp(avatar.position.y, still ? 0 : moving ? -direction * .09 : Math.sin(time * 1.4) * .012, 5, dt || 1);
      // The opening stays a large waist-up greeting, including while waving.
      // Other chapters can widen temporarily when the visitor replays the wave.
      const widenWave = waving && chapter !== 0;
      const distance = widenWave ? 6.3 : shot.distance;
      // Phones: lower the focus so Mei fills the tall hero instead of sitting in its lower half.
      const targetFocus = widenWave ? 1.48 : chapter === 0 && camera.aspect < .8 ? 2.02 : shot.focus;
      // Narrow (phone) screens: step back so the waving hand stays in frame.
      const aspectCorrection = Math.max(1, (chapter === 0 ? 1.12 : .68) / camera.aspect);
      const blend = still ? 1 : 1 - Math.exp(-4 * (dt || .016));
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, distance * aspectCorrection, blend);
      focusY = THREE.MathUtils.lerp(focusY, targetFocus, blend);
      camera.position.y = focusY + .08;
      // Re-centre the hero: the rig's resting pose sits slightly right of the model origin.
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, chapter === 0 ? .14 : 0, blend);
      camera.lookAt(camera.position.x, focusY, 0);
      host.dataset.framing = widenWave ? 'full-body' : shot.framing;
      host.dataset.distance = camera.position.z.toFixed(2);
      for (const mesh of faces) {
        const blink = !still && time % 4.8 < .16 ? Math.sin(time % 4.8 / .16 * Math.PI) : 0;
        for (const [name, value] of Object.entries({ mouthSmileLeft: .38, mouthSmileRight: .38, eyeBlinkLeft: blink, eyeBlinkRight: blink })) {
          const index = mesh.morphTargetDictionary[name];
          if (index !== undefined) mesh.morphTargetInfluences[index] = value;
        }
      }
      host.dataset.chapter = String(getChapter());
      host.dataset.direction = moving ? (direction > 0 ? 'down' : 'up') : 'rest';
    }
    renderer.render(scene, camera);
  }
  function tick(now) {
    frame = 0;
    if (disposed || !visible || document.hidden || paused || reduced.matches) return;
    if (now - last >= 1000 / 30) {
      const dt = Math.min((now - last) / 1000, .08);
      last = now;
      time += dt;
      render(dt);
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    frame = 0;
    if (disposed || !visible || document.hidden) return;
    last = performance.now();
    render();
    if (loaded && !paused && !reduced.matches) frame = requestAnimationFrame(tick);
  }
  function resize() {
    if (disposed || !host.clientWidth || !host.clientHeight) return;
    camera.aspect = host.clientWidth / host.clientHeight;
    // Preserve the whole body and the waving hand at narrow widths.
    camera.updateProjectionMatrix();
    renderer.setSize(host.clientWidth, host.clientHeight);
    sync();
  }
  const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
  visibility.observe(host);
  const sizes = new ResizeObserver(resize);
  sizes.observe(host);
  listen(window, 'scroll', () => {
    const delta = window.scrollY - scrollY;
    if (Math.abs(delta) > 1) { direction = Math.sign(delta); scrollAt = performance.now(); }
    scrollY = window.scrollY;
  }, { passive: true });
  listen(host, 'pointermove', event => {
    if (!finePointer.matches) return;
    const bounds = host.getBoundingClientRect();
    pointerX = THREE.MathUtils.clamp((event.clientX - bounds.left) / bounds.width * 2 - 1, -1, 1);
  }, { passive: true });
  listen(host, 'pointerleave', () => { pointerX = 0; });
  listen(document, 'visibilitychange', sync);
  listen(reduced, 'change', sync);
  listen(renderer.domElement, 'webglcontextlost', event => { event.preventDefault(); cancelAnimationFrame(frame); onStatus('error'); });
  resize();
  new GLTFLoader().load('/cave/mei-casual.glb', gltf => {
    if (disposed) { release(gltf.scene); return; }
    model = gltf.scene;
    avatar.add(model);
    model.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(model);
    const height = bounds.getSize(new THREE.Vector3()).y;
    if (!Number.isFinite(height) || height < .001) { onStatus('error'); return; }
    model.scale.multiplyScalar(2.8 / height);
    model.updateMatrixWorld(true);
    bounds.setFromObject(model);
    model.position.x -= (bounds.min.x + bounds.max.x) / 2;
    model.position.z -= (bounds.min.z + bounds.max.z) / 2;
    model.position.y -= bounds.min.y;
    model.traverse(node => {
      if (node.isBone) bones[node.name.replace(/[^a-z]/gi, '').replace(/^mixamorig/i, '')] = node;
      if (node.morphTargetDictionary) faces.push(node);
    });
    mixer = new THREE.AnimationMixer(model);
    for (const clip of gltf.animations) actions[clip.name.toLowerCase()] = mixer.clipAction(clip);
    loaded = true;
    // Animation-only GLB extracted from the supplied original file. Its node names
    // match the optimized rig, so no second character or textures are downloaded.
    new GLTFLoader().load('/cave/mei-about-motions.glb', motions => {
      if (disposed) return;
      for (const clip of motions.animations) actions[clip.name.toLowerCase()] = mixer.clipAction(clip);
      host.dataset.extraMotions = 'ready';
      sync();
    }, undefined, () => {
      // Keep the core model usable if the optional gesture asset is unavailable.
      if (!disposed) { host.dataset.extraMotions = 'unavailable'; sync(); }
    });
    play(reduced.matches ? 'idle' : 'wave');
    mixer.update(.01);
    onStatus('ready');
    sync();
  }, undefined, () => { if (!disposed) onStatus('error'); });

  return {
    refresh: sync,
    wave() { if (!reduced.matches && !paused) { waveUntil = time + 4.5; actions.wave?.reset(); sync(); } },
    pause(value) { paused = value; sync(); },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      abort.abort();
      visibility.disconnect();
      sizes.disconnect();
      mixer?.stopAllAction();
      if (model) mixer?.uncacheRoot(model);
      release(scene);
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
