// Mundos: createWorld(track, {quality}) => { group, fog, background, envLight, update, minimapColor, sunDir, dispose, sun, ground(x,z) }
import orla from './worlds/orla.js';
import arraial from './worlds/arraial.js';
import mata from './worlds/mata.js';
import marginal from './worlds/marginal.js';
export { TRACK_DEFS } from './worlds/defs.js';
const W = { orla, arraial, mata, marginal };
export function createWorld(track, { quality = 2 } = {}) { return W[track.id](track, quality); }
