const { test, before } = require('node:test')
const assert = require('node:assert/strict')

before(async () => { await import('./goo.js') })

// Independent sequential writer following the published v1.2 schema. It builds
// two 2×2 white layers with a complete RLE payload and its two's-complement checksum.
function example({ version = 'V3.0', seconds = 5400, volume = 42500, layerCount = 2 } = {}) {
  const fields = []
  function add(size, method, value) {
    const out = Buffer.alloc(size)
    out[method](value)
    fields.push(out)
  }
  function string(text, size) {
    const out = Buffer.alloc(size)
    out.write(text)
    fields.push(out)
  }
  const short = n => add(2, 'writeUInt16BE', n)
  const integer = n => add(4, 'writeUInt32BE', n)
  const float = n => add(4, 'writeFloatBE', n)
  const single = n => fields.push(Buffer.from([n]))
  const magic = Buffer.from([7, 0, 0, 0, 68, 76, 80, 0])
  const newline = Buffer.from([13, 10])
  string(version, 4)
  fields.push(magic)
  string('Fixture', 32)
  string('1.0', 24)
  string('', 24)
  string('ELEGOO Saturn 4 Ultra 16K', 32)
  string('DLP', 32)
  string('Standard', 32)
  for (let i = 0; i < 3; i++) short(0)
  fields.push(Buffer.alloc(116 * 116 * 2), newline, Buffer.alloc(290 * 290 * 2), newline)
  integer(layerCount)
  short(2); short(2); single(0); single(0)
  for (const value of [211.68, 118.37, 220, 0.05, 3]) float(value)
  single(0)
  for (let i = 0; i < 8; i++) float(0)
  integer(1)
  for (let i = 0; i < 16; i++) float(0)
  short(255); short(255); single(0)
  integer(seconds); float(volume); float(50); float(0)
  string('TRY', 8)
  const layerOffset = fields.reduce((size, field) => size + field.length, 0) + 7
  integer(layerOffset)
  single(1); short(0)
  for (let layer = 0; layer < 2; layer++) {
    short(0)
    for (let i = 0; i < 15; i++) float(0)
    short(255)
    fields.push(newline)
    integer(3)
    fields.push(Buffer.from([0x55, 0xc4, 0x3c]), newline)
  }
  fields.push(Buffer.alloc(3), magic)
  return Uint8Array.from(Buffer.concat(fields)).buffer
}

test('reads slicer metadata with correct units and byte order', () => {
  assert.deepEqual(GooReader.parse(example()), {
    ml: 42.5, hours: 1.5, layerCount: 2, printer: 'ELEGOO Saturn 4 Ultra 16K',
  })
})

test('rejects foreign versions, truncated input and contradictory layer count', () => {
  const bytes = example()
  for (const bad of [example({ version: 'V2.0' }), bytes.slice(0, 2), bytes.slice(0, -1),
    example({ layerCount: 0 }), example({ layerCount: 999 })]) {
    assert.throws(() => GooReader.parse(bad))
  }
})

test('rejects invalid time and resin volume instead of treating them as free', () => {
  for (const bad of [example({ seconds: 0 }), example({ volume: 0 }),
    example({ volume: NaN }), example({ volume: Infinity }), example({ volume: -1 })]) {
    assert.throws(() => GooReader.parse(bad), /elle girin/)
  }
})

test('browser file path reads only a fixed header and footer, keeping layer images out of memory', async () => {
  const blob = new Blob([example()])
  const ranges = []
  const file = { size: blob.size, slice(...args) { ranges.push(args); return blob.slice(...args) } }
  assert.equal((await GooReader.read(file)).ml, 42.5)
  assert.deepEqual(ranges, [[0, 195477], [-11]])
})
