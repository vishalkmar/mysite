// Extract only the extra authored animations; the existing intro model stays unchanged.
// Usage: node scripts/extract-about-motions.mjs path/to/mei-casual.glb
import fs from 'node:fs';
const source = fs.readFileSync(process.argv[2]);
const jsonLength = source.readUInt32LE(12);
const original = JSON.parse(source.subarray(20, 20 + jsonLength).toString());
const binary = source.subarray(28 + jsonLength);
const output = { asset: { version: '2.0', generator: 'NexaTech animation extractor' }, nodes: original.nodes.map(node => ({ name: node.name })), scenes: [{ nodes: original.nodes.map((_, index) => index) }], scene: 0, animations: [], accessors: [], bufferViews: [], buffers: [] };
const chunks = [], mapped = new Map();
let length = 0;
function copyAccessor(index) {
  if (mapped.has(index)) return mapped.get(index);
  const accessor = original.accessors[index];
  const view = original.bufferViews[accessor.bufferView];
  if (accessor.sparse || view.byteStride) throw new Error('Expected packed animation accessors');
  const bytesPerComponent = { 5120: 1, 5121: 1, 5122: 2, 5123: 2, 5125: 4, 5126: 4 }[accessor.componentType];
  const components = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 }[accessor.type];
  const size = accessor.count * bytesPerComponent * components;
  const start = (view.byteOffset || 0) + (accessor.byteOffset || 0);
  const data = Buffer.alloc(Math.ceil(size / 4) * 4);
  binary.copy(data, 0, start, start + size);
  const next = output.accessors.length;
  output.accessors.push({ ...accessor, bufferView: output.bufferViews.length, byteOffset: 0 });
  output.bufferViews.push({ buffer: 0, byteOffset: length, byteLength: size });
  chunks.push(data);
  length += data.length;
  mapped.set(index, next);
  return next;
}
for (const animation of original.animations.filter(item => ['Think', 'Confident', 'Cheer'].includes(item.name))) {
  output.animations.push({ ...animation, samplers: animation.samplers.map(sampler => ({ ...sampler, input: copyAccessor(sampler.input), output: copyAccessor(sampler.output) })) });
}
output.buffers.push({ byteLength: length });
const json = Buffer.from(JSON.stringify(output));
const padded = Buffer.alloc(Math.ceil(json.length / 4) * 4, 0x20);
json.copy(padded);
const header = Buffer.alloc(20);
header.writeUInt32LE(0x46546c67, 0);
header.writeUInt32LE(2, 4);
header.writeUInt32LE(28 + padded.length + length, 8);
header.writeUInt32LE(padded.length, 12);
header.writeUInt32LE(0x4e4f534a, 16);
const binHeader = Buffer.alloc(8);
binHeader.writeUInt32LE(length, 0);
binHeader.writeUInt32LE(0x004e4942, 4);
fs.writeFileSync('public/cave/mei-about-motions.glb', Buffer.concat([header, padded, binHeader, ...chunks]));
console.log(`Extracted ${output.animations.map(item => item.name).join(', ')}: ${Math.round((28 + padded.length + length) / 1024)} KB`);
