export const ACAP_AUTOCAD_2010_DXF_VERSION = 'AC1024'
const AUTOCAD_2010_UNSTABLE_HEADER_VARS = new Set([
  '$CETRANSPARENCY',
  '$CMLEADERSTYLE',
  '$HPBACKGROUNDCOLOR',
  '$HPCOLOR',
  '$HPLAYER',
  '$HPTRANSPARENCY'
])
const AUTOCAD_2010_LINEWEIGHTS = [
  -3, -2, -1, 0, 5, 9, 13, 15, 18, 20, 25, 30, 35, 40, 50, 53, 60, 70,
  80, 90, 100, 106, 120, 140, 158, 200, 211
] as const
const AUTOCAD_2010_LINEWEIGHT_SET = new Set<number>(AUTOCAD_2010_LINEWEIGHTS)

/**
 * Track A helper: `dxfOut` then `acapNormalizeDxfForAutoCad2010`.
 * Raw `database.dxfOut` alone is not always ODA-readable (HANDSEED / dictionaries).
 */
export function acapDxfOutForAutoCad2010(
  // Loose typing: data-model AcDbDatabase.dxfOut overload is wider than we need.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  database: { dxfOut: (...args: any[]) => string | Uint8Array },
  options: { preserveAcadTables?: boolean } = { preserveAcadTables: true }
): string | Uint8Array {
  return acapNormalizeDxfForAutoCad2010(
    database.dxfOut(undefined, 6, ACAP_AUTOCAD_2010_DXF_VERSION),
    options
  )
}

export function acapNormalizeDxfForAutoCad2010(
  dxfContent: string | Uint8Array,
  options: { preserveAcadTables?: boolean } = { preserveAcadTables: true }
): string | Uint8Array {
  const isBinary = typeof dxfContent !== 'string'
  const source = isBinary ? new TextDecoder().decode(dxfContent) : dxfContent
  const eol = source.includes('\r\n') ? '\r\n' : '\n'
  const lines = source.split(/\r?\n/)
  const headerStart = findHeaderStart(lines)
  if (headerStart < 0) return dxfContent
  const headerEnd = findHeaderEnd(lines, headerStart)
  if (headerEnd < 0) return dxfContent
  const result: string[] = []
  for (let i = 0; i < lines.length; i++) {
    if (i > headerStart && i < headerEnd && isHeaderVarStart(lines, i)) {
      const varName = normalizeHeaderVarName(lines[i + 1])
      if (AUTOCAD_2010_UNSTABLE_HEADER_VARS.has(varName)) {
        i = skipHeaderVarValue(lines, i + 2) - 1
        continue
      }
      if (varName === '$LWDISPLAY' && lines[i + 2]?.trim() === '70') {
        result.push(lines[i], lines[i + 1], '290')
        if (i + 3 < lines.length) {
          result.push(lines[i + 3])
          i += 3
          continue
        }
      }
      if (
        varName === '$CECOLOR' &&
        lines[i + 2]?.trim() === '62' &&
        lines[i + 3]?.trim() === '0'
      ) {
        result.push(lines[i], lines[i + 1], lines[i + 2], '256')
        i += 3
        continue
      }
    }
    result.push(lines[i])
  }
  const normalizedHeaderEnd = findHeaderEnd(result, headerStart)
  ensureLayerPlotStyleNames(result, headerStart, normalizedHeaderEnd)
  ensureDimStyleTableSubclass(result)
  ensureSymbolTableSubclass(result, 'STYLE', 'AcDbSymbolTable')
  normalizeTextStyleFonts(result)
  if (!options.preserveAcadTables) {
    removeRecordsByType(result, 'ACAD_TABLE')
  }
  normalizeLineweights(result)
  normalizeLinetypeShapeFlags(result)
  normalizeTextStyleNames(result)
  normalizeTextEntities(result)
  normalizeDimensionEntities(result)
  removeDanglingBlockInsertReferences(result)
  ensureBlockRecordFirstEntityReferences(result)
  wrapBlockRecordExtensionDictionaries(result)
  normalizeHatchSeedPoints(result)
  removeLeaderEntities(result)
  ensureGroupDictionary(result, headerStart, normalizedHeaderEnd)
  ensureNamedObjectsDictionary(result, headerStart, normalizedHeaderEnd)
  normalizeObjectOwners(result)
  normalizeLayoutViewportReferences(result)
  normalizeViewportAmbientLightColors(result)
  normalizeInvalidTransparencyValues(result)
  updateHandseed(result, headerStart, normalizedHeaderEnd)
  const normalized = result.join(eol)
  return isBinary ? new TextEncoder().encode(normalized) : normalized
}
function findHeaderStart(lines: string[]): number {
  for (let i = 0; i < lines.length - 1; i++) {
    if (lines[i].trim() === '2' && lines[i + 1].trim().toUpperCase() === 'HEADER') {
      return i + 1
    }
  }
  return -1
}
function findHeaderEnd(lines: string[], start: number): number {
  for (let i = start + 1; i < lines.length - 1; i += 2) {
    if (lines[i].trim() === '0' && lines[i + 1].trim().toUpperCase() === 'ENDSEC') {
      return i
    }
  }
  return -1
}
function isHeaderVarStart(lines: string[], index: number): boolean {
  return lines[index]?.trim() === '9' && !!lines[index + 1]
}
function normalizeHeaderVarName(value: string | undefined): string {
  return (value ?? '').trim().toUpperCase()
}
function skipHeaderVarValue(lines: string[], firstValueIndex: number): number {
  let index = firstValueIndex
  while (index < lines.length) {
    const code = lines[index]?.trim()
    if (code === '0' || code === '9') break
    index += 2
  }
  return index
}
function updateHandseed(lines: string[], headerStart: number, headerEnd: number): void {
  const nextHandle = findNextHandle(lines, headerStart, headerEnd)
  if (!nextHandle) return
  for (let i = headerStart + 1; i < headerEnd - 2; i++) {
    if (
      lines[i]?.trim() === '9' &&
      normalizeHeaderVarName(lines[i + 1]) === '$HANDSEED'
    ) {
      lines[i + 2] = '5'
      lines[i + 3] = nextHandle
      return
    }
  }
}
function findNextHandle(lines: string[], headerStart: number, headerEnd: number): string | undefined {
  let maxHandle = 0
  for (let i = 0; i < lines.length - 1; i += 2) {
    if (i > headerStart && i < headerEnd) continue
    const code = lines[i]?.trim()
    if (code !== '5' && code !== '105') continue
    const handleValue = lines[i + 1]?.trim()
    if (!handleValue || !/^[0-9a-f]+$/i.test(handleValue)) continue
    const numericHandle = Number.parseInt(handleValue, 16)
    if (Number.isFinite(numericHandle)) {
      maxHandle = Math.max(maxHandle, numericHandle)
    }
  }
  if (maxHandle <= 0) return undefined
  return Math.trunc(maxHandle + 1).toString(16).toUpperCase()
}
function ensureLayerPlotStyleNames(lines: string[], headerStart: number, headerEnd: number): void {
  const layerRanges = findLayerRecordRanges(lines)
  if (!layerRanges.length) return
  const plotStyleHandle =
    findExistingPlotStyleNameHandle(lines) ??
    createDefaultPlotStyleNameObjects(lines, headerStart, headerEnd)
  if (!plotStyleHandle) return
  for (const range of [...layerRanges].reverse()) {
    if (hasGroupCode(lines, range.start, range.end, '390')) continue
    const insertAt =
      findPairIndex(lines, range.start, range.end, '370') ??
      findPairIndex(lines, range.start, range.end, '440') ??
      range.end
    const offset = lines[insertAt]?.trim() === '370' ? 2 : 0
    lines.splice(insertAt + offset, 0, '390', plotStyleHandle)
  }
}
function findLayerRecordRanges(lines: string[]): Array<{ start: number; end: number }> {
  const table = findNamedTableRange(lines, 'LAYER')
  if (!table) return []
  const ranges: Array<{ start: number; end: number }> = []
  for (let i = table.start; i < table.end - 1; i++) {
    if (lines[i]?.trim() !== '0' || lines[i + 1]?.trim().toUpperCase() !== 'LAYER') {
      continue
    }
    ranges.push({
      start: i,
      end: findNextRecordStart(lines, i + 2, table.end)
    })
  }
  return ranges
}
function findNamedTableRange(lines: string[], tableName: string): { start: number; end: number } | undefined {
  for (let i = 0; i < lines.length - 3; i++) {
    if (lines[i]?.trim() !== '0' || lines[i + 1]?.trim().toUpperCase() !== 'TABLE') {
      continue
    }
    const headerEnd = Math.min(i + 24, lines.length - 1)
    for (let j = i + 2; j < headerEnd; j++) {
      if (
        lines[j]?.trim() === '2' &&
        lines[j + 1]?.trim().toUpperCase() === tableName
      ) {
        return {
          start: i + 2,
          end: findEndtab(lines, i + 2)
        }
      }
    }
  }
  return undefined
}
function findEndtab(lines: string[], start: number): number {
  for (let i = start; i < lines.length - 1; i += 2) {
    if (lines[i]?.trim() === '0' && lines[i + 1]?.trim().toUpperCase() === 'ENDTAB') {
      return i
    }
  }
  return lines.length
}
function findNextRecordStart(lines: string[], start: number, end: number): number {
  for (let i = start; i < end - 1; i += 2) {
    if (lines[i]?.trim() === '0') return i
  }
  return end
}
function hasGroupCode(lines: string[], start: number, end: number, groupCode: string): boolean {
  return findPairIndex(lines, start, end, groupCode) !== undefined
}
function findPairIndex(
  lines: string[],
  start: number,
  end: number,
  groupCode: string
): number | undefined {
  for (let i = start; i < end - 1; i += 2) {
    if (lines[i]?.trim() === groupCode) return i
  }
  return undefined
}
function findExistingPlotStyleNameHandle(lines: string[]): string | undefined {
  const plotStyleDictionary = findDictionaryEntryHandle(lines, 'ACAD_PLOTSTYLENAME')
  if (!plotStyleDictionary) return undefined
  const dictionaryRange = findObjectRangeByHandle(lines, plotStyleDictionary)
  if (!dictionaryRange) return undefined
  for (let i = dictionaryRange.start; i < dictionaryRange.end - 1; i++) {
    const code = lines[i]?.trim()
    const value = lines[i + 1]?.trim()
    if (code === '340' && value) return value
    if (code === '3' && value?.toUpperCase() === 'NORMAL') {
      const handleCode = lines[i + 2]?.trim()
      const handleValue = lines[i + 3]?.trim()
      if (handleCode === '350' && handleValue) return handleValue
    }
  }
  return undefined
}
function findDictionaryEntryHandle(lines: string[], entryName: string): string | undefined {
  const normalizedEntryName = entryName.toUpperCase()
  for (let i = 0; i < lines.length - 3; i++) {
    if (
      lines[i]?.trim() === '3' &&
      lines[i + 1]?.trim().toUpperCase() === normalizedEntryName &&
      lines[i + 2]?.trim() === '350'
    ) {
      return lines[i + 3]?.trim()
    }
  }
  return undefined
}
function findObjectRangeByHandle(
  lines: string[],
  handle: string
): { start: number; end: number } | undefined {
  const normalizedHandle = handle.toUpperCase()
  for (let i = 0; i < lines.length - 3; i++) {
    if (
      lines[i]?.trim() === '0' &&
      lines[i + 2]?.trim() === '5' &&
      lines[i + 3]?.trim().toUpperCase() === normalizedHandle
    ) {
      return {
        start: i,
        end: findNextRecordStart(lines, i + 4, lines.length)
      }
    }
  }
  return undefined
}
function createDefaultPlotStyleNameObjects(
  lines: string[],
  headerStart: number,
  headerEnd: number
): string | undefined {
  const objectsSection = findSectionRange(lines, 'OBJECTS')
  if (!objectsSection) return undefined
  const rootDictionary = findFirstObjectInRange(lines, objectsSection.start + 4, objectsSection.end)
  if (!rootDictionary) return undefined
  const dictionaryHandle = findNextHandle(lines, headerStart, headerEnd)
  if (!dictionaryHandle) return undefined
  const plotStyleHandle = incrementHandle(dictionaryHandle)
  lines.splice(rootDictionary.end, 0, '3', 'ACAD_PLOTSTYLENAME', '350', dictionaryHandle)
  const objectsEnd = findSectionEnd(lines, objectsSection.start)
  lines.splice(
    objectsEnd,
    0,
    '0',
    'ACDBDICTIONARYWDFLT',
    '5',
    dictionaryHandle,
    '330',
    rootDictionary.handle,
    '100',
    'AcDbDictionary',
    '280',
    '0',
    '281',
    '1',
    '3',
    'Normal',
    '350',
    plotStyleHandle,
    '100',
    'AcDbDictionaryWithDefault',
    '340',
    plotStyleHandle,
    '0',
    'ACDBPLACEHOLDER',
    '5',
    plotStyleHandle,
    '102',
    '{ACAD_REACTORS',
    '330',
    dictionaryHandle,
    '102',
    '}',
    '330',
    dictionaryHandle
  )
  return plotStyleHandle
}
function ensureNamedObjectsDictionary(lines: string[], headerStart: number, headerEnd: number): void {
  if (findDictionaryEntryHandle(lines, 'ACAD_NAMEDOBJECTS')) return
  const objectsSection = findSectionRange(lines, 'OBJECTS')
  if (!objectsSection) return
  const rootDictionary = findFirstObjectInRange(lines, objectsSection.start + 4, objectsSection.end)
  if (!rootDictionary) return
  const dictionaryHandle = incrementHandle(findNextHandle(lines, headerStart, headerEnd) ?? '0')
  lines.splice(rootDictionary.end, 0, '3', 'ACAD_NAMEDOBJECTS', '350', dictionaryHandle)
  const objectsEnd = findSectionEnd(lines, objectsSection.start)
  lines.splice(
    objectsEnd,
    0,
    '0',
    'DICTIONARY',
    '5',
    dictionaryHandle,
    '330',
    rootDictionary.handle,
    '100',
    'AcDbDictionary',
    '280',
    '1',
    '281',
    '1'
  )
}

function ensureGroupDictionary(lines: string[], headerStart: number, headerEnd: number): void {
  if (findDictionaryEntryHandle(lines, 'ACAD_GROUP')) return
  const objectsSection = findSectionRange(lines, 'OBJECTS')
  if (!objectsSection) return
  const rootDictionary = findFirstObjectInRange(lines, objectsSection.start + 4, objectsSection.end)
  if (!rootDictionary) return
  const dictionaryHandle = findNextHandle(lines, headerStart, headerEnd)
  if (!dictionaryHandle) return
  lines.splice(rootDictionary.end, 0, '3', 'ACAD_GROUP', '350', dictionaryHandle)
  const objectsEnd = findSectionEnd(lines, objectsSection.start)
  lines.splice(
    objectsEnd,
    0,
    '0',
    'DICTIONARY',
    '5',
    dictionaryHandle,
    '330',
    rootDictionary.handle,
    '100',
    'AcDbDictionary',
    '280',
    '0',
    '281',
    '1'
  )
}
function findSectionRange(lines: string[], sectionName: string): { start: number; end: number } | undefined {
  const normalizedSectionName = sectionName.toUpperCase()
  for (let i = 0; i < lines.length - 3; i++) {
    if (
      lines[i]?.trim() === '0' &&
      lines[i + 1]?.trim().toUpperCase() === 'SECTION' &&
      lines[i + 2]?.trim() === '2' &&
      lines[i + 3]?.trim().toUpperCase() === normalizedSectionName
    ) {
      return {
        start: i,
        end: findSectionEnd(lines, i + 4)
      }
    }
  }
  return undefined
}
function findSectionEnd(lines: string[], start: number): number {
  for (let i = start; i < lines.length - 1; i += 2) {
    if (lines[i]?.trim() === '0' && lines[i + 1]?.trim().toUpperCase() === 'ENDSEC') {
      return i
    }
  }
  return lines.length
}
function findFirstObjectInRange(
  lines: string[],
  start: number,
  end: number
): { start: number; end: number; handle: string } | undefined {
  for (let i = start; i < end - 3; i += 2) {
    if (lines[i]?.trim() !== '0') continue
    const handleCodeIndex = i + 2
    if (lines[handleCodeIndex]?.trim() !== '5') continue
    const handle = lines[handleCodeIndex + 1]?.trim()
    if (!handle) continue
    return {
      start: i,
      end: findNextRecordStart(lines, i + 4, end),
      handle
    }
  }
  return undefined
}
function incrementHandle(handle: string): string {
  return (Number.parseInt(handle, 16) + 1).toString(16).toUpperCase()
}
function ensureSymbolTableSubclass(
  lines: string[],
  tableName: string,
  subclassName: string
): void {
  const table = findNamedTableRange(lines, tableName)
  if (!table) return
  const firstRecordStart = findNextRecordStart(lines, table.start + 2, table.end)
  for (let i = table.start; i < firstRecordStart - 1; i += 2) {
    if (lines[i]?.trim() === '100' && lines[i + 1]?.trim() === subclassName) {
      return
    }
  }
  const flagsIndex = findPairIndex(lines, table.start, firstRecordStart, '70')
  const insertAt = flagsIndex === undefined ? firstRecordStart : flagsIndex
  lines.splice(insertAt, 0, '100', subclassName)
}

function ensureDimStyleTableSubclass(lines: string[]): void {
  const table = findNamedTableRange(lines, 'DIMSTYLE')
  if (!table) return
  const firstRecordStart = findNextRecordStart(lines, table.start + 2, table.end)
  for (let i = table.start; i < firstRecordStart - 1; i += 2) {
    if (
      lines[i]?.trim() === '100' &&
      lines[i + 1]?.trim() === 'AcDbDimStyleTable'
    ) {
      return
    }
  }
  const flagsIndex = findPairIndex(lines, table.start, firstRecordStart, '70')
  const insertAt = flagsIndex === undefined ? firstRecordStart : flagsIndex + 2
  lines.splice(insertAt, 0, '100', 'AcDbDimStyleTable')
}
function normalizeTextStyleFonts(lines: string[]): void {
  const table = findNamedTableRange(lines, 'STYLE')
  if (!table) return
  const styleRanges: Array<{ start: number; end: number }> = []
  for (let i = table.start; i < table.end - 1; i++) {
    if (lines[i]?.trim() !== '0' || lines[i + 1]?.trim().toUpperCase() !== 'STYLE') continue
    styleRanges.push({
      start: i,
      end: findNextRecordStart(lines, i + 2, table.end)
    })
  }
  const usedNames = new Set<string>()
  for (const range of styleRanges) {
    const nameIndex = findPairIndex(lines, range.start + 2, range.end, '2')
    const name = nameIndex === undefined ? '' : lines[nameIndex + 1]?.trim()
    if (name && name !== '0') usedNames.add(name)
  }
  for (const range of styleRanges.reverse()) {
    let styleEnd = range.end
    const nameIndex = findPairIndex(lines, range.start + 2, styleEnd, '2')
    const styleName = nameIndex === undefined ? '' : lines[nameIndex + 1]?.trim()
    const primaryFontIndex = findPairIndex(lines, range.start + 2, styleEnd, '3')
    const primaryFont = primaryFontIndex === undefined ? undefined : lines[primaryFontIndex + 1]?.trim()
    const flagsIndex = findPairIndex(lines, range.start + 2, styleEnd, '70')
    const styleFlags = flagsIndex === undefined ? 0 : Number(lines[flagsIndex + 1]?.trim() ?? 0)
    const isShapeStyle = (styleFlags & 1) === 1
    if (styleName.toUpperCase() === 'STANDARD' && primaryFontIndex !== undefined) {
      const fontName = String(lines[primaryFontIndex + 1]?.trim() ?? '').toUpperCase()
      if (fontName === 'STANDARD' || fontName === 'TXT' || fontName === 'TXT.SHX' || fontName === 'SIMPLEX') {
        lines[primaryFontIndex + 1] = 'romans'
        if (findPairIndex(lines, range.start + 2, styleEnd, '4') === undefined) {
          lines.splice(primaryFontIndex + 2, 0, '4', 'hztxt.shx')
          styleEnd += 2
        }
      }
    }
    if ((!styleName || styleName === '0') && nameIndex !== undefined) {
      if (isShapeStyle) {
        lines[nameIndex + 1] = ''
      } else {
        const fontStem = String(primaryFont ?? 'style').replace(/\.shx$/i, '').replace(/[^A-Za-z0-9_]/g, '')
        let nextName = fontStem || 'STYLE'
        let suffix = 1
        while (usedNames.has(nextName)) {
          suffix += 1
          nextName = `${fontStem}_${suffix}`
        }
        lines[nameIndex + 1] = nextName
        usedNames.add(nextName)
      }
    }
    const hasXdataFont = hasAcadFontXData(lines, range.start + 2, styleEnd)
    if (primaryFontIndex === undefined) {
      if (!hasXdataFont) {
        lines.splice(styleEnd, 0, '3', 'txt.shx')
        styleEnd += 2
      }
    } else if (!primaryFont || primaryFont === '0') {
      if (!hasXdataFont) {
        lines[primaryFontIndex + 1] = 'txt.shx'
      }
    }
    removeInvalidBigFontFile(lines, range.start + 2, styleEnd)
  }
}

function hasAcadFontXData(lines: string[], start: number, end: number): boolean {
  for (let i = start; i < end - 3; i += 2) {
    if (lines[i]?.trim() !== '1001') continue
    if (lines[i + 1]?.trim().toUpperCase() !== 'ACAD') continue
    if (lines[i + 2]?.trim() === '1000' && lines[i + 3]?.trim()) {
      return true
    }
  }
  return false
}
function findRecordRanges(
  lines: string[],
  start: number,
  end: number,
  recordType: string
): Array<{ start: number; end: number }> {
  const ranges: Array<{ start: number; end: number }> = []
  for (let i = start; i < end - 1; i += 2) {
    if (lines[i]?.trim() !== '0' || lines[i + 1]?.trim().toUpperCase() !== recordType.toUpperCase()) {
      continue
    }
    ranges.push({
      start: i,
      end: findNextRecordStart(lines, i + 2, end)
    })
  }
  return ranges
}
function findPairValue(
  lines: string[],
  start: number,
  end: number,
  groupCode: string
): string | undefined {
  const index = findPairIndex(lines, start, end, groupCode)
  return index === undefined ? undefined : lines[index + 1]?.trim()
}
function findEndblk(lines: string[], start: number): number {
  for (let i = start; i < lines.length - 1; i += 2) {
    if (lines[i]?.trim() === '0' && lines[i + 1]?.trim().toUpperCase() === 'ENDBLK') {
      return i
    }
  }
  return lines.length
}
function removeInvalidBigFontFile(lines: string[], start: number, end: number): void {
  for (let i = end - 2; i >= start; i -= 2) {
    if (lines[i]?.trim() !== '4') continue
    const bigFont = lines[i + 1]?.trim()
    if (!bigFont || bigFont === '0') {
      lines.splice(i, 2)
    }
  }
}
function normalizeLineweights(lines: string[]): void {
  for (let i = 0; i < lines.length - 1; i += 2) {
    if (lines[i]?.trim() !== '370') continue
    const normalizedLineweight = normalizeLineweightValue(lines[i + 1])
    if (normalizedLineweight !== undefined) {
      lines[i + 1] = String(normalizedLineweight)
    }
  }
}
function normalizeLineweightValue(value: string | undefined): number | undefined {
  const lineweight = Number((value ?? '').trim())
  if (!Number.isFinite(lineweight)) return undefined
  if (lineweight === -1) {
    return -3
  }
  if (AUTOCAD_2010_LINEWEIGHT_SET.has(lineweight)) {
    return lineweight
  }
  let bestLineweight: number = AUTOCAD_2010_LINEWEIGHTS[0]
  let bestDistance = Math.abs(lineweight - bestLineweight)
  for (const candidate of AUTOCAD_2010_LINEWEIGHTS) {
    const distance = Math.abs(lineweight - candidate)
    if (distance < bestDistance || (distance === bestDistance && candidate > bestLineweight)) {
      bestLineweight = candidate
      bestDistance = distance
    }
  }
  return bestLineweight
}
/**
 * AutoCAD 2010 rejects the short value 255 used by the web serializer for
 * several "by block/default" transparency values.  Omitting the optional
 * group is the DXF-compatible way to retain the default opaque appearance.
 */
function wrapBlockRecordExtensionDictionaries(lines: string[]): void {
  const tablesSection = findSectionRange(lines, 'TABLES')
  if (!tablesSection) return
  const positions: number[] = []
  for (let i = tablesSection.start + 4; i < tablesSection.end - 1; i += 2) {
    if (lines[i]?.trim() !== '0' || lines[i + 1]?.trim().toUpperCase() !== 'BLOCK_RECORD') continue
    const recordEnd = findNextRecordStart(lines, i + 2, tablesSection.end)
    for (let j = i + 2; j < recordEnd - 1; j += 2) {
      if (lines[j]?.trim() !== '360') continue
      const value = lines[j + 1]?.trim()
      if (!value || value === '0') continue
      let wrapped = false
      for (let k = j - 2; k > i; k -= 2) {
        if (lines[k]?.trim() === '102') { wrapped = true; break }
        if (lines[k]?.trim() === '0') break
      }
      if (!wrapped) positions.push(j)
    }
  }
  for (let k = positions.length - 1; k >= 0; k--) {
    const pos = positions[k]
    lines.splice(pos + 2, 0, '102', '}')
    lines.splice(pos, 0, '102', '{ACAD_XDICTIONARY')
  }
}
function ensureBlockRecordFirstEntityReferences(lines: string[]): void {
  const tablesSection = findSectionRange(lines, 'TABLES')
  if (!tablesSection) return
  for (let i = tablesSection.end - 2; i > tablesSection.start; i -= 2) {
    if (lines[i]?.trim() !== '0' || lines[i + 1]?.trim().toUpperCase() !== 'BLOCK_RECORD') continue
    const recordEnd = findNextRecordStart(lines, i + 2, tablesSection.end)
    const name = findPairValue(lines, i + 2, recordEnd, '2')?.trim() ?? ''
    if (name === '*Model_Space' || name === '*Paper_Space' || name === '*Paper_Space0') continue
    if (findPairIndex(lines, i + 2, recordEnd, '340') !== undefined) continue
    const nameIndex = findPairIndex(lines, i + 2, recordEnd, '2')
    const insertAt = nameIndex === undefined ? recordEnd : nameIndex + 2
    const firstEntityHandle = findBlockFirstEntityHandle(lines, name) ?? '0'
    lines.splice(insertAt, 0, '340', firstEntityHandle)
  }
}

function findBlockFirstEntityHandle(lines: string[], blockName: string): string | undefined {
  const blocksSection = findSectionRange(lines, 'BLOCKS')
  if (!blocksSection) return undefined
  for (let i = blocksSection.start + 4; i < blocksSection.end - 1; i += 2) {
    if (lines[i]?.trim() !== '0' || lines[i + 1]?.trim().toUpperCase() !== 'BLOCK') continue
    const blockRecordEnd = findNextRecordStart(lines, i + 2, blocksSection.end)
    const name = findPairValue(lines, i + 2, blockRecordEnd, '2')?.trim()
    if (name !== blockName) continue
    const endblk = findEndblk(lines, blockRecordEnd)
    for (let j = blockRecordEnd; j < endblk - 1; j += 2) {
      if (lines[j]?.trim() !== '0' || lines[j + 1]?.trim().toUpperCase() === 'ENDBLK') continue
      const entityEnd = findNextRecordStart(lines, j + 2, endblk)
      const handle = findPairValue(lines, j + 2, entityEnd, '5')?.trim()
      if (handle) return handle
    }
    return undefined
  }
  return undefined
}
function removeDanglingBlockInsertReferences(lines: string[]): void {
  const blockNames = collectDefinedBlockNames(lines)
  if (!blockNames.size) return
  for (let i = lines.length - 2; i >= 0; i--) {
    if (lines[i]?.trim() !== '0' || lines[i + 1]?.trim().toUpperCase() !== 'INSERT') continue
    const recordEnd = findNextRecordStart(lines, i + 2, lines.length)
    const blockName = findPairValue(lines, i + 2, recordEnd, '2')?.trim()
    if (!blockName) continue
    if (blockNames.has(blockName) || blockNames.has(blockName.toUpperCase())) continue
    lines.splice(i, recordEnd - i)
  }
}
function collectDefinedBlockNames(lines: string[]): Set<string> {
  const names = new Set<string>()
  const blocksSection = findSectionRange(lines, 'BLOCKS')
  if (!blocksSection) return names
  for (let i = blocksSection.start + 4; i < blocksSection.end - 1; i += 2) {
    if (lines[i]?.trim() !== '0' || lines[i + 1]?.trim().toUpperCase() !== 'BLOCK') continue
    const recordEnd = findNextRecordStart(lines, i + 2, blocksSection.end)
    const name = findPairValue(lines, i + 2, recordEnd, '2')?.trim()
    if (name) names.add(name)
  }
  return names
}
function normalizeViewportAmbientLightColors(lines: string[]): void {
  for (let i = lines.length - 2; i >= 0; i--) {
    if (lines[i]?.trim() !== '0' || lines[i + 1]?.trim().toUpperCase() !== 'VIEWPORT') continue
    const recordEnd = findNextRecordStart(lines, i + 2, lines.length)
    for (let j = recordEnd - 2; j >= i + 2; j -= 2) {
      const code = lines[j]?.trim()
      if (code === '421' || code === '431') {
        lines.splice(j, 2)
      }
    }
  }
}
function normalizeLinetypeShapeFlags(lines: string[]): void {
  const tablesSection = findSectionRange(lines, 'TABLES')
  if (!tablesSection) return
  for (let i = tablesSection.start + 4; i < tablesSection.end - 1; i += 2) {
    if (lines[i]?.trim() !== '0' || lines[i + 1]?.trim().toUpperCase() !== 'TABLE') continue
    if (lines[i + 2]?.trim() !== '2' || lines[i + 3]?.trim().toUpperCase() !== 'LTYPE') continue
    let tableEnd = i + 4
    for (; tableEnd < tablesSection.end - 1; tableEnd += 2) {
      if (lines[tableEnd]?.trim() === '0' && lines[tableEnd + 1]?.trim().toUpperCase() === 'ENDTAB') break
    }
    for (let j = i + 4; j < tableEnd - 1; j += 2) {
      if (lines[j]?.trim() !== '0' || lines[j + 1]?.trim().toUpperCase() !== 'LTYPE') continue
      const recordEnd = findNextRecordStart(lines, j + 2, tableEnd)
      normalizeLinetypeRecordShapeFlags(lines, j + 2, recordEnd)
      j = recordEnd - 2
    }
    return
  }
}
function normalizeLinetypeRecordShapeFlags(lines: string[], start: number, end: number): void {
  const elementStarts: number[] = []
  for (let i = start; i < end - 1; i += 2) {
    if (lines[i]?.trim() === '49') elementStarts.push(i)
  }
  for (let k = 0; k < elementStarts.length; k++) {
    const elementStart = elementStarts[k]
    const elementEnd = k + 1 < elementStarts.length ? elementStarts[k + 1] : end
    const shapeFlagIndices: number[] = []
    let hasShapeNumber = false
    let hasShapeFile = false
    for (let i = elementStart; i < elementEnd - 1; i += 2) {
      const code = lines[i]?.trim()
      if (code === '74') shapeFlagIndices.push(i)
      if (code === '75') hasShapeNumber = true
      if (code === '340') hasShapeFile = true
    }
    for (const shapeFlagIndex of shapeFlagIndices) {
      const raw = lines[shapeFlagIndex + 1]?.trim() ?? ''
      if (raw !== '0' && raw !== '1' && raw !== '2') {
        lines[shapeFlagIndex + 1] = '0'
        continue
      }
      if ((raw === '1' && !hasShapeNumber) || (raw === '2' && !hasShapeFile)) {
        lines[shapeFlagIndex + 1] = '0'
      }
    }
  }
}
function normalizeHatchSeedPoints(lines: string[]): void {
  for (let i = lines.length - 2; i >= 0; i--) {
    if (lines[i]?.trim() !== '0' || lines[i + 1]?.trim().toUpperCase() !== 'HATCH') continue
    const recordStart = i + 2
    let recordEnd = findNextRecordStart(lines, recordStart, lines.length)
    const solidFillIndex = findPairIndex(lines, recordStart, recordEnd, '70')
    const isSolidFill = solidFillIndex !== undefined && lines[solidFillIndex + 1]?.trim() === '1'
    if (isSolidFill) {
      // AutoCAD 2010 expects SOLID hatches to omit pattern-line fields and go
      // straight from the hatch style/type to the seed-point count.
      for (const code of ['52', '41', '77', '78']) {
        const patternIndex = findPairIndex(lines, recordStart, recordEnd, code)
        if (patternIndex !== undefined) {
          lines.splice(patternIndex, 2)
          recordEnd -= 2
        }
      }
    }
    if (findPairIndex(lines, recordStart, recordEnd, '98') !== undefined) continue
    lines.splice(recordEnd, 0, '98', '0')
  }
}
function normalizeInvalidTransparencyValues(lines: string[]): void {
  for (let i = lines.length - 2; i >= 0; i--) {
    if (lines[i]?.trim() !== '440') continue
    if (lines[i + 1]?.trim() !== '255') continue
    lines.splice(i, 2)
  }
}
/**
 * Repair owner handles emitted by the web database for OBJECTS records.
 *
 * Layout/style objects are owned by their corresponding named dictionaries.
 * The source serializer can emit stale internal ids such as `F` or `A10`
 * instead of the actual dictionary handles written to the same DXF.
 */
function normalizeObjectOwners(lines: string[]): void {
  const owners = [
    ['LAYOUT', 'ACAD_LAYOUT'],
    ['MLEADERSTYLE', 'ACAD_MLEADERSTYLE'],
    ['MLINESTYLE', 'ACAD_MLINESTYLE']
  ] as const
  const objectsSection = findSectionRange(lines, 'OBJECTS')
  if (!objectsSection) return
  for (const [recordType, dictionaryName] of owners) {
    const ownerHandle = findDictionaryEntryHandle(lines, dictionaryName)
    if (!ownerHandle) continue
    for (const range of findRecordRanges(
      lines,
      objectsSection.start + 4,
      objectsSection.end,
      recordType
    )) {
      const ownerIndex = findPairIndex(lines, range.start + 2, range.end, '330')
      if (ownerIndex !== undefined) {
        lines[ownerIndex + 1] = ownerHandle
      }
    }
  }
}
/**
 * A layout may optionally point to its paper-space viewport through group 331.
 * The web serializer writes 0 for layouts without such a viewport, but 0 is
 * not a valid object handle for AutoCAD 2010's database scanner. Omit only
 * zero or dangling references and preserve valid viewport references.
 */
function normalizeLayoutViewportReferences(lines: string[]): void {
  const objectHandles = new Set<string>()
  for (let i = 0; i < lines.length - 1; i += 2) {
    if (lines[i]?.trim() !== '0') continue
    const recordEnd = findNextRecordStart(lines, i + 2, lines.length)
    const handleIndex =
      findPairIndex(lines, i + 2, recordEnd, '5') ??
      findPairIndex(lines, i + 2, recordEnd, '105')
    const handle = handleIndex === undefined ? undefined : lines[handleIndex + 1]?.trim()
    if (handle && /^[0-9a-f]+$/i.test(handle)) {
      objectHandles.add(handle.toUpperCase())
    }
  }
  const objectsSection = findSectionRange(lines, 'OBJECTS')
  if (!objectsSection) return
  for (const range of findRecordRanges(
    lines,
    objectsSection.start + 4,
    objectsSection.end,
    'LAYOUT'
  )) {
    for (let i = range.end - 2; i >= range.start + 2; i -= 2) {
      if (lines[i]?.trim() !== '331') continue
      const viewportHandle = lines[i + 1]?.trim().toUpperCase()
      if (!viewportHandle || viewportHandle === '0' || !objectHandles.has(viewportHandle)) {
        lines.splice(i, 2)
      }
    }
  }
}
function normalizeDimensionEntities(lines: string[]): void {
  for (let i = lines.length - 2; i >= 0; i--) {
    if (
      lines[i]?.trim() !== '0' ||
      lines[i + 1]?.trim().toUpperCase() !== 'DIMENSION'
    ) {
      continue
    }
    const entityEnd = findNextRecordStart(lines, i + 2, lines.length)
    const blockName = findPairValue(lines, i + 2, entityEnd, '2')
    if (!blockName) {
      lines.splice(i, entityEnd - i)
      continue
    }
    lines.splice(i, entityEnd - i, ...createDimensionBlockInsert(lines, i, entityEnd, blockName))
  }
}
function createDimensionBlockInsert(
  lines: string[],
  start: number,
  end: number,
  blockName: string
): string[] {
  const record = [
    '0',
    'INSERT'
  ]
  appendOptionalPair(record, '5', findPairValue(lines, start + 2, end, '5'))
  appendOptionalPair(record, '330', findPairValue(lines, start + 2, end, '330'))
  record.push(
    '100',
    'AcDbEntity',
    '8',
    findPairValue(lines, start + 2, end, '8') ?? '0',
    '6',
    findPairValue(lines, start + 2, end, '6') ?? 'ByLayer',
    '48',
    findPairValue(lines, start + 2, end, '48') ?? '1',
    '60',
    findPairValue(lines, start + 2, end, '60') ?? '0'
  )
  appendOptionalPair(record, '62', findPairValue(lines, start + 2, end, '62'))
  appendOptionalPair(record, '370', findPairValue(lines, start + 2, end, '370'))
  record.push(
    '100',
    'AcDbBlockReference',
    '10',
    '0',
    '20',
    '0',
    '30',
    '0',
    '2',
    blockName,
    '41',
    '1',
    '42',
    '1',
    '43',
    '1',
    '50',
    '0',
    '210',
    '0',
    '220',
    '0',
    '230',
    '1'
  )
  return record
}
function appendOptionalPair(record: string[], code: string, value: string | undefined): void {
  if (!value) return
  record.push(code, value)
}
function removeLeaderEntities(lines: string[]): void {
  removeRecordsByType(lines, 'LEADER')
}
function normalizeTextStyleNames(lines: string[]): void {
  for (let i = 0; i < lines.length - 1; i += 2) {
    if (lines[i]?.trim() !== '0') continue
    const recordType = lines[i + 1]?.trim().toUpperCase()
    if (recordType !== 'TEXT' && recordType !== 'MTEXT') continue
    const recordEnd = findNextRecordStart(lines, i + 2, lines.length)
    for (let j = i + 2; j < recordEnd - 1; j += 2) {
      if (lines[j]?.trim() === '7' && lines[j + 1]?.trim() === '0') {
        lines[j + 1] = 'STANDARD'
      }
    }
  }
}
function normalizeTextEntities(lines: string[]): void {
  for (let i = 0; i < lines.length - 1; i += 2) {
    if (lines[i]?.trim() !== '0' || lines[i + 1]?.trim().toUpperCase() !== 'TEXT') {
      continue
    }
    let entityEnd = findNextRecordStart(lines, i + 2, lines.length)

    // The web serializer writes a non-zero thickness for flat text.
    for (let j = entityEnd - 2; j >= i + 2; j -= 2) {
      if (lines[j]?.trim() === '39') lines.splice(j, 2)
    }
    entityEnd = findNextRecordStart(lines, i + 2, lines.length)

    const requiredTextSubclassMarkers = 2
    const textSubclassIndices: number[] = []
    for (let j = i + 2; j < entityEnd - 1; j += 2) {
      if (lines[j]?.trim() === '100' && lines[j + 1]?.trim() === 'AcDbText') {
        textSubclassIndices.push(j)
      }
    }
    if (textSubclassIndices.length > requiredTextSubclassMarkers) {
      for (const duplicateIndex of textSubclassIndices.slice(requiredTextSubclassMarkers).reverse()) {
        lines.splice(duplicateIndex, 2)
      }
    } else {
      while (textSubclassIndices.length < requiredTextSubclassMarkers) {
        lines.splice(entityEnd, 0, '100', 'AcDbText')
        entityEnd += 2
        textSubclassIndices.push(entityEnd - 2)
      }
    }
    entityEnd = findNextRecordStart(lines, i + 2, lines.length)

    const halign = findPairValue(lines, i + 2, entityEnd, '72') ?? '0'
    if (halign === '0') {
      // Left-justified text must not carry a second alignment point. The web
      // serializer emits 11/21/31 = (0,0,0) plus a Middle vertical alignment,
      // which AutoCAD 2010 interprets as "draw at the block origin".
      for (let j = entityEnd - 2; j >= i + 2; j -= 2) {
        const code = lines[j]?.trim()
        if (code === '73' || code === '11' || code === '21' || code === '31') {
          lines.splice(j, 2)
        }
      }
      continue
    }

    // Centered/aligned text keeps vertical alignment after the final marker.
    const verticalAlignValues: string[] = []
    for (let j = entityEnd - 2; j >= i + 2; j -= 2) {
      if (lines[j]?.trim() !== '73') continue
      const value = lines[j + 1]?.trim()
      if (value && value !== '0') {
        verticalAlignValues.push(value)
      }
      lines.splice(j, 2)
    }
    entityEnd = findNextRecordStart(lines, i + 2, lines.length)
    const subclassIndices: number[] = []
    for (let j = i + 2; j < entityEnd - 1; j += 2) {
      if (lines[j]?.trim() === '100' && lines[j + 1]?.trim() === 'AcDbText') {
        subclassIndices.push(j)
      }
    }
    if (subclassIndices.length < 2) {
      lines.splice(entityEnd, 0, '100', 'AcDbText')
      entityEnd += 2
      subclassIndices.push(entityEnd - 2)
    }
    const insertAt = subclassIndices[subclassIndices.length - 1] + 2
    if (verticalAlignValues.length > 0) {
      for (const value of verticalAlignValues.reverse()) {
        lines.splice(insertAt, 0, '73', value)
      }
    }
  }
}
function removeRecordsByType(lines: string[], recordType: string): void {
  const normalizedRecordType = recordType.toUpperCase()
  for (let i = lines.length - 2; i >= 0; i--) {
    if (
      lines[i]?.trim() === '0' &&
      lines[i + 1]?.trim().toUpperCase() === normalizedRecordType
    ) {
      const recordEnd = findNextRecordStart(lines, i + 2, lines.length)
      lines.splice(i, recordEnd - i)
    }
  }
}
