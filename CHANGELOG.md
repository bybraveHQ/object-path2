# Changelog

## 1.0.0

Initial release of `@bybrave/object-path2`, a maintained fork of `object-path@0.11.8`.

### Added
- **Dual ESM + CJS** distribution via the `exports` map (`import` and `require` both work).
- **Bundled TypeScript types** (`index.d.ts`) — replaces the separate `@types/object-path` package.
- Node 18/20/22 CI; tests migrated to `node:test`; original upstream suite kept as a byte-for-byte compatibility check (`test/compat.js`).
- Explicit prototype-pollution (CVE-class) test coverage for the preserved `__proto__` / `prototype` / `constructor` guard.

### Fixed
- `set()` through an intermediate `null` node now rebuilds the container instead of throwing `Cannot set property of null` (upstream [#97](https://github.com/mariocasciaro/object-path/issues/97) / [#94](https://github.com/mariocasciaro/object-path/pull/94)).

### Unchanged
- Full API compatibility with `object-path@0.11.8`. Numeric path segments still map to array indices, empty paths still return the object, and the prototype-pollution guard behaves exactly as upstream.
