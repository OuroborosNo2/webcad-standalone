import { acapPatchDxfBytes, acapPatchDxfText, type AcApDxfTextPatch } from '../src/util/AcApDxfIncrementalPatcher'

const source = [
  '0', 'SECTION', '2', 'HEADER', '9', '$HANDSEED', '5', 'FF', '0', 'ENDSEC',
  '0', 'SECTION', '2', 'TABLES', '0', 'TABLE', '2', 'BLOCK_RECORD', '5', '1', '70', '1',
  '0', 'BLOCK_RECORD', '5', '2', '330', '1', '2', '*Model_Space', '0', 'ENDTAB', '0', 'ENDSEC',
  '0', 'SECTION', '2', 'BLOCKS', '0', 'ENDSEC',
  '0', 'SECTION', '2', 'ENTITIES',
  '0', 'DIMENSION', '5', '3', '330', '2', '100', 'AcDbDimension', '1', '10±0.1',
  '0', 'LEADER', '5', '4', '330', '2', '100', 'AcDbLeader',
  '0', 'ENDSEC', '0', 'SECTION', '2', 'OBJECTS',
  '0', 'DICTIONARY', '5', '5', '330', '0', '100', 'AcDbDictionary', '0', 'ENDSEC', '0', 'EOF', ''
].join('\r\n')
const bubble: AcApDxfTextPatch = {
  mode: 'append-bubble-block', blockName: '_SMARTCAD_BUBBLE_1', number: 1,
  position: { x: -12, y: 25, z: 0 }, radius: 4.5, textHeight: 3.75, layer: '0', color: 0
}

test('an empty plan retains every original byte including ANSI text', () => {
  const bytes = new Uint8Array([0x30, 0x0d, 0x0a, 0xd6, 0xd0, 0x0d, 0x0a])
  expect(acapPatchDxfBytes(bytes, [{ mode: 'preserve-source' }])).toEqual(bytes)
  expect(acapPatchDxfText(source, [{ mode: 'preserve-source' }])).toBe(source)
})

test('adds a numbered block without rebuilding dimensions, leaders or dictionaries', () => {
  const out = acapPatchDxfText(source, [bubble])
  for (const type of ['DIMENSION', 'LEADER', 'DICTIONARY']) {
    const start = source.indexOf(`0\r\n${type}\r\n`)
    const end = source.indexOf('\r\n0\r\n', start + 3)
    expect(out).toContain(source.slice(start, end))
  }
  expect(out).toContain('330\r\n100\r\n100\r\nAcDbEntity') // new entities owned by BLOCK_RECORD
  expect(out).toContain('100\r\nAcDbBlockReference\r\n2\r\n_SMARTCAD_BUBBLE_1\r\n10\r\n-12\r\n20\r\n25')
  expect(out).toContain('40\r\n3.75\r\n41\r\n9\r\n71\r\n5')
  expect(out).toContain('$HANDSEED\r\n5\r\n106')
  expect(out).toContain('BLOCK_RECORD\r\n5\r\n1\r\n70\r\n2')
  const second = acapPatchDxfText(out, [{ ...bubble, blockName: '_SMARTCAD_BUBBLE_2', number: 2 }])
  const lines = second.split('\r\n')
  const handles = lines.filter((line, i) => i % 2 === 1 && lines[i - 1] === '5')
  expect(new Set(handles).size).toBe(handles.length)
})

test('refuses numbered input, collisions and incomplete source instead of serializing everything', () => {
  const out = acapPatchDxfText(source, [bubble])
  expect(() => acapPatchDxfText(out, [{ mode: 'require-clean-bubble-source', prefix: '_SMARTCAD_BUBBLE_' }]))
    .toThrow('BUBBLE_SOURCE_ALREADY_NUMBERED')
  expect(() => acapPatchDxfText(out, [bubble])).toThrow('BUBBLE_BLOCK_COLLISION')
  expect(() => acapPatchDxfText('0\nEOF\n', [bubble])).toThrow('BUBBLE_SOURCE_STRUCTURE_MISSING')
})
