// Keep the original download intact; emit a compact, self-contained tour model.
// node scripts/prepare-cave-character.mjs input.glb public/cave/name.glb
import fs from 'node:fs/promises';
import sharp from 'sharp';

const [input, output] = process.argv.slice(2);
if (!input || !output || input === output) throw new Error('Provide distinct input and output GLB paths');
const source = await fs.readFile(input);
if (source.readUInt32LE(0) !== 0x46546c67 || source.readUInt32LE(4) !== 2) throw new Error('Expected GLB v2');
const jsonLength = source.readUInt32LE(12);
const gltf = JSON.parse(source.subarray(20, 20 + jsonLength).toString());
const binary = source.subarray(28 + jsonLength);
gltf.animations = gltf.animations.filter(clip => ['Idle', 'Walk', 'Wave', 'Talk'].includes(clip.name));
if (gltf.animations.length !== 4) throw new Error('Missing required tour animations');

// Retain every vertex and skin, plus the seven expressions used by the tour.
// The avatar editor's hair tips are metadata, not rendered geometry.
for (const node of gltf.nodes) if (node.extras) delete node.extras.tips;
const expressions = new Set(['mouthSmileLeft', 'mouthSmileRight', 'cheekSquintLeft', 'cheekSquintRight', 'jawOpen', 'eyeBlinkLeft', 'eyeBlinkRight']);
if (gltf.animations.some(clip => clip.channels.some(channel => channel.target.path === 'weights'))) throw new Error('Morph animation needs remapping before trimming expressions');
for (const [meshIndex, mesh] of gltf.meshes.entries()) {
  const names = mesh.extras?.targetNames;
  if (!names) continue;
  const keep = names.flatMap((name, index) => expressions.has(name) ? [index] : []);
  for (const primitive of mesh.primitives) if (primitive.targets) primitive.targets = keep.map(index => primitive.targets[index]);
  if (mesh.weights) mesh.weights = keep.map(index => mesh.weights[index]);
  mesh.extras.targetNames = keep.map(index => names[index]);
  for (const node of gltf.nodes.filter(node => node.mesh === meshIndex)) {
    if (node.weights) node.weights = keep.map(index => node.weights[index]);
    if (node.extras?.targetNames) node.extras.targetNames = mesh.extras.targetNames;
  }
}
const accessors = [], accessorMap = new Map();
function keepAccessor(index) {
  if (!accessorMap.has(index)) {
    accessorMap.set(index, accessors.length);
    accessors.push(gltf.accessors[index]);
  }
  return accessorMap.get(index);
}
function remapAttributes(attributes) {
  for (const key of Object.keys(attributes)) attributes[key] = keepAccessor(attributes[key]);
}
for (const mesh of gltf.meshes) for (const primitive of mesh.primitives) {
  remapAttributes(primitive.attributes);
  if (primitive.indices !== undefined) primitive.indices = keepAccessor(primitive.indices);
  for (const target of primitive.targets || []) remapAttributes(target);
}
for (const skin of gltf.skins || []) if (skin.inverseBindMatrices !== undefined) skin.inverseBindMatrices = keepAccessor(skin.inverseBindMatrices);
for (const clip of gltf.animations) for (const sampler of clip.samplers) {
  sampler.input = keepAccessor(sampler.input);
  sampler.output = keepAccessor(sampler.output);
}
gltf.accessors = accessors;
const views = [], chunks = [], viewMap = new Map();
let length = 0;
function append(data, properties = {}) {
  const index = views.length;
  views.push({ ...properties, buffer: 0, byteOffset: length, byteLength: data.length });
  const padded = Buffer.alloc(Math.ceil(data.length / 4) * 4);
  data.copy(padded);
  chunks.push(padded);
  length += padded.length;
  return index;
}
function keepView(index) {
  if (!viewMap.has(index)) {
    const view = gltf.bufferViews[index];
    if (view.buffer !== 0) throw new Error('Expected embedded buffer');
    viewMap.set(index, append(binary.subarray(view.byteOffset || 0, (view.byteOffset || 0) + view.byteLength), view));
  }
  return viewMap.get(index);
}
for (const accessor of accessors) {
  if (accessor.bufferView !== undefined) accessor.bufferView = keepView(accessor.bufferView);
  if (accessor.sparse) for (const part of [accessor.sparse.indices, accessor.sparse.values]) part.bufferView = keepView(part.bufferView);
}
const imageMap = new Map();
for (const image of gltf.images || []) {
  const view = gltf.bufferViews[image.bufferView];
  const data = binary.subarray(view.byteOffset || 0, (view.byteOffset || 0) + view.byteLength);
  const optimized = await sharp(data).resize({ width: 1024, height: 1024, fit: 'inside', withoutEnlargement: true }).webp({ quality: 85, alphaQuality: 100, effort: 6 }).toBuffer();
  // Several supplied materials embed the exact same texture more than once.
  const key = optimized.toString('base64');
  if (!imageMap.has(key)) imageMap.set(key, append(optimized));
  image.bufferView = imageMap.get(key);
  image.mimeType = 'image/webp';
}
for (const texture of gltf.textures || []) {
  texture.extensions = { ...texture.extensions, EXT_texture_webp: { source: texture.source } };
  delete texture.source;
}
gltf.extensionsUsed = [...new Set([...(gltf.extensionsUsed || []), 'EXT_texture_webp'])];
gltf.extensionsRequired = [...new Set([...(gltf.extensionsRequired || []), 'EXT_texture_webp'])];
gltf.bufferViews = views;
gltf.buffers = [{ byteLength: length }];
const json = Buffer.from(JSON.stringify(gltf));
const paddedJson = Buffer.alloc(Math.ceil(json.length / 4) * 4, 0x20);
json.copy(paddedJson);
const header = Buffer.alloc(20);
header.writeUInt32LE(0x46546c67, 0);
header.writeUInt32LE(2, 4);
header.writeUInt32LE(28 + paddedJson.length + length, 8);
header.writeUInt32LE(paddedJson.length, 12);
header.writeUInt32LE(0x4e4f534a, 16);
const binHeader = Buffer.alloc(8);
binHeader.writeUInt32LE(length, 0);
binHeader.writeUInt32LE(0x004e4942, 4);
const result = Buffer.concat([header, paddedJson, binHeader, ...chunks]);
await fs.writeFile(output, result);
console.log(`${output}: ${(source.length / 1e6).toFixed(2)} MB -> ${(result.length / 1e6).toFixed(2)} MB; geometry, seven expressions and four tour animations retained`);
