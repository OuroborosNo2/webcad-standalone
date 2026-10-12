/**
 * Give imported DXF text its specified default, not the drawing's current
 * $TEXTSTYLE (which is only the default for newly created text).
 *
 * data-model 1.12.5 leaves omitted group 7 empty and resolveAt('') then selects
 * $TEXTSTYLE. Work on an import copy: retain original bytes for write-back and
 * preserve ANSI/UTF-8 text byte-for-byte. Also visit text in BLOCKS.
 */
export function acapDxfTextStyleDefaults(content: ArrayBuffer): ArrayBuffer {
  const bytes = new Uint8Array(content)
  let raw = ''
  for (let offset = 0; offset < bytes.length; offset += 8192) {
    raw += String.fromCharCode(...bytes.subarray(offset, offset + 8192))
  }
  if (raw.startsWith('AutoCAD Binary DXF')) return content
  const lines = [...raw.matchAll(/([^\r\n]*)(\r\n|\n|\r|$)/g)].filter(
    line => line[0].length > 0
  )
  const pairs: { code: number; value: string; start: number }[] = []
  for (let i = 0; i + 1 < lines.length; i += 2) {
    const code = lines[i][1].trim()
    if (!/^\d+$/.test(code)) return content
    pairs.push({
      code: Number(code),
      value: lines[i + 1][1].trim(),
      start: lines[i].index!
    })
  }
  const edits: number[] = []
  let section = ''
  for (let i = 0; i < pairs.length; i++) {
    const pair = pairs[i]
    if (pair.code !== 0) continue
    if (pair.value === 'SECTION' && pairs[i + 1]?.code === 2) {
      section = pairs[i + 1].value
    } else if (pair.value === 'ENDSEC') {
      section = ''
    }
    if (
      !['ENTITIES', 'BLOCKS'].includes(section) ||
      !['MTEXT', 'TEXT', 'ATTRIB', 'ATTDEF'].includes(pair.value)
    )
      continue
    let end = i + 1
    while (end < pairs.length && pairs[end].code !== 0) end++
    const record = pairs.slice(i + 1, end)
    const xdata = record.findIndex(p => p.code >= 1000)
    const fields = xdata < 0 ? record : record.slice(0, xdata)
    if (fields.some(p => p.code === 7)) continue
    // Place before subclass delimiters (ATTRIB has a second subclass) and XData.
    const subclass = fields.findIndex(
      p => p.code === 100 && ['AcDbMText', 'AcDbText'].includes(p.value)
    )
    const insertion =
      subclass >= 0
        ? record[subclass + 1]?.start
        : xdata >= 0
          ? record[xdata].start
          : pairs[end]?.start
    edits.push(insertion ?? raw.length)
  }
  if (!edits.length) return content
  const newline = lines[0]?.[2] || '\r\n'
  const addition = `  7${newline}STANDARD${newline}`
  const chunks: string[] = []
  let previous = 0
  for (const at of edits.sort((a, b) => a - b)) {
    chunks.push(raw.slice(previous, at), addition)
    previous = at
  }
  chunks.push(raw.slice(previous))
  raw = chunks.join('')
  return Uint8Array.from(raw, c => c.charCodeAt(0)).buffer
}
