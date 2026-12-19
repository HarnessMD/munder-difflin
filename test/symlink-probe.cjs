'use strict';
/**
 * Can this account make a symbolic link? Windows allows it only with Developer Mode or
 * admin rights; without them fs.symlinkSync throws EPERM. A test that plants a symbolic
 * link skips that case with NO_SYMLINKS as its reason, not fails; hard links and the
 * other cases still run. Any error other than EPERM is a real failure and throws.
 */
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

function canSymlink() {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'md-symlink-probe-'));
  try {
    fs.symlinkSync(path.join(d, 'target'), path.join(d, 'link'));
    return true;
  } catch (e) {
    if (e.code === 'EPERM') return false;
    throw e;
  } finally {
    fs.rmSync(d, { recursive: true, force: true });
  }
}

const SYMLINKS = canSymlink();
const NO_SYMLINKS = SYMLINKS ? false : 'this account cannot make symbolic links (Windows without Developer Mode or admin rights)';

module.exports = { SYMLINKS, NO_SYMLINKS };
