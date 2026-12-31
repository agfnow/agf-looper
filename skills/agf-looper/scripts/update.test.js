'use strict'
const assert = require('node:assert/strict')
const test = require('node:test')
const {newer} = require('./update')

test('Looper selects only newer Agentflow tags with the corresponding archive', () => {
  const release = {draft:false, tag_name:'agentflow-v10.0.1', assets:[{name:'agentflow-10.0.1.zip'}]}
  assert.deepEqual(newer([release], '10.0.0'), {
    installed:'10.0.0', available:'10.0.1',
    url:'https://github.com/agfnow/agentflow/releases/tag/agentflow-v10.0.1'
  })
  assert.equal(newer([release], '10.0.1'), undefined)
  for (const change of [{draft:true}, {tag_name:'other-v10.0.1'}, {assets:[{name:'agentflow-10.0.0.zip'}]}])
    assert.equal(newer([{...release, ...change}], '10.0.0'), undefined)
})
