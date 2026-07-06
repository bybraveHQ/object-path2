import objectPath from './lib/object-path.js';

export default objectPath;

export const {
  get,
  set,
  has,
  del,
  empty,
  ensureExists,
  push,
  insert,
  coalesce,
  create,
  withInheritedProps,
} = objectPath;
