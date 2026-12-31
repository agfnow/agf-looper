'use strict'
const os = require('node:os')
const { spawnSync } = require('node:child_process')
function detect() {
  // npm .cmd shims cannot be probed without shell interpretation; do not guess Windows routes.
  if (process.platform === 'win32') return null
  for (const [provider, family] of [['codex', 'openai'], ['claude', 'claude']]) {
    const result = spawnSync(provider, ['--version'], { cwd: os.homedir(), encoding: 'utf8', timeout: 5000, windowsHide: true })
    if (!result.error && result.status === 0) return { kind: 'cli', provider, 'model-family': family }
  }
  return null
}
module.exports = { detect }
