export const GUIDE_CHARACTERS = [
  { id: 'mei-casual', name: 'Mei', voice: 'female' },
  { id: 'olivia-smart', name: 'Olivia', voice: 'female' },
  { id: 'arjun-smart', name: 'Arjun', voice: 'male' },
  { id: 'james-formal', name: 'James', voice: 'male' },
  { id: 'priya-casual', name: 'Priya', voice: 'female' },
];

let selected;
export function selectGuideCharacter() {
  // Select once per cave document, never on an animation frame or board change.
  if (selected) return selected;
  let index = 0;
  try {
    const saved = Number(window.localStorage.getItem('nexa:cave:next-guide'));
    if (Number.isInteger(saved) && saved >= 0 && saved < GUIDE_CHARACTERS.length) index = saved;
    window.localStorage.setItem('nexa:cave:next-guide', String((index + 1) % GUIDE_CHARACTERS.length));
  } catch {
    // Storage-restricted browsers still get a working guide and matching voice.
  }
  selected = GUIDE_CHARACTERS[index];
  return selected;
}

export function guideAudioUrl(character, stage) {
  // Preserve the existing female recordings exactly; male guides use David.
  return `/cave/audio/${character.voice === 'male' ? 'male/' : ''}stage-${stage}.wav`;
}
