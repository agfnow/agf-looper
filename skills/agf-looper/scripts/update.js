'use strict'

// Pure selection. The host owns network access, attribution and checked writes.
const installed = require('../package.json').version
const day = date => date.toISOString().slice(0, 10)
function schedule(value, now = new Date()) {
  if (value != null) {
    const date = new Date(value)
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
        !Number.isFinite(+date) || day(date) !== value) return { due: false, invalid: true }
    if (value > day(now)) return { due: false }
  }
  const next = new Date(now)
  next.setUTCDate(next.getUTCDate() + 2)
  return { due: true, next: day(next) }
}
function version(text) {
  const m = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-([\w.-]+))?(?:\+([\w.-]+))?$/.exec(text)
  if (!m) return
  const pre = m[4]?.split('.') || []
  if ([...pre, ...(m[5]?.split('.') || [])].some(x => !x || x.includes('_')) ||
      pre.some(x => /^0\d+$/.test(x))) return
  return [...m.slice(1, 4), ...pre]
}
function compare(a,b) {
  for (let i=0; i<Math.max(a.length,b.length); i++) {
    if (a[i] === b[i]) continue
    if (a[i] === undefined) return i === 3 ? 1 : -1
    if (b[i] === undefined) return i === 3 ? -1 : 1
    const numeric = [a[i], b[i]].map(x => /^\d+$/.test(x))
    if (numeric[0] !== numeric[1]) return numeric[0] ? -1 : 1
    if (numeric[0]) return BigInt(a[i]) < BigInt(b[i]) ? -1 : 1
    return a[i] < b[i] ? -1 : 1
  }
  return 0
}
function newer(releases, current=installed) {
  const prefix = 'agentflow-v'
  let best = version(current), found
  if (!best || !Array.isArray(releases)) throw Error('Cannot verify Agentflow release identity')
  for (const r of releases) {
    if (r?.draft !== false || typeof r.tag_name !== 'string' || !r.tag_name.startsWith(prefix)) continue
    const v = r.tag_name.slice(prefix.length), parts = version(v)
    if (!parts || compare(parts,best)<=0 || !Array.isArray(r.assets) ||
        !r.assets.some(a => a?.name === 'agentflow-'+v+'.zip')) continue
    best=parts
    found={installed:current, available:v, url:'https://github.com/agfnow/agentflow/releases/tag/'+r.tag_name}
  }
  return found
}
module.exports = {schedule,newer}
