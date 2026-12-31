'use strict'
// Retain original byte content and JS string offsets. Only fence detection
// interprets the "+ " prefix on blank-line groups in a captured message.
function* visibleLines(text) {
  let fence = null, offset = 0, startOfGroup = true, captured = false
  for (const raw of text.split('\n')) {
    const line = raw.replace(/\r$/, ''), start = offset
    offset += raw.length + 1
    if (!fence && startOfGroup) captured = line.startsWith('+ ')
    const content = captured && startOfGroup && line.startsWith('+ ') ? line.slice(2) : line
    startOfGroup = line === ''
    if (fence) {
      const close = content.match(/^ {0,3}(`+|~+)\s*$/)
      if (close && close[1][0] === fence.char && close[1].length >= fence.length) fence = null
      continue
    }
    yield {line, start, end: start + raw.length}
    const code = content.match(/^ {0,3}(`{3,}|~{3,})(.*)$/)
    if (code && (code[1][0] !== '`' || !code[2].includes('`'))) {
      fence = { char: code[1][0], length: code[1].length }
    }
  }
  if (fence) throw Error('Notebook unsettled: unclosed code fence. Preserve the source and reconcile before claiming.')
}
function roundHeadings(text) {
  const result = []
  for (const {line, start, end} of visibleLines(text)) {
    const m = line.match(/^# → ([^/\n]+) \/ (A-\d+)(?: \([^\n]*\))?$/)
    if (m) result.push({ label: m[1].trim(), ask: m[2], id: m[2], index: start, end })
  }
  return result
}
// Pure readback for the host. Return no notebook bytes, even on failure.
function verifyRound(source, id, capture) {
  if (!/^A-\d{3,}$/.test(id) || typeof source !== 'string') throw Error('Invalid round identity')
  const headings = roundHeadings(source)
  const [ask, reply, next] = headings.slice(-3)
  const expected = 'A-' + String(BigInt(id.slice(2)) + 1n).padStart(3, '0')
  if (ask?.ask !== id || reply?.ask !== id || next?.ask !== expected ||
      headings.filter(h => h.ask === id).length !== 2 ||
      headings.filter(h => h.ask === expected).length !== 1 ||
      source.slice(next.end).trim()) throw Error('Missing, occupied or duplicate round boundary')
  const known = /^(?:Ask|提問)$/
  const replyLabel = /^(?:Reply|回覆)$/
  if (known.test(reply.label) || replyLabel.test(ask.label) ||
      (known.test(ask.label) && (!replyLabel.test(reply.label) || !known.test(next.label))) ||
      next.label === reply.label || ask.label === reply.label)
    throw Error('Unexpected Ask/Reply labels')
  const input = source.slice(ask.end, reply.index).replaceAll('\r\n', '\n')
  if (capture !== undefined) {
    const expectedCapture = capture.replaceAll('\r\n', '\n') + '\n'
    const lines = input + '\n'
    let found = false
    for (const {line, start} of visibleLines(input)) {
      if (line.startsWith('+ ') && lines.startsWith(expectedCapture, start)) {
        found = true
        break
      }
    }
    if (!capture.startsWith('+ ') || !found) throw Error('Missing original captured input')
  }
  const body = Array.from(visibleLines(source.slice(reply.end, next.index)), row => row.line).join('\n')
  const stamp = body.match(/^\n\n\* _\d{4}-\d\d-\d\d \d\d:\d\d:\d\d [+-]\d{4}_\n\n/)
  const questions = replyLabel.test(reply.label)
    ? /\n## (?:Questions|問題)(?:[ （][^\n]*)?\n\n\S[\s\S]*\n\n---\n\n$/
    : /\n## [^\n]+\n\n\S[\s\S]*\n\n---\n\n$/
  const end = body.search(questions)
  if (!stamp || end < 0 || !body.slice(stamp[0].length,end).trim() || /^## \[(?:RUN|WIP)-/m.test(body))
    throw Error('Invalid timestamp, Questions, progress or separator')
  return true
}
module.exports = { roundHeadings, verifyRound }
