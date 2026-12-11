/* global module */
// ELEGOO GOO v3.0, header fields 54 (seconds) and 55 (mm³).
// File layout: https://github.com/elegooofficial/GOO
;(() => {
  const headerBytes = 195477
  const magic = [7, 0, 0, 0, 68, 76, 80, 0]
  const footer = [0, 0, 0, ...magic]

  function matches(bytes, offset, expected) {
    return expected.every((byte, index) => bytes[offset + index] === byte)
  }

  function decode(header, ending, fileSize) {
    if (header.length < headerBytes || ending.length < footer.length) {
      throw new Error('GOO dosyası eksik. Dilimleyiciden yeniden dışa aktarın.')
    }
    if (!matches(header, 0, [86, 51, 46, 48]) || !matches(header, 4, magic)) {
      throw new Error('Desteklenen dosya biçimi ELEGOO GOO V3.0.')
    }
    const view = new DataView(header.buffer, header.byteOffset, header.byteLength)
    const layerCount = view.getUint32(195310)
    const firstLayer = view.getUint32(195470)
    // Each layer has a 66-byte definition, length, encoded image and delimiter.
    const minFileSize = firstLayer + layerCount * 74 + footer.length
    if (!matches(header, 27106, [13, 10]) || !matches(header, 195308, [13, 10]) ||
        !matches(ending, 0, footer) || !layerCount || firstLayer < headerBytes || fileSize < minFileSize) {
      throw new Error('GOO dosyasının başlığı veya sonu eksik ya da geçersiz.')
    }
    const seconds = view.getUint32(195446)
    const volumeMm3 = view.getFloat32(195450)
    if (!seconds || !Number.isFinite(volumeMm3) || volumeMm3 <= 0) {
      throw new Error('GOO içinde geçerli süre ve reçine hacmi yok. Dilimleyici değerlerini elle girin.')
    }
    const printerBytes = header.subarray(92, 124)
    const nul = printerBytes.indexOf(0)
    const printer = new TextDecoder().decode(nul < 0 ? printerBytes : printerBytes.subarray(0, nul)).trim()
    return { ml: volumeMm3 / 1000, hours: seconds / 3600, layerCount, printer }
  }

  function parse(buffer) {
    const bytes = new Uint8Array(buffer)
    return decode(bytes.subarray(0, headerBytes), bytes.subarray(-footer.length), bytes.length)
  }

  async function read(file) {
    const [header, ending] = await Promise.all([
      file.slice(0, headerBytes).arrayBuffer(), file.slice(-footer.length).arrayBuffer(),
    ])
    return decode(new Uint8Array(header), new Uint8Array(ending), file.size)
  }

  const reader = Object.freeze({ parse, read })
  if (typeof module !== 'undefined' && module.exports) module.exports = reader
  globalThis.GooReader = reader
})()
