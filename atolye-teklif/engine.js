/* global module */
/* MicronForge teklif hesapları. Tarayıcıda bağımlılık veya ağ bağlantısı gerektirmez. */
;(function (root) {
  'use strict'

  function number(value, label) {
    const normalized = typeof value === 'string' ? value.trim().replace(',', '.') : value
    if (typeof normalized !== 'number' &&
        !(typeof normalized === 'string' && /^\d+(?:\.\d+)?$/.test(normalized))) {
      throw new Error(label + ' için sayısal bir değer girin.')
    }
    const result = Number(normalized)
    if (!Number.isFinite(result) || result < 0) {
      throw new Error(label + ' sıfır veya pozitif bir sayı olmalı.')
    }
    return result
  }

  function checked(operation) {
    return checkMoney(operation())
  }

  function optional(operation) {
    try { return checked(operation) } catch { return null }
  }

  function entries(q, usage, read = checked) {
    if (!usage) throw new Error('Tüketim ve işçilik bilgilerini girin.')
    const resin = read(() => {
      if (!['ml', 'g'].includes(usage.unit)) throw new Error('Reçine birimi olarak mL veya g seçin.')
      const byVolume = usage.unit === 'ml'
      const rate = number(byVolume ? q.rateMl : q.rateG, byVolume ? 'mL fiyatı' : 'Gram fiyatı')
      return number(usage.amount, 'Reçine tüketimi') * rate
    })
    const machine = read(() => number(usage.hours, 'Toplam baskı süresi') * number(q.machineRate, 'Makine saat ücreti'))
    const labor = read(() => number(usage.minutes, 'Toplam işçilik süresi') / 60 * number(q.laborRate, 'İşçilik saat ücreti'))
    const consumables = read(() => number(usage.consumables, 'Sarf gideri'))
    const base = [resin, machine, labor, consumables].includes(null) ? null : read(() => resin + machine + labor + consumables)
    return { resin, machine, labor, consumables, base }
  }

  function checkMoney(value) {
    if (!Number.isFinite(value) || value > Number.MAX_SAFE_INTEGER / 100) {
      throw new Error('Sipariş tutarı hesaplama sınırını aşıyor.')
    }
    return value
  }

  function ceilKurus(value) {
    const cents = checkMoney(value) * 100
    // A binary float a fraction of an ULP above an exact kuruş must not add a whole kuruş.
    const nearest = Math.round(cents)
    return (Math.abs(nearest - cents) <= Number.EPSILON * Math.abs(cents) ? nearest : Math.ceil(cents)) / 100
  }

  function quantityOf(q) {
    const quantity = number(q.quantity, 'Adet')
    if (!Number.isSafeInteger(quantity) || quantity < 1) throw new Error('Adet pozitif bir tam sayı olmalı.')
    return quantity
  }

  function gramSale(q, quantity, grams, count = number(q.detailPieces, 'Detaylı boyanacak parça adedi')) {
    if (grams <= 0) throw new Error('Net parça ağırlığı sıfırdan büyük olmalı.')
    if (!['painted', 'unpainted'].includes(q.finish)) throw new Error('Boya durumunu seçin.')
    if (!Number.isSafeInteger(count) || count > quantity) {
      throw new Error('Detaylı boyanacak parça adedi sıfır ile sipariş adedi arasında bir tam sayı olmalı.')
    }
    if (q.finish === 'unpainted' && count > 0) {
      throw new Error('Boyasız siparişte detaylı boyanacak parça adedi sıfır olmalı.')
    }
    const rate = q.finish === 'painted' ? 9 : 7
    const gramTotal = grams * rate
    const paintExtra = count * 300
    const price = ceilKurus(gramTotal + paintExtra)
    return { price, unit: price / quantity, rate, gramTotal, paintExtra }
  }

  function itemSale(item) {
    if (typeof item?.name !== 'string' || !item.name.trim()) throw new Error('Ürün adını girin.')
    const name = item.name.trim()
    const quantity = quantityOf(item)
    const gramsEach = number(item.gramsEach, 'Tek parçanın net ağırlığı')
    const saleGrams = gramsEach * quantity
    const detailPieces = number(item.detailPieces, 'Detaylı boyanacak parça adedi')
    const priced = gramSale(item, quantity, saleGrams, detailPieces)
    // Her satırın gösterilen gram bedeli + detay boyası, o satırın kuruşa yuvarlanmış fiyatıdır.
    return { name, quantity, gramsEach, finish: item.finish, detailPieces,
      saleGrams, ...priced, gramTotal: (Math.round(priced.price * 100) - priced.paintExtra * 100) / 100 }
  }

  function sale(q) {
    if (q?.pricingMode === 'gram-v1') {
      return gramSale(q, quantityOf(q), number(q.saleGrams, 'Net parça ağırlığı'))
    }
    if (q?.pricingMode !== 'lines-v1') throw new Error('Gram satış tarifesi tanınmadı.')
    if (!Array.isArray(q.items) || q.items.length < 1 || q.items.length > 80) {
      throw new Error('Teklifte 1 ile 80 arasında ürün satırı bulunmalı.')
    }
    let quantity = 0, saleGrams = 0, cents = 0, paintExtra = 0
    const lines = []
    for (const [index, item] of q.items.entries()) {
      let line
      try {
        line = itemSale(item)
      } catch (error) {
        throw new Error((index + 1) + '. satır: ' + error.message, { cause: error })
      }
      lines.push(line)
      quantity += line.quantity
      saleGrams += line.saleGrams
      cents += Math.round(line.price * 100)
      paintExtra += line.paintExtra
    }
    if (!Number.isSafeInteger(quantity)) throw new Error('Toplam adet hesaplama sınırını aşıyor.')
    if (!Number.isSafeInteger(cents)) throw new Error('Sipariş tutarı hesaplama sınırını aşıyor.')
    const price = cents / 100
    const gramTotal = (cents - paintExtra * 100) / 100
    return { price, unit: price / quantity, quantity, saleGrams, gramTotal, paintExtra, lines }
  }

  function costBreakdown(q, read) {
    const totals = entries(q, q, read)
    // İşçilik ve IPA gibi sarf giderleri ayrı kalemlerdir. Fire yalnızca reçine + makineye uygulanır.
    const waste = totals.resin === null || totals.machine === null ? null :
      read(() => (totals.resin + totals.machine) * number(q.wastePct, 'Fire payı') / 100)
    const total = waste === null || totals.base === null ? null : read(() => totals.base + waste)
    return { ...totals, waste, cost: total }
  }

  function cost(q) {
    if (!q) throw new Error('Teklif bilgilerini girin.')
    return costBreakdown(q, checked)
  }

  function partialCost(q) {
    return costBreakdown(q || {}, optional)
  }

  function legacy(q) {
    return q && !Object.hasOwn(q, 'pricingMode') && Object.hasOwn(q, 'marginPct') &&
      !['saleGrams', 'finish', 'detailPieces', 'items'].some(key => Object.hasOwn(q, key))
  }

  function calculate(q) {
    if (!legacy(q)) return { ...sale(q), ...cost(q) }
    const quantity = quantityOf(q)
    const totals = cost(q)
    const marginPct = number(q.marginPct, 'Hedef brüt marj')
    if (marginPct >= 100) throw new Error('Hedef brüt marj %100’den küçük olmalı.')
    const price = ceilKurus(totals.cost / (1 - marginPct / 100))
    return { ...totals, price, unit: price / quantity }
  }

  function estimatedCostAvailable(q) {
    const fields = ['unit', 'amount', 'hours', 'minutes', 'consumables', 'machineRate', 'laborRate', 'wastePct']
    if (q.unit === 'ml') fields.push('rateMl')
    if (q.unit === 'g') fields.push('rateG')
    return fields.every(key => q[key] != null && String(q[key]).trim() !== '')
  }

  function actual(q, a) {
    const quoted = legacy(q) ? calculate(q) : sale(q)
    const used = entries(q, a)
    const actualCost = checkMoney(used.base)
    const estimate = quoted.cost ?? (estimatedCostAvailable(q) ? cost(q).cost : null)
    return { resin: used.resin, machine: used.machine, labor: used.labor,
      consumables: used.consumables, cost: actualCost,
      delta: estimate === null ? null : actualCost - estimate, profit: quoted.price - actualCost }
  }

  const FLOAT = '[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:[eE][+-]?\\d+)?'
  const XYZ = '(' + FLOAT + ')\\s+(' + FLOAT + ')\\s+(' + FLOAT + ')'
  const FACET = new RegExp('facet\\s+normal\\s+' + XYZ + '\\s+outer\\s+loop\\s+' +
    ('vertex\\s+' + XYZ + '\\s+').repeat(3) + 'endloop\\s+endfacet(?=\\s|$)\\s*', 'iy')

  function parseSTL(input) {
    let bytes
    if (ArrayBuffer.isView(input)) bytes = new Uint8Array(input.buffer, input.byteOffset, input.byteLength)
    else if (Object.prototype.toString.call(input) === '[object ArrayBuffer]') bytes = new Uint8Array(input)
    else throw new Error('STL dosyası okunamadı.')
    if (!bytes.length) throw new Error('STL dosyası boş.')
    const min = [Infinity, Infinity, Infinity]
    const max = [-Infinity, -Infinity, -Infinity]
    function update(axis, value) {
      if (!Number.isFinite(value)) throw new Error('STL geçersiz bir koordinat içeriyor.')
      if (value < min[axis]) min[axis] = value
      if (value > max[axis]) max[axis] = value
    }

    let triangles = 0
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
    const count = bytes.length >= 84 ? view.getUint32(80, true) : 0
    if (count > 0 && 84 + 50 * count === bytes.length) {
      // Bazı ikili dosyaların başlığı da "solid" ile başlar. Boyut ve kayıt sayısı belirleyicidir.
      for (let start = 84; start < bytes.length; start += 50) {
        for (let vertex = 0; vertex < 3; vertex++) {
          for (let axis = 0; axis < 3; axis++) {
            update(axis, view.getFloat32(start + 12 + 12 * vertex + 4 * axis, true))
          }
        }
      }
      triangles = count
    } else {
      const header = new TextDecoder().decode(bytes.subarray(0, 256))
      if (!/^\s*solid(?:\s|$)/i.test(header) || header.includes('\0')) {
        throw new Error('İkili STL dosyasında başlık, üçgen sayısı veya uzunluk geçersiz.')
      }
      const text = new TextDecoder().decode(bytes)
      const solid = /solid(?:[ \t]+[^\r\n]*)?(?:\r\n|\r|\n)\s*/iy
      const endsolid = /endsolid(?:[ \t]+[^\r\n]*)?(?:\r\n|\r|\n|$)\s*/iy
      let position = text.search(/\S/)
      while (position < text.length) {
        solid.lastIndex = position
        if (!solid.exec(text)) throw new Error('ASCII STL başlangıcı okunamadı.')
        position = solid.lastIndex
        while (position < text.length) {
          FACET.lastIndex = position
          const facet = FACET.exec(text)
          if (!facet) break
          for (let i = 0; i < 9; i++) update(i % 3, Number(facet[4 + i]))
          triangles++
          position = FACET.lastIndex
        }
        endsolid.lastIndex = position
        if (!endsolid.exec(text)) throw new Error('ASCII STL üçgenleri veya bitiş satırı geçersiz.')
        position = endsolid.lastIndex
      }
    }
    if (!triangles) throw new Error('STL dosyasında üçgen bulunamadı.')
    const dimensions = max.map((value, axis) => value - min[axis])
    if (!dimensions.every(Number.isFinite)) throw new Error('STL boyutları okunamadı.')
    return { dimensions, triangles }
  }

  function fold(value) {
    return value.toLocaleLowerCase('tr').normalize('NFD').replace(/\p{M}/gu, '').replace(/ı/g, 'i')
  }

  function onlyOne(values) {
    const items = [...new Set(values)]
    return items.length === 1 ? items[0] : undefined
  }

  function parseRequest(text) {
    if (typeof text !== 'string' || !text.trim()) return {}
    const lines = text.trim().split(/\r?\n/).map(line => line.trim()).filter(Boolean)
    const result = {}
    const message = []
    const remainingNotes = []
    for (const line of lines) {
      const field = /^([^:]{1,24}):\s*(.*)$/.exec(line)
      const label = field && fold(field[1].trim())
      const value = field && field[2].trim()
      if (['isim', 'ad soyad', 'ad soyadi', 'musteri', 'musteri adi'].includes(label)) {
        if (value && value !== '-') result.name = value
      } else if (['termin', 'teslim', 'teslim tarihi'].includes(label)) {
        if (value && value !== '-') result.deadline = value
      } else if (['iletisim', 'telefon', 'e-posta'].includes(label)) {
        continue
      } else if (!/^(?:fotograflari bu mesajin ardindan gonderiyorum|merhaba, 3d recine baski icin teklif almak istiyorum)\.?$/.test(fold(line))) {
        if (label === 'notlar') {
          if (value && value !== '-') { remainingNotes.push(value); message.push(value) }
        } else {
          remainingNotes.push(line)
          message.push(line)
        }
      }
    }
    if (remainingNotes.length) result.notes = remainingNotes.join('\n')
    const body = message.join(' ')
    const normalized = fold(body)
    // "5–10 adet", "10 veya 20 tane" gibi aralıklarda operatör miktarı seçer.
    const ambiguousQuantity = /\d\s*(?:[-–—/,]|veya|ya da|ile)\s*\d+[ \t]*(?:adet|tane|parca)\b/.test(normalized)
    if (!ambiguousQuantity) {
      const raw = [
        ...Array.from(normalized.matchAll(/(?<![\d.,−-])\b([1-9]\d*)\s*(?:adet|tane|parca)\b/g), match => Number(match[1])),
        ...Array.from(normalized.matchAll(/\badet\s*:\s*([1-9]\d*)\b(?![.,]\d)/g), match => Number(match[1])),
      ]
      const quantity = onlyOne(raw)
      if (Number.isSafeInteger(quantity)) result.quantity = quantity
    }
    // Olumsuz veya alternatifli ifadede yalnızca açık seçimleri forma aktar.
    function affirmed(pattern) {
      const match = pattern.exec(normalized)
      if (!match) return false
      const following = normalized.slice(match.index + match[0].length)
      return !/^\s+(?:recine\s+)?(?:degil|olmasin|istemiyorum|istemiyoruz|haric)\b/.test(following)
    }
    // Renk adı boya işlemi belirtmez. Yalnızca olumlu ve açık boya tercihlerini aktar.
    const finishChoices = []
    for (const match of normalized.matchAll(/\b(boyali|boyasiz)\b/g)) {
      const following = normalized.slice(match.index + match[0].length)
      if (/^\s*(?:\?|(?:da\s+|de\s+)?(?:degil|olmasin|istemiyor(?:um|uz)?|haric|mi|olabilir|olsa)\b|olsun\s+mu\b)/.test(following)) continue
      finishChoices.push(match[1] === 'boyali' ? 'painted' : 'unpainted')
    }
    const finish = onlyOne(finishChoices)
    if (finish) result.finish = finish
    const materials = [
      [/\bstandart\b|\bstandard\b/, 'Standart'],
      [/\btough\b|\babs[- ]?(?:like|benzeri|recine)\b/, 'Tough / ABS benzeri'],
      [/\bseffaf\b|\btransparent\b/, 'Şeffaf'],
    ]
    const resin = onlyOne(materials.filter(([pattern]) => affirmed(pattern)).map(([, name]) => name))
    if (resin) result.resin = resin
    const colors = { siyah: 'Siyah', beyaz: 'Beyaz', gri: 'Gri', kirmizi: 'Kırmızı',
      mavi: 'Mavi', yesil: 'Yeşil', sari: 'Sarı', turuncu: 'Turuncu', mor: 'Mor', pembe: 'Pembe',
      lacivert: 'Lacivert', kahverengi: 'Kahverengi', seffaf: 'Şeffaf' }
    const color = onlyOne(Object.keys(colors).filter(word => affirmed(new RegExp('\\b' + word + '\\b'))))
    if (color) result.color = colors[color]
    if (!result.deadline) {
      const when = body.match(/(?<![\p{L}\d])(?:(?:gelecek|önümüzdeki|bu)\s+)?(?:pazartesi|salı|çarşamba|perşembe|cuma(?:rtesi)?|pazar)(?!\p{L})/giu) || []
      const dates = body.match(/(?<!\d)\d{1,2}[./-]\d{1,2}[./-](?:\d{4}|\d{2})(?!\d)/g) || []
      const deadline = onlyOne([...when, ...dates])
      if (deadline) result.deadline = deadline
    }
    return result
  }

  const engine = { sale, cost, partialCost, calculate, actual, parseSTL, parseRequest }
  root.QuoteEngine = engine
  if (typeof module === 'object' && module.exports) module.exports = engine
})(globalThis)
