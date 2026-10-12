import { acapDxfTextStyleDefaults } from '../src/util/AcApDxfTextStyleDefaults'

const encode = (s: string) => Uint8Array.from(s, c => c.charCodeAt(0)).buffer
const decode = (b: ArrayBuffer) => String.fromCharCode(...new Uint8Array(b))
const wrap = (record: string, section = 'ENTITIES') =>
  `0\nSECTION\n2\n${section}\n${record}0\nENDSEC\n0\nEOF\n`

describe('DXF imported text style defaults', () => {
  it.each(['MTEXT', 'TEXT', 'ATTRIB', 'ATTDEF'])(
    'defaults omitted %s style to STANDARD',
    type => {
      const input = encode(wrap(`0\n${type}\n100\nAcDbText\n1\nhello\n40\n3\n`))
      const before = new Uint8Array(input).slice()
      const output = decode(acapDxfTextStyleDefaults(input))
      expect(output).toContain('100\nAcDbText\n  7\nSTANDARD\n1\nhello')
      expect(new Uint8Array(input)).toEqual(before)
      expect(decode(acapDxfTextStyleDefaults(encode(output)))).toBe(output)
    }
  )

  it.each(['date', 'Z-3', 'Standard'])('preserves explicit %s style', style => {
    const input = encode(wrap(`0\nMTEXT\n7\n${style}\n1\nhello\n`))
    expect(acapDxfTextStyleDefaults(input)).toBe(input)
  })

  it('handles block text, XData, ANSI bytes and CRLF without rewriting payloads', () => {
    const original = wrap(
      '0\nBLOCK\n2\nexample\n0\nMTEXT\n1\n\x81\xfe\xff\n1001\nACAD\n1000\nfont\n0\nENDBLK\n',
      'BLOCKS'
    ).replace(/\n/g, '\r\n')
    expect(decode(acapDxfTextStyleDefaults(encode(original)))).toBe(
      original.replace('1001\r\nACAD', '  7\r\nSTANDARD\r\n1001\r\nACAD')
    )
  })

  it('does not mistake text values for group codes or alter non-text records', () => {
    const original = wrap('0\nMTEXT\n1\n7\n0\nLINE\n10\n7\n')
    expect(decode(acapDxfTextStyleDefaults(encode(original)))).toBe(
      original.replace('0\nLINE', '  7\nSTANDARD\n0\nLINE')
    )
  })

  it.each(['AutoCAD Binary DXF\r\n\x1a\x00\x81', 'not a DXF\n1\n'])(
    'leaves unsupported input untouched',
    raw => {
      const input = encode(raw)
      expect(acapDxfTextStyleDefaults(input)).toBe(input)
    }
  )
})
