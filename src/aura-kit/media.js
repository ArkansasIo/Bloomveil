import { ASSETS } from '../assets-data.js';
export function asset(path) {
  const key = path.replace(/^\.?\//, '');
  return ASSETS[key] || new URL('../../' + key, import.meta.url).href;
}
export default asset;
