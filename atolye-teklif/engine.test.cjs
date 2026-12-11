const test = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { runInNewContext } = require('node:vm')
const { join } = require('node:path')

// The shop package is ESM; exercise the same script as an unbundled browser and CommonJS consumer.
const sandbox = { module: { exports: {} }, TextDecoder }
runInNewContext(readFileSync(join(__dirname, 'engine.js'), 'utf8'), sandbox)
const { sale, cost, partialCost, calculate, actual, parseSTL, parseRequest } = sandbox.module.exports
const q = { quantity: 3, amount: '100', unit: 'ml', rateMl: '0,70', rateG: 0.8,
  hours: 2, machineRate: 15, minutes: 30, laborRate: 120, consumables: 7,
  wastePct: 10, marginPct: 20 }
const near = (v, n) => assert.ok(Math.abs(v - n) < 1e-9, v + ' ≠ ' + n)

test('browser and CommonJS share API; batch usage is never multiplied by item count', () => {
  assert.equal(sandbox.QuoteEngine, sandbox.module.exports)
  const t = calculate(q)
  assert.equal(t.resin, 70)
  assert.equal(t.machine, 30)
  assert.equal(t.labor, 60)
  assert.equal(t.consumables, 7)
  assert.equal(t.base, 167)
  assert.equal(t.waste, 10)
  assert.equal(t.cost, 177)
  assert.equal(t.price, 221.25)
  assert.equal(t.unit, 73.75)
  assert.equal(calculate({ ...q, quantity: 99 }).price, t.price)
})
test('gram and mL prices are independent and real costs use no extra waste', () => {
  const used = actual(q, { amount: 100, unit: 'g', hours: 3, minutes: 40, consumables: 8 })
  assert.equal(used.resin, 80)
  assert.equal(used.cost, 213)
  assert.equal(used.delta, 36)
  assert.equal(used.profit, 8.25)
  assert.equal(calculate({ ...q, rateG: null }).price, 221.25)
})
test('round total up to a kuruş while retaining target gross margin', () => {
  const quote = { ...q, amount: 0.14, rateMl: 1, hours: 0, minutes: 0, consumables: 0, wastePct: 0, marginPct: 0 }
  assert.equal(calculate(quote).price, 0.14)
  assert.equal(calculate({ ...quote, amount: 0.141 }).price, 0.15)
  near(calculate({ ...quote, amount: 123.45, marginPct: 14 }).price, 143.55)
})
test('blank, negative or overflowing inputs yield clear validation errors', () => {
  for (const [field, value] of Object.entries({ quantity: 2.2, amount: ' ', unit: 'oz', rateMl: -2,
    marginPct: 100, minutes: NaN, consumables: null, hours: Infinity, laborRate: 1e300 })) {
    assert.throws(() => calculate({ ...q, [field]: value }))
  }
  assert.throws(() => actual(q, { ...q, amount: '' }))
})
const triangle = 'facet normal 0 0 1\nouter loop\nvertex -1 0 3\nvertex 2.5 0 0\nvertex 2 4e0 1\nendloop\nendfacet'
test('ASCII STL dimensions include negative coordinates, exponents and multiple solids', () => {
  const input = Buffer.from('solid bir\n' + triangle + '\nendsolid bir\r\nsolid iki\n' + triangle + '\nendsolid iki\n')
  const model = parseSTL(input)
  assert.deepEqual(Array.from(model.dimensions), [3.5, 4, 3])
  assert.equal(model.triangles, 2)
  assert.throws(() => parseSTL(Buffer.from('solid x\n' + triangle.replace('endloop', '') + '\nendsolid x')))
  assert.throws(() => parseSTL(Buffer.from('solid x\nendsolid x\n')))
})
test('binary STL with "solid" header uses byte count and honors buffer offsets', () => {
  const buffer = Buffer.alloc(140).subarray(2, 136)
  buffer.write('solid disguised')
  buffer.writeUInt32LE(1, 80)
  const coords = [-3, 0, 9, 4, 5, -2, 0, 3, 0]
  coords.forEach((v, i) => buffer.writeFloatLE(v, 96 + i * 4))
  assert.deepEqual(Array.from(parseSTL(buffer).dimensions), [7, 5, 11])
  assert.throws(() => parseSTL(buffer.subarray(0, 133)))
  buffer.writeFloatLE(NaN, 96)
  assert.throws(() => parseSTL(buffer))
})
test('extracts explicit WhatsApp order fields without counting contact details', () => {
  const result = parseRequest('Merhaba, teklif istiyorum.\n\nİsim: Uğur\nİletişim: 05000000000\nNe: Prototip\nYaklaşık boy: 5-10 cm\nNotlar: 24 adet siyah Tough reçine, cuma yetişir mi?\nFotoğrafları bu mesajın ardından gönderiyorum.')
  assert.equal(result.name, 'Uğur')
  assert.equal(result.quantity, 24)
  assert.equal(result.resin, 'Tough / ABS benzeri')
  assert.equal(result.color, 'Siyah')
  assert.equal(result.deadline, 'cuma')
  assert.match(result.notes, /5-10 cm/)
  assert.doesNotMatch(result.notes, /0500000/)
})
test('unclear selections stay unset; preserve a written deadline verbatim', () => {
  const result = parseRequest('10 veya 20 adet gri ya da siyah standart / Tough\nTermin: Müşteriyle görüşülecek')
  assert.equal(result.quantity, undefined)
  assert.equal(result.color, undefined)
  assert.equal(result.resin, undefined)
  assert.equal(result.deadline, 'Müşteriyle görüşülecek')
  assert.equal(parseRequest('Adet: 22').quantity, 22)
  assert.equal(parseRequest('İsim: Cuma').deadline, undefined)
  assert.equal(parseRequest('Siyah değil beyaz olsun').color, 'Beyaz')
  assert.equal(parseRequest('ABS filament').resin, undefined)
  assert.equal(parseRequest('Standart reçine istemiyorum').resin, undefined)
})

const gram = { pricingMode: 'gram-v1', saleGrams: 100, quantity: 3, finish: 'unpainted', detailPieces: 0 }
test('sales use net grams for the complete order and one charge per eligible painted piece', () => {
  const plain = sale(gram)
  assert.equal(plain.price, 700)
  assert.equal(plain.unit, 700 / 3)
  assert.equal(plain.rate, 7)
  assert.equal(plain.gramTotal, 700)
  assert.equal(plain.paintExtra, 0)
  for (const [count, price] of [[0, 900], [1, 1200], [2, 1500], [3, 1800]]) {
    const x = sale({ ...gram, finish: 'painted', detailPieces: count })
    assert.equal(x.rate, 9)
    assert.equal(x.price, price)
    assert.equal(x.paintExtra, count * 300)
  }
  assert.equal(sale({ ...gram, quantity: 8, saleGrams: '19,125' }).price, 133.88)
})
test('invalid gram tariffs and detail counts never fall back to the margin rule', () => {
  for (const invalid of [{ pricingMode: null }, { pricingMode: '' }, { pricingMode: 'other' },
    { saleGrams: ' ' }, { saleGrams: 0 }, { quantity: 0 }, { finish: 'uncertain' },
    { detailPieces: 1 }, { finish: 'painted', detailPieces: 4 },
    { finish: 'painted', detailPieces: 0.5 }, { detailPieces: -1 }, { detailPieces: null }]) {
    const row = { ...q, ...gram, ...invalid }
    assert.throws(() => sale(row))
    assert.throws(() => calculate(row))
    assert.throws(() => actual(row, q))
  }
  assert.throws(() => calculate({ ...q, saleGrams: 100, finish: 'painted' }))
})
test('sales and workshop costs are independent; unknown costs cannot become zero', () => {
  assert.equal(sale({ ...gram, amount: '', marginPct: 100, machineRate: NaN }).price, 700)
  assert.throws(() => calculate(gram))
  assert.throws(() => cost({ ...q, minutes: '' }))
  assert.equal(cost({ ...q, quantity: '', marginPct: NaN }).cost, 177)
  const full = calculate({ ...q, ...gram, marginPct: 100 })
  assert.equal(full.cost, 177)
  assert.equal(full.price, 700)
})
test('a gram quote can close with missing estimated consumption only when actual data and rates exist', () => {
  const rates = { ...gram, rateG: 0.7, machineRate: 15, laborRate: 120 }
  const a = { amount: 100, unit: 'g', hours: 3, minutes: 40, consumables: 8 }
  const closed = actual(rates, a)
  assert.equal(closed.cost, 203)
  assert.equal(closed.delta, null)
  assert.equal(closed.profit, 497)
  assert.equal(actual({ ...q, ...gram, rateG: 0.7 }, a).delta, 26)
  assert.throws(() => actual({ ...rates, rateG: '' }, a))
  assert.throws(() => actual(rates, { ...a, hours: '' }))
  assert.throws(() => actual({ ...q, ...gram, amount: 'invalid' }, a))
  assert.throws(() => actual({ ...q, minutes: '' }, a))
})

test('only explicit unambiguous paint requests set finish', () => {
  const cases = [
    ['Boyalı istiyorum.', 'painted'],
    ['3 boyasız figür lütfen.', 'unpainted'],
    ['Boyalı değil, boyasız.', 'unpainted'],
    ['Boyasız olmasın, boyalı olsun.', 'painted'],
    ['Boyasız da değil, boyalı istiyoruz.', 'painted'],
    ['Boyalı mı, boyasız mı?', undefined],
    ['Bir boyalı ve bir boyasız figür.', undefined],
    ['Boyalı olsun mu?', undefined],
    ['Boyasız da olabilir.', undefined],
    ['Mavi renk reçine, 120 gram, 2 adet.', undefined],
  ]
  for (const [request, expected] of cases) {
    const parsed = parseRequest(request)
    assert.equal(parsed.finish, expected, request)
    assert.equal(parsed.saleGrams, undefined)
    assert.equal(parsed.detailPieces, undefined)
  }
})

test('partial costs show only known line items and all fully known costs match strict calculation', () => {
  const r = partialCost({ unit: 'ml', amount: '100', rateMl: '0,70', consumables: '' })
  assert.equal(r.resin, 70)
  for (const field of ['machine', 'labor', 'consumables', 'base', 'waste', 'cost']) assert.equal(r[field], null)
  assert.deepEqual(partialCost(q), cost(q))
  const partial = partialCost({ ...q, minutes: undefined, consumables: 0 })
  assert.equal(partial.labor, null)
  assert.equal(partial.consumables, 0)
  assert.equal(partial.waste, 10)
  assert.equal(partial.cost, null)
  assert.equal(partialCost({ ...q, rateMl: -1 }).resin, null)
  assert.equal(partialCost().cost, null)
})

const plainItem = { name: ' Kaide ', quantity: 2, gramsEach: '10,5', finish: 'unpainted', detailPieces: 0 }
const paintedItem = { name: 'Figür', quantity: '3', gramsEach: 12, finish: 'painted', detailPieces: '2' }
const mixed = { pricingMode: 'lines-v1', items: [plainItem, paintedItem] }

test('each line prices net grams per item, with independent paint and per-piece detail count', () => {
  const result = sale({ ...mixed, quantity: 30, saleGrams: 500 })
  assert.equal(result.price, 1071)
  assert.equal(result.quantity, 5)
  assert.equal(result.saleGrams, 57)
  assert.equal(result.paintExtra, 600)
  assert.equal(result.gramTotal, 471)
  assert.equal(result.unit, 1071 / 5)
  const [plain, painted] = result.lines
  assert.equal(plain.rate, 7)
  assert.equal(plain.price, 147)
  assert.equal(plain.name, 'Kaide')
  assert.equal(plain.gramsEach, 10.5)
  assert.equal(painted.price, 924)
  assert.equal(painted.unit, 308)
  assert.equal(painted.detailPieces, 2)
  assert.equal(painted.saleGrams, 36)
})

test('invoice total sums integer kuruş after rounding each product row', () => {
  const fractional = { ...plainItem, quantity: 1, gramsEach: '0,001' }
  const result = sale({ ...mixed, items: [fractional, fractional] })
  assert.equal(result.lines[0].price, 0.01)
  assert.equal(result.lines[0].gramTotal, 0.01)
  assert.equal(result.price, 0.02)
  assert.equal(result.gramTotal, 0.02)
  const painted = sale({ ...mixed, items: [{ ...fractional, finish: 'painted', detailPieces: 1 }] })
  assert.equal(painted.lines[0].gramTotal, 0.01)
  assert.equal(painted.gramTotal, 0.01)
  assert.equal(painted.price, 300.01)
})

test('invalid or sparse line data cannot fall back to another price model', () => {
  for (const items of [[], undefined, Array(81).fill(plainItem), [null], Array(2), [paintedItem, { ...plainItem, name: ' ' }],
    [{ ...plainItem, quantity: 1.5 }], [{ ...plainItem, gramsEach: 0 }], [{ ...plainItem, finish: 'other' }],
    [{ ...plainItem, detailPieces: 1 }], [{ ...paintedItem, detailPieces: 4 }],
    [{ ...plainItem, gramsEach: Infinity }], [{ ...plainItem, quantity: Number.MAX_SAFE_INTEGER, gramsEach: 1e-7 }, plainItem]]) {
    assert.throws(() => sale({ ...q, ...gram, pricingMode: 'lines-v1', items }))
  }
  assert.throws(() => calculate({ ...q, items: [plainItem] }))
  assert.equal(sale({ ...mixed, items: Array(80).fill(plainItem) }).lines.length, 80)
})

test('closed multi-line jobs calculate profit from line prices while retaining older quote formats', () => {
  const actuals = { amount: 100, unit: 'g', hours: 3, minutes: 40, consumables: 8 }
  const full = { ...q, ...mixed }
  const planned = calculate(full)
  assert.equal(planned.cost, 177)
  assert.equal(planned.price, 1071)
  assert.equal(planned.lines.length, 2)
  const closed = actual(full, actuals)
  assert.equal(closed.profit, 858)
  assert.equal(closed.delta, 36)
  assert.equal(actual({ ...full, amount: '' }, actuals).delta, null)
  assert.equal(calculate(q).price, 221.25)
  assert.equal(calculate({ ...q, ...gram }).price, 700)
  assert.equal(sale(gram).lines, undefined)
})
