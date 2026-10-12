export interface AcApDxfTextPoint {
  x: number
  y: number
  z?: number
}

export interface AcApDxfEntityPatch {
  mode: 'update-coordinates-by-handle'
  handle: string
  coordinates: string[]
}

export type AcApDxfTextPatch =
  | { mode: 'preserve-source' }
  | {
      mode: 'delete-entity-by-handle'
      handle: string
      expectedType?: 'TEXT' | 'MTEXT'
    }
  | { mode: 'require-clean-bubble-source'; prefix: string }
  | {
      mode: 'append-bubble-block'
      blockName: string
      number: number
      position: AcApDxfTextPoint
      radius: number
      textHeight: number
      layer: string
      color: number
    }
  | {
      mode: 'audited-text-layout'
      handle: string
      value: string
      expectedType: 'TEXT' | 'MTEXT'
      position: AcApDxfTextPoint
      height: number
      convertToMText?: boolean
      width?: number
      attachmentPoint?: number
      styleName?: string
    }
  | {
      mode: 'replace-by-handle'
      handle: string
      value: string
      width?: number
      lineSpacingFactor?: number
      /** Strict authored DIMENSION writes must also replace their display cache. */
      syncDimensionDisplay?: boolean
    }
  | {
      mode: 'replace-dimension-by-handle'
      handle: string
      value: string
      nominal: string
      clearTolerance?: boolean
    }
  | {
      mode: 'replace-by-text'
      oldText: string
      value: string
      exact?: boolean
      all?: boolean
    }
  | {
      mode: 'append-text'
      value: string
      position: AcApDxfTextPoint
      height?: number
      layer?: string
      handle?: string
      blockName?: string
      blockHandle?: string
      entityType?: 'TEXT' | 'MTEXT'
      width?: number
      widthFactor?: number
      lineSpacingFactor?: number
      attachmentPoint?: number
      middleCenter?: boolean
      styleName?: string
    }
  | {
      mode: 'append-circle'
      position: AcApDxfTextPoint
      radius: number
      layer?: string
      handle?: string
      blockName?: string
      blockHandle?: string
    }
  | {
      mode: 'replace-table-cell'
      tableHandle: string
      row: number
      col: number
      value: string
      /**
       * Optional table signature used for ODA drawings that expose a runtime
       * object id different from the source DXF handle.  ODA can keep both a
       * block-local and a model-space ACAD_TABLE for the same visible table;
       * matching the dimensions lets us update both source representations.
       */
      tableRows?: number
      tableColumns?: number
    }

// DIMENSION group code 1/3 carries the authored dimension text override.
// Include it in the incremental patch path because the in-memory data model
// may render a modified dimension correctly but omit that property on export.
const TEXT_RECORD_TYPES = new Set(['TEXT', 'MTEXT', 'ATTRIB', 'ATTDEF', 'DIMENSION'])

export function acapPatchDxfText(baseDxf: string, patches: AcApDxfTextPatch[]): string {
  if (!patches.some(patch => patch.mode !== 'preserve-source')) return baseDxf

  const source = baseDxf.replace(/^\uFEFF/, '')
  const eol = source.includes('\r\n') ? '\r\n' : '\n'
  const lines = source.split(/\r?\n/)

  for (const patch of patches) {
    if (patch.mode === 'preserve-source') continue
    if (patch.mode === 'delete-entity-by-handle') {
      deleteEntityByHandle(lines, patch.handle, patch.expectedType)
    } else if (patch.mode === 'require-clean-bubble-source') {
      assertCleanBubbleSource(lines, patch.prefix)
    } else if (patch.mode === 'append-bubble-block') {
      appendBubbleBlock(lines, patch)
    } else if (patch.mode === 'audited-text-layout') {
      applyAuditedTextLayout(lines, patch)
    } else if (patch.mode === 'replace-by-handle') {
      if (patch.syncDimensionDisplay) syncAuthoredDimensionDisplay(lines, patch.handle, patch.value)
      replaceTextByHandle(lines, patch.handle, patch.value, patch.width, patch.lineSpacingFactor)
    } else if (patch.mode === 'replace-dimension-by-handle') {
      replaceDimensionByHandle(
        lines,
        patch.handle,
        patch.value,
        patch.nominal,
        patch.clearTolerance ?? false
      )
    } else if (patch.mode === 'replace-by-text') {
      replaceTextByContent(
        lines,
        patch.oldText,
        patch.value,
        patch.exact ?? false,
        patch.all ?? false
      )
    } else if (patch.mode === 'replace-table-cell') {
      replaceTableCell(lines, patch)
    } else if (patch.mode === 'append-circle') {
      appendCircleEntity(lines, patch)
    } else {
      appendTextEntity(lines, patch)
    }
  }

  return lines.join(eol)
}

/** Applies text patches while preserving every original source byte. */
export function acapPatchDxfBytes(baseDxf: Uint8Array, patches: AcApDxfTextPatch[]): Uint8Array {
  const binary = bytesToBinaryString(baseDxf)
  const encodedPatches = patches.map(patch => {
    if (patch.mode === 'replace-by-text') {
      return {
        ...patch,
        oldText: utf8ToBinaryString(patch.oldText),
        value: encodeDxfUnicodeEscapes(patch.value)
      }
    }
    if (patch.mode === 'replace-by-handle' || patch.mode === 'audited-text-layout') {
      return { ...patch, value: encodeDxfUnicodeEscapes(patch.value) }
    }
    if (patch.mode === 'replace-dimension-by-handle') {
      return {
        ...patch,
        value: encodeDxfUnicodeEscapes(patch.value)
      }
    }
    if (patch.mode === 'replace-table-cell' || patch.mode === 'append-text') {
      return { ...patch, value: encodeDxfUnicodeEscapes(patch.value) }
    }
    return patch
  })
  return binaryStringToBytes(acapPatchDxfText(binary, encodedPatches))
}

function utf8ToBinaryString(value: string): string {
  return bytesToBinaryString(new TextEncoder().encode(String(value ?? '')))
}

function replaceTableCell(
  lines: string[],
  patch: Extract<AcApDxfTextPatch, { mode: 'replace-table-cell' }>
): void {
  const normalizedHandle = patch.tableHandle.trim().toUpperCase()
  if (!Number.isFinite(Number(patch.row)) || !Number.isFinite(Number(patch.col))) return

  const signatureRows = Number(patch.tableRows)
  const signatureColumns = Number(patch.tableColumns)
  const hasTableSignature = Number.isFinite(signatureRows) && signatureRows > 0 &&
    Number.isFinite(signatureColumns) && signatureColumns > 0

  for (let i = 0; i < lines.length - 1; i += 2) {
    if (lines[i]?.trim() !== '0' || lines[i + 1]?.trim().toUpperCase() !== 'ACAD_TABLE') continue
    const recordEnd = findNextRecordStart(lines, i + 2, lines.length)
    const handle = findPairValue(lines, i + 2, recordEnd, '5')?.trim().toUpperCase()

    let rows = 0
    let columns = 0
    let sawRows = false
    for (let k = i + 2; k < recordEnd - 1; k += 2) {
      const code = lines[k]?.trim()
      if (code === '91' && !sawRows) {
        rows = Number(lines[k + 1])
        sawRows = true
      } else if (code === '92' && sawRows) {
        columns = Number(lines[k + 1])
        break
      }
    }
    const handleMatches = Boolean(normalizedHandle) && handle === normalizedHandle
    const signatureMatches = hasTableSignature && rows === signatureRows && columns === signatureColumns
    if (!handleMatches && !signatureMatches) {
      i = recordEnd - 2
      continue
    }
    const targetIndex = Number(patch.row) * columns + Number(patch.col)
    if (!columns || targetIndex < 0 || targetIndex >= rows * columns) {
      i = recordEnd - 2
      continue
    }

    let cellIndex = 0
    for (let j = i + 2; j < recordEnd - 1; j += 2) {
      if (lines[j]?.trim() !== '171') continue
      const cellStart = j
      const cellEnd = findNextPairCode(lines, j + 2, recordEnd, '171')
      if (cellIndex === targetIndex) {
        replaceTableCellValue(lines, cellStart, cellEnd, String(patch.value ?? ''))
        break
      }
      cellIndex += 1
    }
    // Skip the rest of this (potentially very large) table record. Continue
    // scanning because the same logical table may have another ACAD_TABLE
    // representation in model space or an anonymous block.
    i = recordEnd - 2
  }
}

function findNextPairCode(lines: string[], start: number, end: number, code: string): number {
  for (let i = start; i < end - 1; i += 2) {
    if (lines[i]?.trim() === code) return i
  }
  return end
}

function replaceTableCellValue(lines: string[], start: number, end: number, value: string): void {
  let firstContent = -1
  for (let i = start + 2; i < end - 1; i += 2) {
    const code = lines[i]?.trim()
    if (code === '1' || code === '2' || code === '302' || code === '303') {
      if (lines[i + 1] === 'CELL_VALUE' || lines[i + 1] === 'ACVALUE_END') continue
      firstContent = i
      break
    }
  }
  if (firstContent < 0) {
    lines.splice(end, 0, '1', value)
    return
  }
  lines[firstContent + 1] = value
  for (let i = firstContent + 2; i < end - 1; i += 2) {
    const code = lines[i]?.trim()
    if (code === '1' || code === '2' || code === '302' || code === '303') {
      lines[i + 1] = ''
    }
  }
}

export function acapPatchDxfEntityRecords(
  baseDxf: string,
  patches: AcApDxfEntityPatch[]
): string {
  if (!patches.length) return baseDxf
  const source = baseDxf.replace(/^\uFEFF/, '')
  const eol = source.includes('\r\n') ? '\r\n' : '\n'
  const lines = source.split(/\r?\n/)
  for (const patch of patches) {
    if (patch.mode !== 'update-coordinates-by-handle') continue
    updateCoordinatesByHandle(lines, patch.handle, patch.coordinates)
  }
  return lines.join(eol)
}

export function acapPatchDxfEntityBytes(
  baseDxf: Uint8Array,
  patches: AcApDxfEntityPatch[]
): Uint8Array {
  return binaryStringToBytes(
    acapPatchDxfEntityRecords(bytesToBinaryString(baseDxf), patches)
  )
}

function bytesToBinaryString(bytes: Uint8Array): string {
  let result = ''
  const chunkSize = 0x8000
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, Math.min(i + chunkSize, bytes.length))
    result += String.fromCharCode(...chunk)
  }
  return result
}

function binaryStringToBytes(value: string): Uint8Array {
  const bytes = new Uint8Array(value.length)
  for (let i = 0; i < value.length; i++) bytes[i] = value.charCodeAt(i) & 0xff
  return bytes
}

function encodeDxfUnicodeEscapes(value: string): string {
  const chars = Array.from(String(value ?? ''))
  return chars.map((char, index) => {
    if (/^[\x00-\x7f]$/.test(char)) return char
    const code = char.codePointAt(0) ?? 0
    const escaped = `\\U+${code.toString(16).toUpperCase().padStart(4, '0')}`
    // Some DXF readers greedily consume hexadecimal ASCII immediately after
    // a Unicode escape.  Group the escape when the next character is 0-9/A-F
    // so values such as “共15页” cannot be parsed as one oversized codepoint.
    return /^[0-9A-Fa-f]$/.test(chars[index + 1] ?? '') ? `{${escaped}}` : escaped
  }).join('')
}

const COORDINATE_CODES = new Set(['10', '20', '30', '11', '21', '31'])

function updateCoordinatesByHandle(lines: string[], handle: string, coordinates: string[]): void {
  const normalizedHandle = handle.trim().toUpperCase()
  if (!normalizedHandle || !coordinates.length) return
  for (let i = lines.length - 2; i >= 0; i--) {
    if (lines[i]?.trim() !== '0') continue
    const recordType = lines[i + 1]?.trim().toUpperCase()
    if (
      recordType === 'SECTION' ||
      recordType === 'ENDSEC' ||
      recordType === 'TABLE' ||
      recordType === 'ENDTAB' ||
      recordType === 'BLOCK' ||
      recordType === 'ENDBLK' ||
      recordType === 'EOF'
    ) {
      continue
    }
    const recordEnd = findNextRecordStart(lines, i + 2, lines.length)
    const recordHandle = findPairValue(lines, i + 2, recordEnd, '5')?.trim().toUpperCase()
    if (recordHandle !== normalizedHandle) continue
    let coordinateIndex = 0
    for (let j = i + 2; j < recordEnd - 1; j += 2) {
      if (COORDINATE_CODES.has(lines[j]?.trim())) {
        if (coordinateIndex >= coordinates.length) break
        lines[j + 1] = coordinates[coordinateIndex]
        coordinateIndex += 1
      }
    }
    return
  }
}

function replaceTextByHandle(lines: string[], handle: string, value: string, width?: number, lineSpacingFactor?: number): void {
  const normalizedHandle = handle.trim().toUpperCase()
  if (!normalizedHandle) return

  for (let i = 0; i < lines.length - 1; i += 2) {
    if (lines[i]?.trim() !== '0') continue
    const type = lines[i + 1]?.trim().toUpperCase()
    if (!TEXT_RECORD_TYPES.has(type)) continue

    const recordEnd = findNextRecordStart(lines, i + 2, lines.length)
    const recordHandle = findPairValue(lines, i + 2, recordEnd, '5')?.trim().toUpperCase()
    if (recordHandle !== normalizedHandle) continue

    if (type === 'DIMENSION') {
      replaceDimensionTextValue(lines, i + 2, recordEnd, value)
    } else {
      replaceTextValue(lines, i + 2, recordEnd, value, type === 'MTEXT')
    }
    if (type === 'MTEXT' && Number(width) > 0) {
      replaceOrInsertPair(lines, i + 2, findNextRecordStart(lines, i + 2, lines.length), '41', formatNumber(Number(width)))
    }
    if (type === 'MTEXT' && Number.isFinite(lineSpacingFactor) && Number(lineSpacingFactor) > 0) {
      replaceOrInsertPair(lines, i + 2, findNextRecordStart(lines, i + 2, lines.length), '44', formatNumber(Number(lineSpacingFactor)))
    }
    return
  }
}

function syncAuthoredDimensionDisplay(lines: string[], handle: string, value: string): void {
  const target = handle.trim().toUpperCase()
  const dimensions: Array<{ handle: string, block: string }> = []
  for (let i = 0; i < lines.length - 1; i += 2) {
    if (lines[i]?.trim() !== '0' || lines[i + 1]?.trim() !== 'DIMENSION') continue
    const end = findNextRecordStart(lines, i + 2, lines.length)
    dimensions.push({
      handle: findPairValue(lines, i + 2, end, '5')?.trim().toUpperCase() ?? '',
      block: findPairValue(lines, i + 2, end, '2')?.trim().toUpperCase() ?? ''
    })
  }
  const parent = dimensions.find(item => item.handle === target)
  const bounds = parent?.block ? findBlockEntityBounds(lines, parent.block) : undefined
  if (!parent || !bounds || value.includes('<>')) {
    throw new Error(`DIMENSION_DISPLAY_UNRESOLVED: ${handle}`)
  }
  if (dimensions.some(item => item.handle !== target && item.block === parent.block)) {
    throw new Error(`DIMENSION_DISPLAY_SHARED: ${handle}`)
  }
  const texts: Array<{ start: number, end: number, value: string }> = []
  for (let i = bounds.start; i < bounds.end - 1; i += 2) {
    if (lines[i]?.trim() !== '0' || !['TEXT', 'MTEXT', 'ATTRIB', 'ATTDEF'].includes(lines[i + 1]?.trim())) continue
    const end = findNextRecordStart(lines, i + 2, bounds.end)
    const text = readTextValue(lines, i + 2, end)
    if (text.trim()) texts.push({ start: i + 2, end, value: text })
  }
  // ODA sometimes writes the diameter glyph separately. Resolve only within
  // this exact dimension block, never by a numeric substring across the DWG.
  const plain = (text: string): string => text
    .replace(/\\U\+([0-9a-f]{4})/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/\\[fFhHwWcCaA][^;]*;/g, '').replace(/[{}\s]/g, '')
  const isDiameter = (text: string): boolean => /^(?:%%c|[ØΦφ∅]|Ã˜|Î¦|Ï†)$/i.test(plain(text))
  const markers = texts.filter(item => isDiameter(item.value))
  const candidates = texts.filter(item => !isDiameter(item.value))
  if (candidates.length !== 1 || markers.length > 1) {
    throw new Error(`DIMENSION_DISPLAY_AMBIGUOUS: ${handle} (${candidates.length} texts)`)
  }
  const item = candidates[0]
  // Replace the entire old authored value (including its old tolerance), but
  // retain leading MTEXT font/width formatting and entity placement/geometry.
  const prefix = item.value.match(/^(?:\{|\\[fFhHwWcCaA][^;]*;)*/)?.[0] ?? ''
  const suffix = '}'.repeat((prefix.match(/\{/g) ?? []).length)
  let displayed = value
  if (markers.length) {
    displayed = displayed.replace(/^(?:%%[cC]|[ØΦφ∅]|\{?\\U\+(?:03A6|2205|00D8)\}?)/i, '')
  }
  replaceTextValue(lines, item.start, item.end, `${prefix}${displayed}${suffix}`)
}

function syncAuditedSingleColumnWidth(record: string[], width: number): void {
  // R2010 MTEXT may duplicate group 41 in its ACAD column XDATA. Leaving
  // that width stale makes ODA/AutoCAD restore the old frame and shift its
  // center after a save, even though the ordinary width/position were patched.
  const begin = record.indexOf('ACAD_MTEXT_COLUMN_INFO_BEGIN')
  if (begin < 0) return
  const end = record.indexOf('ACAD_MTEXT_COLUMN_INFO_END', begin + 1)
  if (end < 0) throw new Error('Audited MTEXT column metadata is incomplete')
  let count: number | undefined
  let widthIndex: number | undefined
  for (let i = begin + 1; i < end - 3; i += 2) {
    if (record[i].trim() !== '1070') continue
    const tag = Number(record[i + 1])
    if (tag === 76 && record[i + 2].trim() === '1070') count = Number(record[i + 3])
    if (tag === 48 && record[i + 2].trim() === '1040') widthIndex = i + 3
  }
  if (count !== 1 || widthIndex === undefined) {
    throw new Error('Audited MTEXT layout requires a single column')
  }
  record[widthIndex] = formatNumber(width)
}

function applyAuditedTextLayout(lines: string[], patch: Extract<AcApDxfTextPatch, { mode: 'audited-text-layout' }>): void {
  for (let i = 0; i < lines.length - 1; i += 2) {
    if (lines[i].trim() !== '0') continue
    const end = findNextRecordStart(lines, i + 2, lines.length)
    if (findPairValue(lines, i + 2, end, '5')?.trim().toUpperCase() !== patch.handle.toUpperCase()) continue
    if (lines[i + 1].trim() !== patch.expectedType) throw new Error('Audited layout source type mismatch')
    let record = lines.slice(i, end)
    if (patch.convertToMText) {
      const subclass = record.findIndex((code, j) => j % 2 === 0 && code.trim() === '100' && record[j + 1]?.trim() === 'AcDbText')
      if (patch.expectedType !== 'TEXT' || subclass < 0 || !(Number(patch.width) > 0)) throw new Error('Invalid audited TEXT conversion')
      // Retain handle, owner, layer and entity display attributes, replace only
      // the TEXT-specific subclasses. No duplicate entity is appended.
      record = [...record.slice(0, subclass), '100', 'AcDbMText', '1', patch.value]
      record[1] = 'MTEXT'
    } else {
      replaceTextValue(record, 2, record.length, patch.value)
    }
    const pairs: Array<[string, string]> = [
      ['10', formatNumber(patch.position.x)], ['20', formatNumber(patch.position.y)],
      ['30', formatNumber(patch.position.z ?? 0)], ['40', formatNumber(patch.height)]
    ]
    if (patch.width !== undefined) pairs.push(['41', formatNumber(patch.width)])
    if (patch.attachmentPoint !== undefined) pairs.push(['71', String(patch.attachmentPoint)])
    if (patch.styleName) pairs.push(['7', patch.styleName])
    for (const [code, value] of pairs) replaceOrInsertPair(record, 2, record.length, code, value)
    if (patch.width !== undefined) syncAuditedSingleColumnWidth(record, patch.width)
    lines.splice(i, end - i, ...record)
    return
  }
  throw new Error(`Audited layout handle ${patch.handle} missing from source DXF`)
}

function replaceDimensionByHandle(
  lines: string[],
  handle: string,
  value: string,
  nominal: string,
  clearTolerance = false
): void {
  const normalizedHandle = handle.trim().toUpperCase()
  if (!normalizedHandle) return

  let blockName = ''
  for (let i = 0; i < lines.length - 1; i += 2) {
    if (lines[i]?.trim() !== '0' || lines[i + 1]?.trim().toUpperCase() !== 'DIMENSION') continue
    const recordEnd = findNextRecordStart(lines, i + 2, lines.length)
    const recordHandle = findPairValue(lines, i + 2, recordEnd, '5')?.trim().toUpperCase()
    if (recordHandle !== normalizedHandle) continue
    blockName = findPairValue(lines, i + 2, recordEnd, '2')?.trim() ?? ''
    break
  }
  let parentValue = clearTolerance ? '<>' : value
  const blockBounds = blockName ? findBlockEntityBounds(lines, blockName) : undefined
  const blockTexts: Array<{ start: number, end: number, value: string }> = []
  if (blockBounds) {
    for (let i = blockBounds.start; i < blockBounds.end - 1; i += 2) {
      if (lines[i]?.trim() !== '0') continue
      const type = lines[i + 1]?.trim().toUpperCase()
      if (!['TEXT', 'MTEXT', 'ATTRIB', 'ATTDEF'].includes(type)) continue
      const recordEnd = findNextRecordStart(lines, i + 2, blockBounds.end)
      const current = readTextValue(lines, i + 2, recordEnd)
      blockTexts.push({ start: i + 2, end: recordEnd, value: current })
    }
  }
  const hasSeparateDiameterMarker = blockTexts.some(item =>
    /^(?:%%[cC]|[ØΦφ])$/.test(item.value.replace(/[{}\s]/g, ''))
  )
  const blockValue = hasSeparateDiameterMarker
    ? value.replace(/^(?:%%[cC]|[ØΦφ])/, '')
    : value
  if (hasSeparateDiameterMarker && !clearTolerance) parentValue = blockValue
  for (const item of blockTexts) {
    const updated = clearTolerance
      ? clearDimensionTolerance(item.value, nominal, blockValue)
      : replaceDimensionNominal(item.value, nominal, blockValue)
    if (updated == null) continue
    replaceTextValue(lines, item.start, item.end, updated)
    break
  }

  // Locate the parent again after the optional block edit so group-code
  // insertion remains correct even for a non-standard section order.
  for (let i = 0; i < lines.length - 1; i += 2) {
    if (lines[i]?.trim() !== '0' || lines[i + 1]?.trim().toUpperCase() !== 'DIMENSION') continue
    const recordEnd = findNextRecordStart(lines, i + 2, lines.length)
    const recordHandle = findPairValue(lines, i + 2, recordEnd, '5')?.trim().toUpperCase()
    if (recordHandle !== normalizedHandle) continue
    replaceDimensionTextValue(lines, i + 2, recordEnd, parentValue)
    return
  }
}

function clearDimensionTolerance(current: string, nominal: string, value: string): string | undefined {
  const rawNominal = nominal.trim()
  if (!current || !rawNominal) return undefined
  const numericNominal = rawNominal.replace(/^(?:%%[cC]|[ØΦφ])/, '')
  const candidates = Array.from(new Set([
    rawNominal,
    rawNominal.replace(/^[ØΦφ]/, '%%c'),
    numericNominal
  ].filter(Boolean))).sort((left, right) => right.length - left.length)

  for (const candidate of candidates) {
    let index = current.indexOf(candidate)
    if (index < 0) index = current.toLowerCase().indexOf(candidate.toLowerCase())
    if (index < 0) continue
    let start = index
    if (/^(?:%%[cC]|[ØΦφ])/.test(value) && /^%%[cC]$/i.test(current.slice(Math.max(0, index - 3), index))) {
      start = index - 3
    } else if (/^(?:%%[cC]|[ØΦφ])/.test(value) && /[ØΦφ]/.test(current.slice(Math.max(0, index - 1), index))) {
      start = index - 1
    }
    // Everything after the nominal in a generated dimension block is its
    // tolerance/control suffix.  Dropping it preserves the existing style
    // prefix while restoring the clean nominal display.
    return `${current.slice(0, start)}${value}`
  }
  return undefined
}

function findBlockEntityBounds(lines: string[], blockName: string): { start: number, end: number } | undefined {
  const targetName = blockName.trim().toUpperCase()
  if (!targetName) return undefined
  for (let i = 0; i < lines.length - 1; i += 2) {
    if (lines[i]?.trim() !== '0' || lines[i + 1]?.trim().toUpperCase() !== 'BLOCK') continue
    const headerEnd = findNextRecordStart(lines, i + 2, lines.length)
    const name = findPairValue(lines, i + 2, headerEnd, '2')?.trim().toUpperCase()
    if (name !== targetName) continue
    for (let j = headerEnd; j < lines.length - 1; j += 2) {
      if (lines[j]?.trim() === '0' && lines[j + 1]?.trim().toUpperCase() === 'ENDBLK') {
        return { start: headerEnd, end: j }
      }
    }
    return undefined
  }
  return undefined
}

function replaceDimensionNominal(current: string, nominal: string, value: string): string | undefined {
  const rawNominal = nominal.trim()
  if (!current || !rawNominal) return undefined
  const numericNominal = rawNominal.replace(/^(?:%%[cC]|[ØΦφ])/, '')
  const candidates = Array.from(new Set([
    rawNominal,
    rawNominal.replace(/^[ØΦφ]/, '%%c'),
    numericNominal
  ].filter(Boolean))).sort((left, right) => right.length - left.length)

  for (const candidate of candidates) {
    let index = current.indexOf(candidate)
    if (index < 0) index = current.toLowerCase().indexOf(candidate.toLowerCase())
    if (index < 0) continue
    let start = index
    if (/^(?:%%[cC]|[ØΦφ])/.test(value) && /^%%[cC]$/i.test(current.slice(Math.max(0, index - 3), index))) {
      start = index - 3
    } else if (/^(?:%%[cC]|[ØΦφ])/.test(value) && /[ØΦφ]/.test(current.slice(Math.max(0, index - 1), index))) {
      start = index - 1
    }
    return `${current.slice(0, start)}${value}${current.slice(index + candidate.length)}`
  }
  return undefined
}

function replaceDimensionTextValue(lines: string[], start: number, end: number, value: string): void {
  for (let i = start; i < end - 1; i += 2) {
    if (lines[i]?.trim() !== '1') continue
    lines[i + 1] = value
    return
  }
  // Group code 1 belongs to the AcDbDimension subclass. Inserting it after
  // AcDbAlignedDimension/AcDbRotatedDimension or after XDATA makes ODA ignore
  // the override during DXF -> DWG conversion.
  let sawDimensionSubclass = false
  for (let i = start; i < end - 1; i += 2) {
    const code = lines[i]?.trim()
    const pairValue = lines[i + 1]?.trim()
    if (code === '100' && pairValue === 'AcDbDimension') {
      sawDimensionSubclass = true
      continue
    }
    if (!sawDimensionSubclass) continue
    if ((code === '100' && pairValue !== 'AcDbDimension') || code === '1001') {
      lines.splice(i, 0, '1', value)
      return
    }
  }
  lines.splice(end, 0, '1', value)
}

function replaceOrInsertPair(
  lines: string[],
  start: number,
  end: number,
  code: string,
  value: string
): void {
  for (let index = start; index < end - 1; index += 2) {
    if (lines[index]?.trim() !== code) continue
    lines[index + 1] = value
    return
  }
  let insertAt = end
  for (let index = start; index < end - 1; index += 2) {
    if (lines[index]?.trim() !== '1') continue
    insertAt = index
    break
  }
  lines.splice(insertAt, 0, code, value)
}

function replaceTextByContent(
  lines: string[],
  oldText: string,
  value: string,
  exact: boolean,
  replaceAll: boolean
): void {
  const normalizedOld = acapNormalizeDxfTextForMatch(oldText)
  if (!normalizedOld) return

  for (let i = 0; i < lines.length - 1; i += 2) {
    if (lines[i]?.trim() !== '0') continue
    const type = lines[i + 1]?.trim().toUpperCase()
    if (!TEXT_RECORD_TYPES.has(type)) continue

    const recordEnd = findNextRecordStart(lines, i + 2, lines.length)
    const current = readTextValue(lines, i + 2, recordEnd)
    if (!current) continue

    const matches = exact ? current === oldText : acapNormalizeDxfTextForMatch(current) === normalizedOld
    if (!matches) continue

    replaceTextValue(lines, i + 2, recordEnd, value, type === 'MTEXT')
    if (!replaceAll) return
    i = findNextRecordStart(lines, i + 2, lines.length) - 2
  }
}

function appendTextEntity(lines: string[], patch: Extract<AcApDxfTextPatch, { mode: 'append-text' }>): void {
  const blockName = patch.blockName?.trim()
  const blockHandle = patch.blockHandle?.trim()
  const blockTarget = blockName || blockHandle ? findBlockInsertTarget(lines, blockName, blockHandle) : undefined
  const insertAt = blockTarget?.insertAt ?? (() => {
    const entitiesEnd = findSectionEnd(lines, 'ENTITIES')
    return entitiesEnd < 0 ? lines.length : entitiesEnd
  })()

  const handle = patch.handle?.trim().toUpperCase() || nextHandle(lines)
  const layer = patch.layer ?? '0'
  const height = Number(patch.height) > 0 ? Number(patch.height) : 2.5
  const x = Number(patch.position.x)
  const y = Number(patch.position.y)
  const z = Number(patch.position.z ?? 0)
  const entityType = patch.entityType === 'MTEXT' ? 'MTEXT' : 'TEXT'
  const ownerHandle = blockTarget?.ownerHandle ?? findModelSpaceBlockRecordHandle(lines) ?? '0'
  const attachmentPoint = Number(patch.attachmentPoint)

  const record = [
    '0', entityType,
    '5', handle,
    '330', ownerHandle,
    '100', 'AcDbEntity',
    '8', layer,
    '100', entityType === 'MTEXT' ? 'AcDbMText' : 'AcDbText',
    '10', formatNumber(x),
    '20', formatNumber(y),
    '30', formatNumber(z),
    '40', formatNumber(height),
    ...(patch.styleName ? ['7', patch.styleName] : []),
    ...(entityType === 'MTEXT'
      ? ['41', formatNumber(Number(patch.width) > 0 ? Number(patch.width) : 0)]
      : Number(patch.widthFactor) > 0
        ? ['41', formatNumber(Number(patch.widthFactor))]
        : []),
    ...(entityType === 'MTEXT' && attachmentPoint >= 1 && attachmentPoint <= 9
      ? ['71', String(Math.trunc(attachmentPoint))]
      : []),
    ...(entityType === 'MTEXT' && Number.isFinite(patch.lineSpacingFactor) && Number(patch.lineSpacingFactor) > 0
      ? ['44', formatNumber(Number(patch.lineSpacingFactor))]
      : []),
    ...textValuePairs(String(patch.value ?? ''), entityType === 'MTEXT'),
    ...(entityType === 'TEXT' && patch.middleCenter ? [
      '72', '1', '11', formatNumber(x), '21', formatNumber(y), '31', formatNumber(z)
    ] : []),
    // AcDbText has two subclass sections in ASCII DXF. AutoCAD 2010 rejects
    // the entire drawing with "AcDbText requires class separator" when the
    // second marker is omitted, even when no alignment codes follow it.
    ...(entityType === 'TEXT' ? ['100', 'AcDbText', ...(patch.middleCenter ? ['73', '2'] : [])] : [])
  ]

  lines.splice(insertAt, 0, ...record)
  advanceHandseed(lines, handle)
}

function appendCircleEntity(lines: string[], patch: Extract<AcApDxfTextPatch, { mode: 'append-circle' }>): void {
  const radius = Number(patch.radius)
  const x = Number(patch.position.x)
  const y = Number(patch.position.y)
  const z = Number(patch.position.z ?? 0)
  if (![radius, x, y, z].every(Number.isFinite) || radius <= 0) return

  const blockName = patch.blockName?.trim()
  const blockHandle = patch.blockHandle?.trim()
  const blockTarget = blockName || blockHandle ? findBlockInsertTarget(lines, blockName, blockHandle) : undefined
  const insertAt = blockTarget?.insertAt ?? (() => {
    const entitiesEnd = findSectionEnd(lines, 'ENTITIES')
    return entitiesEnd < 0 ? lines.length : entitiesEnd
  })()
  const handle = patch.handle?.trim().toUpperCase() || nextHandle(lines)
  const ownerHandle = blockTarget?.ownerHandle ?? findModelSpaceBlockRecordHandle(lines) ?? '0'
  const record = [
    '0', 'CIRCLE',
    '5', handle,
    '330', ownerHandle,
    '100', 'AcDbEntity',
    '8', patch.layer ?? '0',
    '100', 'AcDbCircle',
    '10', formatNumber(x),
    '20', formatNumber(y),
    '30', formatNumber(z),
    '40', formatNumber(radius)
  ]
  lines.splice(insertAt, 0, ...record)
  advanceHandseed(lines, handle)
}

function assertCleanBubbleSource(lines: string[], prefix: string): void {
  if (!prefix.trim()) throw new Error('BUBBLE_SOURCE_PREFIX_EMPTY')
  for (let i = 0; i < lines.length - 1; i += 2) {
    if (lines[i].trim() !== '0' || !['BLOCK', 'BLOCK_RECORD'].includes(lines[i + 1].trim())) continue
    const end = findNextRecordStart(lines, i + 2, lines.length)
    const name = findPairValue(lines, i + 2, end, '2') ?? ''
    if (name.toUpperCase().startsWith(prefix.toUpperCase())) {
      // Existing numbered drawings are outside the clean-input contract.
      // Never delete source blocks/dictionaries or fall back to full serialization.
      throw new Error(`BUBBLE_SOURCE_ALREADY_NUMBERED: ${name}`)
    }
  }
}

/** Add only the six records needed by a bubble; keep original CAD objects intact. */
function appendBubbleBlock(lines: string[], patch: Extract<AcApDxfTextPatch, { mode: 'append-bubble-block' }>): void {
  const { blockName, number, radius, textHeight, layer, color } = patch
  const { x, y, z = 0 } = patch.position
  if (!blockName || /[\r\n]/.test(blockName + layer) || !Number.isInteger(number) || number <= 0 ||
      ![x, y, z, radius, textHeight, color].every(Number.isFinite) || radius <= 0 || textHeight <= 0 ||
      !Number.isInteger(color) || color < 0 || color > 256) throw new Error('BUBBLE_PATCH_INVALID')
  const owner = findModelSpaceBlockRecordHandle(lines)
  let tableStart = -1
  let tableEnd = -1
  let tableHandle: string | undefined
  let countIndex = -1
  for (let i = 0; i < lines.length - 1; i += 2) {
    if (lines[i].trim() !== '0') continue
    const end = findNextRecordStart(lines, i + 2, lines.length)
    const type = lines[i + 1].trim()
    const name = findPairValue(lines, i + 2, end, '2')
    if ((type === 'BLOCK_RECORD' || type === 'BLOCK') && name?.toUpperCase() === blockName.toUpperCase()) {
      throw new Error(`BUBBLE_BLOCK_COLLISION: ${blockName}`)
    }
    if (type === 'TABLE' && name === 'BLOCK_RECORD') {
      tableStart = i
      tableHandle = findPairValue(lines, i + 2, end, '5')
      for (let j = i + 2; j < end; j += 2) if (lines[j].trim() === '70') countIndex = j + 1
    }
    if (tableStart >= 0 && tableEnd < 0 && type === 'ENDTAB') tableEnd = i
  }
  if (!owner || !tableHandle || tableEnd < 0 || countIndex < 0 ||
      findSectionEnd(lines, 'BLOCKS') < 0 || findSectionEnd(lines, 'ENTITIES') < 0) {
    throw new Error('BUBBLE_SOURCE_STRUCTURE_MISSING')
  }
  const first = Number.parseInt(nextHandle(lines), 16)
  const [record, begin, circle, text, end, insert] = Array.from({ length: 6 }, (_, i) => (first + i).toString(16).toUpperCase())
  const entity = (type: string, handle: string, parent: string) => [
    '0', type, '5', handle, '330', parent, '100', 'AcDbEntity', '8', layer, '62', String(color)
  ]
  const origin = ['10', '0', '20', '0', '30', '0']
  lines[countIndex] = String(Number(lines[countIndex]) + 1)
  lines.splice(tableEnd, 0,
    '0', 'BLOCK_RECORD', '5', record, '330', tableHandle,
    '100', 'AcDbSymbolTableRecord', '100', 'AcDbBlockTableRecord', '2', blockName,
    '70', '0', '280', '1', '281', '0')
  lines.splice(findSectionEnd(lines, 'BLOCKS'), 0,
    ...entity('BLOCK', begin, record), '100', 'AcDbBlockBegin', '2', blockName, '70', '0',
    ...origin, '3', blockName, '1', '',
    ...entity('CIRCLE', circle, record), '100', 'AcDbCircle', ...origin, '40', formatNumber(radius),
    ...entity('MTEXT', text, record), '100', 'AcDbMText', ...origin,
    '40', formatNumber(textHeight), '41', formatNumber(radius * 2), '71', '5', '72', '1', '1', String(number),
    ...entity('ENDBLK', end, record), '100', 'AcDbBlockEnd')
  lines.splice(findSectionEnd(lines, 'ENTITIES'), 0,
    ...entity('INSERT', insert, owner), '100', 'AcDbBlockReference', '2', blockName,
    '10', formatNumber(x), '20', formatNumber(y), '30', formatNumber(z),
    '41', '1', '42', '1', '43', '1', '50', '0')
  advanceHandseed(lines, insert)
}

function findModelSpaceBlockRecordHandle(lines: string[]): string | undefined {
  for (let i = 0; i < lines.length - 1; i += 2) {
    if (lines[i]?.trim() !== '0' || lines[i + 1]?.trim().toUpperCase() !== 'BLOCK_RECORD') continue
    const recordEnd = findNextRecordStart(lines, i + 2, lines.length)
    const name = findPairValue(lines, i + 2, recordEnd, '2')?.trim().toUpperCase()
    if (name !== '*MODEL_SPACE') continue
    return findPairValue(lines, i + 2, recordEnd, '5')?.trim().toUpperCase()
  }
  return undefined
}

function advanceHandseed(lines: string[], insertedHandle: string): void {
  const inserted = Number.parseInt(insertedHandle, 16)
  if (!Number.isFinite(inserted)) return
  for (let i = 0; i < lines.length - 3; i += 2) {
    if (lines[i]?.trim() !== '9' || lines[i + 1]?.trim().toUpperCase() !== '$HANDSEED') continue
    if (lines[i + 2]?.trim() !== '5') return
    const current = Number.parseInt(lines[i + 3]?.trim() ?? '', 16)
    if (!Number.isFinite(current) || current <= inserted) {
      lines[i + 3] = (inserted + 1).toString(16).toUpperCase()
    }
    return
  }
}

function findBlockInsertTarget(lines: string[], blockName?: string, blockHandle?: string): { insertAt: number, ownerHandle: string } | undefined {
  for (let i = 0; i < lines.length - 1; i += 2) {
    if (lines[i]?.trim() !== '0' || lines[i + 1]?.trim().toUpperCase() !== 'BLOCK') continue
    const headerEnd = findNextRecordStart(lines, i + 2, lines.length)
    const name = findPairValue(lines, i + 2, headerEnd, '2')?.trim()
    const ownerHandle = findPairValue(lines, i + 2, headerEnd, '5')?.trim().toUpperCase() || '0'
    const blockRecordHandle = findPairValue(lines, i + 2, headerEnd, '330')?.trim().toUpperCase() || ''
    const matchesHandle = !!blockHandle && (ownerHandle === blockHandle.toUpperCase() || blockRecordHandle === blockHandle.toUpperCase())
    const matchesName = !!blockName && !!name && (name === blockName || name.toUpperCase() === blockName.toUpperCase())
    if (!matchesHandle && !matchesName) continue
    for (let j = headerEnd; j < lines.length - 1; j += 2) {
      if (lines[j]?.trim() === '0' && lines[j + 1]?.trim().toUpperCase() === 'ENDBLK') {
        return { insertAt: j, ownerHandle }
      }
    }
    return undefined
  }
  return undefined
}

function deleteEntityByHandle(
  lines: string[],
  handle: string,
  expectedType?: 'TEXT' | 'MTEXT'
): void {
  const normalizedHandle = handle.trim().toUpperCase()
  if (!normalizedHandle) return

  for (let i = 0; i < lines.length - 1; i += 2) {
    if (lines[i]?.trim() !== '0') continue
    const type = lines[i + 1]?.trim().toUpperCase()
    if (expectedType && type !== expectedType) continue
    const recordEnd = findNextRecordStart(lines, i + 2, lines.length)
    const recordHandle = findPairValue(lines, i + 2, recordEnd, '5')?.trim().toUpperCase()
    if (recordHandle !== normalizedHandle) continue
    lines.splice(i, recordEnd - i)
    return
  }
}

function textValuePairs(value: string, mtext: boolean): string[] {
  // Literal line breaks cannot occur in a DXF group value. MTEXT uses \\P.
  const normalized = value.replace(/\r\n?|\n/g, mtext ? '\\P' : ' ')
  if (!mtext) return ['1', normalized]
  const pairs: string[] = []
  let offset = 0
  while (normalized.length - offset > 250) {
    pairs.push('3', normalized.slice(offset, offset + 250))
    offset += 250
  }
  pairs.push('1', normalized.slice(offset))
  return pairs
}

function replaceTextValue(
  lines: string[],
  start: number,
  end: number,
  value: string,
  replaceMTextChunks = false
): void {
  if (replaceMTextChunks) {
    const textPairs: number[] = []
    for (let i = start; i < end - 1; i += 2) {
      const code = lines[i]?.trim()
      if (code === '1' || code === '3') textPairs.push(i)
    }
    if (textPairs.length) {
      const insertAt = textPairs[0]
      for (let i = textPairs.length - 1; i >= 0; i -= 1) {
        lines.splice(textPairs[i], 2)
      }
      lines.splice(insertAt, 0, ...textValuePairs(value, true))
      return
    }
  }
  for (let i = start; i < end - 1; i += 2) {
    const code = lines[i]?.trim()
    if (code === '1') {
      lines[i + 1] = value.replace(/\r\n?|\n/g, replaceMTextChunks ? '\\P' : ' ')
      return
    }
  }

  let sawTextCode = false
  for (let i = end - 2; i >= start; i -= 2) {
    if (lines[i]?.trim() === '3') {
      lines[i + 1] = sawTextCode ? '' : value
      sawTextCode = true
    }
  }
  if (sawTextCode) return

  lines.splice(end, 0, '1', value)
}

function readTextValue(lines: string[], start: number, end: number): string {
  const parts: string[] = []
  for (let i = start; i < end - 1; i += 2) {
    const code = lines[i]?.trim()
    if (code === '1' || code === '3') {
      const value = lines[i + 1] ?? ''
      if (value) parts.push(value)
    }
  }
  return parts.join('')
}

function findNextRecordStart(lines: string[], start: number, end: number): number {
  for (let i = start; i < end - 1; i += 2) {
    if (lines[i]?.trim() === '0') return i
  }
  return end
}

function findPairValue(lines: string[], start: number, end: number, code: string): string | undefined {
  for (let i = start; i < end - 1; i += 2) {
    if (lines[i]?.trim() === code) return lines[i + 1]
  }
  return undefined
}

function findSectionEnd(lines: string[], sectionName: string): number {
  for (let i = 0; i < lines.length - 3; i += 2) {
    if (
      lines[i]?.trim() === '0' &&
      lines[i + 1]?.trim().toUpperCase() === 'SECTION' &&
      lines[i + 2]?.trim() === '2' &&
      lines[i + 3]?.trim().toUpperCase() === sectionName.toUpperCase()
    ) {
      for (let j = i + 4; j < lines.length - 1; j += 2) {
        if (lines[j]?.trim() === '0' && lines[j + 1]?.trim().toUpperCase() === 'ENDSEC') {
          return j
        }
      }
      return lines.length
    }
  }
  return -1
}

function nextHandle(lines: string[]): string {
  let max = 0
  for (let i = 0; i < lines.length - 1; i += 2) {
    const code = lines[i]?.trim()
    if (code !== '5' && code !== '105') continue
    const value = lines[i + 1]?.trim()
    if (!/^[0-9a-f]+$/i.test(value)) continue
    max = Math.max(max, Number.parseInt(value, 16))
  }
  return Math.max(1, max + 1).toString(16).toUpperCase()
}

/** Shared by persisted cleanup and its live-preview counterpart. */
export function acapNormalizeDxfTextForMatch(value: string): string {
  return value
    .replace(/\\P/g, ' ')
    .replace(/\{\\[^;]+;/g, '')
    .replace(/[{}]/g, '')
    .replace(/\\[A-Za-z][^;]*;?/g, '')
    .replace(/[\\_*\s]/g, '')
    .toLowerCase()
}

function formatNumber(value: number): string {
  if (!Number.isFinite(value)) return '0'
  return String(Math.round(value * 1e6) / 1e6)
}
