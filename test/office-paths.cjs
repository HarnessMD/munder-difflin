'use strict';

// src/core/paths.ts throws until the host calls setOfficePaths(). Electron's host
// does it in src/main/electronPaths.ts; a test that loads config.ts or a store
// through load-ts.cjs has no host, so it registers a throwaway userData folder here.
// load-ts.cjs caches modules by file, so config.ts sees the same registration.
const path = require('node:path');
const loadTs = require('./load-ts.cjs');

const repoRoot = path.resolve(__dirname, '..');

module.exports = function useOfficePaths(userData) {
  loadTs('src/core/paths.ts').setOfficePaths({
    userData: () => userData,
    bundled: (name) => path.join(repoRoot, 'resources', name)
  });
};
