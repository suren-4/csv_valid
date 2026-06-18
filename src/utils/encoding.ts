export interface DecodedText {
  text: string
  encoding: string
}

export function decodeBuffer(buffer: ArrayBuffer): DecodedText {
  const bytes = new Uint8Array(buffer)

  if (bytes.length >= 3 && bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) {
    return {
      text: new TextDecoder('utf-8').decode(buffer.slice(3)),
      encoding: 'UTF-8 (BOM)',
    }
  }

  if (bytes.length >= 2 && bytes[0] === 0xff && bytes[1] === 0xfe) {
    return {
      text: new TextDecoder('utf-16le').decode(buffer.slice(2)),
      encoding: 'UTF-16 LE (BOM)',
    }
  }

  if (bytes.length >= 2 && bytes[0] === 0xfe && bytes[1] === 0xff) {
    return {
      text: new TextDecoder('utf-16be').decode(buffer.slice(2)),
      encoding: 'UTF-16 BE (BOM)',
    }
  }

  const utf8Text = new TextDecoder('utf-8', { fatal: false }).decode(buffer)
  if (!utf8Text.includes('\uFFFD')) {
    return { text: utf8Text, encoding: 'UTF-8' }
  }

  return {
    text: new TextDecoder('iso-8859-1').decode(buffer),
    encoding: 'Latin-1',
  }
}
