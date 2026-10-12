import { acapPatchDxfBytes, acapPatchDxfText } from '../src/util/AcApDxfIncrementalPatcher'

test('explicit generated body style survives incremental DWG source patching', () => {
  const source = '0\nSECTION\n2\nENTITIES\n0\nENDSEC\n0\nEOF'
  const result = acapPatchDxfText(source, [{mode:'append-text',entityType:'MTEXT',
    value:'技术正文',position:{x:1,y:2},height:3,styleName:'Standard',width:90}])
  expect(result).toContain('40\n3\n7\nStandard\n41\n90')
})

test('MTEXT replacement recalculates record bounds and never writes width into a neighbor', () => {
  const source = ['0','SECTION','2','ENTITIES','0','MTEXT','5','A1',
    '3','chunk1','3','chunk2','1','end',
    '0','MTEXT','5','A2','41','99','1','neighbor','0','ENDSEC','0','EOF'].join('\n')
  const result = acapPatchDxfText(source, [{ mode: 'replace-by-handle', handle: 'A1', value: 'new', width: 20 }])
  expect(result).toContain('5\nA1\n41\n20\n1\nnew\n0\nMTEXT\n5\nA2\n41\n99')
})

test('MTEXT newlines and long contents remain valid DXF pairs', () => {
  const value = '甲'.repeat(270) + '\n第二行'
  const source = ['0','SECTION','2','ENTITIES','0','MTEXT','5','A1','1','old','0','ENDSEC','0','EOF'].join('\n')
  for (const patch of [
    { mode: 'replace-by-handle' as const, handle: 'A1', value },
    { mode: 'append-text' as const, entityType: 'MTEXT' as const, position: { x: 0, y: 0 }, value }
  ]) {
    const result = acapPatchDxfText(source, [patch])
    expect(result).toContain('3\n' + '甲'.repeat(250) + '\n1\n' + '甲'.repeat(20) + '\\P第二行\n')
    const lines = result.split('\n')
    expect(lines.length % 2).toBe(0)
    for (let i = 0; i < lines.length; i += 2) expect(lines[i]).toMatch(/^\d+$/)
  }
})

test('audited title text persists middle-center DXF alignment in the proper subclasses', () => {
  const dxf = '0\nSECTION\n2\nENTITIES\n0\nENDSEC\n0\nEOF\n'
  const output = acapPatchDxfText(dxf, [{ mode: 'append-text', value: 'S18.TEST',
    position: { x: 25, y: 30, z: 0 }, height: 3, middleCenter: true }])
  expect(output).toContain('72\n1\n11\n25\n21\n30\n31\n0\n100\nAcDbText\n73\n2')
})

const minimalDxf = [
  '0', 'SECTION',
  '2', 'HEADER',
  '9', '$ACADVER',
  '1', 'AC1024',
  '0', 'ENDSEC',
  '0', 'SECTION',
  '2', 'ENTITIES',
  '0', 'TEXT',
  '5', 'A1',
  '330', '1F',
  '100', 'AcDbEntity',
  '8', '0',
  '100', 'AcDbText',
  '10', '0',
  '20', '0',
  '30', '0',
  '40', '2.5',
  '1', 'OLD',
  '0', 'MTEXT',
  '5', 'A2',
  '330', '1F',
  '100', 'AcDbEntity',
  '8', '0',
  '100', 'AcDbMText',
  '10', '0',
  '20', '10',
  '30', '0',
  '40', '3',
  '1', '材料',
  '0', 'ENDSEC',
  '0', 'SECTION',
  '2', 'OBJECTS',
  '0', 'DICTIONARY',
  '5', 'C',
  '330', '0',
  '100', 'AcDbDictionary',
  '0', 'ENDSEC',
  '0', 'EOF'
].join('\n')

test('replaces text by handle', () => {
  const result = acapPatchDxfText(minimalDxf, [
    { mode: 'replace-by-handle', handle: 'a1', value: 'NEW' }
  ])

  expect(result).toContain('\n5\nA1\n')
  expect(result).toContain('\n1\nNEW\n')
  expect(result).not.toContain('\n1\nOLD\n')
})

test('deletes only the requested text entity by handle', () => {
  const result = acapPatchDxfText(minimalDxf, [
    { mode: 'delete-entity-by-handle', handle: 'a1', expectedType: 'TEXT' }
  ])

  expect(result).not.toContain('\n0\nTEXT\n5\nA1\n')
  expect(result).toContain('\n0\nMTEXT\n5\nA2\n')
  expect(result).toContain('\n1\n材料\n')
})

test('clears all MTEXT chunks when replacing with empty text', () => {
  const source = [
    '0', 'SECTION', '2', 'ENTITIES',
    '0', 'MTEXT', '5', 'B1', '100', 'AcDbMText',
    '3', 'old-', '3', 'middle-', '1', 'tail',
    '0', 'ENDSEC', '0', 'EOF'
  ].join('\n')

  const result = acapPatchDxfText(source, [
    { mode: 'replace-by-handle', handle: 'B1', value: '' }
  ])

  expect(result).toContain('\n0\nMTEXT\n5\nB1\n100\nAcDbMText\n1\n\n0\nENDSEC\n')
  expect(result).not.toContain('old-')
  expect(result).not.toContain('middle-')
  expect(result).not.toContain('tail')
})

test('inserts DIMENSION override inside the AcDbDimension subclass', () => {
  const source = [
    '0', 'SECTION', '2', 'ENTITIES',
    '0', 'DIMENSION', '5', '671',
    '100', 'AcDbEntity', '8', '0',
    '100', 'AcDbDimension', '2', '_U0', '42', '0.5',
    '100', 'AcDbAlignedDimension', '13', '0', '23', '0',
    '1001', 'ACAD', '1000', 'DSTYLE',
    '0', 'ENDSEC', '0', 'EOF'
  ].join('\n')

  const result = acapPatchDxfText(source, [{
    mode: 'replace-by-handle',
    handle: '671',
    value: '<>\\S+0.1^-0.1;'
  }])

  const overrideIndex = result.indexOf('\n1\n<>\\S+0.1^-0.1;\n')
  const alignedIndex = result.indexOf('\n100\nAcDbAlignedDimension\n')
  expect(overrideIndex).toBeGreaterThan(0)
  expect(overrideIndex).toBeLessThan(alignedIndex)
})

test('updates the DIMENSION override and its anonymous block display text', () => {
  const source = [
    '0', 'SECTION', '2', 'BLOCKS',
    '0', 'BLOCK', '5', 'B1', '2', '_U29',
    '0', 'MTEXT', '5', 'B2', '100', 'AcDbMText', '1', '\\W1.3;5.6',
    '0', 'LINE', '5', 'B3', '10', '0', '20', '0',
    '0', 'ENDBLK', '5', 'B4',
    '0', 'ENDSEC',
    '0', 'SECTION', '2', 'ENTITIES',
    '0', 'DIMENSION', '5', '9C3',
    '100', 'AcDbEntity', '8', '0',
    '100', 'AcDbDimension', '2', '_U29', '42', '5.6',
    '100', 'AcDbAlignedDimension', '13', '0', '23', '0',
    '0', 'ENDSEC', '0', 'EOF'
  ].join('\n')
  const formatted = '5.6\\A1;\\C1;{\\H1.00x;\\Fsimplex.shx;\\A1;\\S +0.15^ -0.15;\\Fsimplex.shx;}\\C2;'

  const result = acapPatchDxfText(source, [{
    mode: 'replace-dimension-by-handle',
    handle: '9c3',
    value: formatted,
    nominal: '5.6'
  }])

  expect(result).toContain(`\n1\n${formatted}\n100\nAcDbAlignedDimension\n`)
  expect(result).toContain(`\n1\n\\W1.3;${formatted}\n`)
  expect(result).toContain('\n0\nLINE\n5\nB3\n')
})

test('does not duplicate a diameter marker stored in a separate block text entity', () => {
  const source = [
    '0', 'SECTION', '2', 'BLOCKS',
    '0', 'BLOCK', '5', 'B1', '2', '_U29',
    '0', 'MTEXT', '5', 'B2', '1', '\\W1.5414;5.6',
    '0', 'MTEXT', '5', 'B3', '1', '%%c',
    '0', 'ENDBLK', '5', 'B4',
    '0', 'ENDSEC', '0', 'SECTION', '2', 'ENTITIES',
    '0', 'DIMENSION', '5', '9C3', '100', 'AcDbDimension', '2', '_U29',
    '100', 'AcDbRotatedDimension',
    '0', 'ENDSEC', '0', 'EOF'
  ].join('\n')
  const formatted = '%%c5.6\\A1;\\S 0^ -0.12;'

  const result = new TextDecoder().decode(acapPatchDxfBytes(new TextEncoder().encode(source), [{
    mode: 'replace-dimension-by-handle', handle: '9C3',
    value: formatted, nominal: 'Φ5.6'
  }]))

  expect(result).toContain('\n1\n5.6\\A1;\\S 0^ -0.12;\n100\nAcDbRotatedDimension\n')
  expect(result).toContain('\n1\n\\W1.5414;5.6\\A1;\\S 0^ -0.12;\n')
  expect(result).toContain('\n1\n%%c\n')
  expect(result).not.toContain('\\W1.5414;%%c5.6')
})

test('clears a dimension tolerance while preserving its nominal block text', () => {
  const source = [
    '0', 'SECTION', '2', 'BLOCKS',
    '0', 'BLOCK', '5', 'B1', '2', '_U29',
    '0', 'MTEXT', '5', 'B2', '1', '\\W1.5064;6.5 \\A1;\\S+0.30^ -0.15;',
    '0', 'MTEXT', '5', 'B3', '1', '%%c',
    '0', 'ENDBLK', '5', 'B4',
    '0', 'ENDSEC', '0', 'SECTION', '2', 'ENTITIES',
    '0', 'DIMENSION', '5', '916', '100', 'AcDbDimension', '2', '_U29',
    '1', '%%c6.5\\A1;\\S+0.30^ -0.15;',
    '100', 'AcDbRotatedDimension',
    '0', 'ENDSEC', '0', 'EOF'
  ].join('\n')

  const result = acapPatchDxfText(source, [{
    mode: 'replace-dimension-by-handle', handle: '916',
    value: '%%c6.5', nominal: '%%c6.5', clearTolerance: true
  }])

  expect(result).toContain('\n1\n<>\n100\nAcDbRotatedDimension\n')
  expect(result).toContain('\n1\n\\W1.5064;6.5\n')
  expect(result).toContain('\n1\n%%c\n')
  expect(result).not.toContain('\\S+0.30^ -0.15;')
})

test('updates MTEXT wrap width when replacing text by handle', () => {
  const result = acapPatchDxfText(minimalDxf, [
    { mode: 'replace-by-handle', handle: 'a2', value: '共15页', width: 42 }
  ])

  expect(result).toContain('\n5\nA2\n')
  expect(result).toContain('\n41\n42\n1\n共15页\n')
})

function authoredDimensionFixture(extraText: string[] = [], shared = false): string {
  return [
    '0', 'SECTION', '2', 'BLOCKS',
    '0', 'BLOCK', '2', '*D46',
    '0', 'MTEXT', '5', '741DB', '10', '12', '20', '24', '40', '2',
    '1', '{\\W0.8;2.9±0.1}', ...extraText,
    '0', 'LINE', '5', 'GEOMETRY', '10', '5', '20', '9',
    '0', 'ENDBLK',
    '0', 'BLOCK', '2', '*OTHER', '0', 'MTEXT', '5', 'OTHER', '1', '2.9±0.1', '0', 'ENDBLK',
    '0', 'ENDSEC', '0', 'SECTION', '2', 'ENTITIES',
    '0', 'DIMENSION', '5', '741B3', '100', 'AcDbDimension', '2', '*D46',
    '1', '2.9%%p0.1', '42', '8.75', '100', 'AcDbRotatedDimension',
    ...(shared ? ['0', 'DIMENSION', '5', 'SECOND', '2', '*D46'] : []),
    '0', 'ENDSEC', '0', 'EOF'
  ].join('\n')
}

test('strict authored replacement synchronizes the cache even when measurement and new nominal differ', () => {
  const source = authoredDimensionFixture()
  const result = new TextDecoder().decode(acapPatchDxfBytes(new TextEncoder().encode(source), [{
    mode: 'replace-by-handle', handle: '741b3', value: '2.925±0.075', syncDimensionDisplay: true
  }]))
  expect(result).toContain('1\n{\\W0.8;2.925{\\U+00B1}0.075}')
  expect(result).toContain('1\n2.925{\\U+00B1}0.075\n42\n8.75')
  expect(result).toContain('5\nOTHER\n1\n2.9±0.1')
  expect(result).toContain('5\nGEOMETRY\n10\n5\n20\n9')
  expect(result).toContain('5\n741DB\n10\n12\n20\n24\n40\n2')
})

test('strict replacement keeps a separate diameter glyph without repeating it in cached text', () => {
  const source = authoredDimensionFixture(['0', 'MTEXT', '5', 'MARKER', '1', '%%c'])
  const result = acapPatchDxfText(source, [{
    mode: 'replace-by-handle', handle: '741B3', value: '%%c3.2', syncDimensionDisplay: true
  }])
  expect(result).toContain('1\n{\\W0.8;3.2}')
  expect(result).toContain('1\n%%c3.2\n42\n8.75')
  expect(result).toContain('5\nMARKER\n1\n%%c')
})

test('strict cache synchronization fails closed for ambiguous, shared or missing blocks', () => {
  const patch = { mode: 'replace-by-handle' as const, handle: '741B3', value: '3.2', syncDimensionDisplay: true }
  expect(() => acapPatchDxfText(authoredDimensionFixture(['0', 'TEXT', '5', 'EXTRA', '1', '0.1']), [patch]))
    .toThrow('DIMENSION_DISPLAY_AMBIGUOUS')
  expect(() => acapPatchDxfText(authoredDimensionFixture([], true), [patch])).toThrow('DIMENSION_DISPLAY_SHARED')
  expect(() => acapPatchDxfText(minimalDxf, [patch])).toThrow('DIMENSION_DISPLAY_UNRESOLVED')
})

test('replaces text by normalized content match', () => {
  const result = acapPatchDxfText(minimalDxf, [
    { mode: 'replace-by-text', oldText: '材料', value: 'GH4065A' }
  ])

  expect(result).toContain('\n5\nA2\n')
  expect(result).toContain('\n1\nGH4065A\n')
})

test('clears every matching formatted MTEXT representation', () => {
  const source = [
    '0', 'SECTION', '2', 'ENTITIES',
    '0', 'MTEXT', '5', 'A1', '1', '{\\C256; 原材料尺寸}',
    '0', 'MTEXT', '5', 'A2', '1', '原材料尺寸',
    '0', 'MTEXT', '5', 'A3', '1', '其他文字',
    '0', 'ENDSEC', '0', 'EOF'
  ].join('\n')

  const result = acapPatchDxfText(source, [{
    mode: 'replace-by-text',
    oldText: '原材料尺寸',
    value: '',
    all: true
  }])

  expect(result).not.toContain('原材料尺寸')
  expect(result).toContain('\n1\n其他文字\n')
})

test('matches UTF-8 source text in the byte-preserving patcher', () => {
  const source = [
    '0', 'SECTION', '2', 'ENTITIES',
    '0', 'MTEXT', '5', 'A1', '1', '原材料尺寸',
    '0', 'ENDSEC', '0', 'EOF'
  ].join('\n')
  const bytes = new TextEncoder().encode(source)

  const result = new TextDecoder().decode(acapPatchDxfBytes(bytes, [{
    mode: 'replace-by-text',
    oldText: '原材料尺寸',
    value: '',
    all: true
  }]))

  expect(result).not.toContain('原材料尺寸')
})

test('delimits Unicode escapes before hexadecimal page digits', () => {
  const bytes = new TextEncoder().encode(minimalDxf)
  const result = new TextDecoder().decode(acapPatchDxfBytes(bytes, [{
    mode: 'replace-by-handle',
    handle: 'a2',
    value: '共15页'
  }]))

  expect(result).toContain('{\\U+5171}15\\U+9875')
})

test('appends a text entity into the entities section', () => {
  const result = acapPatchDxfText(minimalDxf, [
    {
      mode: 'append-text',
      value: 'PART_NO',
      position: { x: 10, y: 20 },
      height: 3,
      layer: '0'
    }
  ])

  expect(result).toContain('\n1\nPART_NO\n')
  expect(result).toContain('\n40\n3\n')
  expect(result).toContain('\n1\nPART_NO\n100\nAcDbText\n')

  const appendedIndex = result.indexOf('\n1\nPART_NO\n')
  const objectsIndex = result.indexOf('\n0\nSECTION\n2\nOBJECTS\n')
  expect(appendedIndex).toBeLessThan(objectsIndex)
})

test('appends persistent table overlay MTEXT with model-space owner and alignment', () => {
  const source = [
    '0', 'SECTION',
    '2', 'HEADER',
    '9', '$HANDSEED',
    '5', '20',
    '0', 'ENDSEC',
    '0', 'SECTION',
    '2', 'TABLES',
    '0', 'TABLE',
    '2', 'BLOCK_RECORD',
    '0', 'BLOCK_RECORD',
    '5', '1F',
    '2', '*Model_Space',
    '0', 'ENDTAB',
    '0', 'ENDSEC',
    '0', 'SECTION',
    '2', 'ENTITIES',
    '0', 'ENDSEC',
    '0', 'EOF'
  ].join('\n')

  const result = acapPatchDxfText(source, [
    {
      mode: 'append-text',
      value: 'VISIBLE_CELL',
      position: { x: 12, y: 34 },
      height: 3,
      width: 20,
      layer: '0',
      entityType: 'MTEXT',
      attachmentPoint: 5
    }
  ])

  expect(result).toContain('\n0\nMTEXT\n')
  expect(result).toContain('\n330\n1F\n')
  expect(result).toContain('\n71\n5\n')
  expect(result).toContain('\n1\nVISIBLE_CELL\n')
  expect(result).toContain('\n9\n$HANDSEED\n5\n22\n')
})

test('appends a persistent circle into model space', () => {
  const source = [
    '0', 'SECTION',
    '2', 'HEADER',
    '9', '$HANDSEED',
    '5', '20',
    '0', 'ENDSEC',
    '0', 'SECTION',
    '2', 'TABLES',
    '0', 'TABLE',
    '2', 'BLOCK_RECORD',
    '0', 'BLOCK_RECORD',
    '5', '1F',
    '2', '*Model_Space',
    '0', 'ENDTAB',
    '0', 'ENDSEC',
    '0', 'SECTION',
    '2', 'ENTITIES',
    '0', 'ENDSEC',
    '0', 'EOF'
  ].join('\n')

  const result = acapPatchDxfText(source, [{
    mode: 'append-circle',
    position: { x: 12, y: 34, z: 0 },
    radius: 2.25,
    layer: '0'
  }])

  expect(result).toContain('\n0\nCIRCLE\n')
  expect(result).toContain('\n330\n1F\n')
  expect(result).toContain('\n100\nAcDbCircle\n')
  expect(result).toContain('\n10\n12\n20\n34\n30\n0\n40\n2.25\n')
  expect(result).toContain('\n9\n$HANDSEED\n5\n22\n')
})

test('appends a text entity into a named block before ENDBLK', () => {
  const source = [
    '0', 'SECTION', '2', 'BLOCKS',
    '0', 'BLOCK', '5', 'B1', '2', 'TARGET',
    '0', 'LINE', '5', 'L1', '10', '0', '20', '0', '11', '1', '21', '1',
    '0', 'ENDBLK', '5', 'B2',
    '0', 'ENDSEC',
    '0', 'SECTION', '2', 'ENTITIES',
    '0', 'ENDSEC', '0', 'EOF'
  ].join('\n')

  const result = acapPatchDxfText(source, [
    {
      mode: 'append-text',
      blockName: 'TARGET',
      value: 'IN_BLOCK',
      position: { x: 5, y: 6 },
      height: 3,
      layer: '0'
    }
  ])

  const textIndex = result.indexOf('\n1\nIN_BLOCK\n')
  const endblkIndex = result.indexOf('\n0\nENDBLK\n')
  expect(textIndex).toBeGreaterThan(-1)
  expect(textIndex).toBeLessThan(endblkIndex)
  expect(result).toContain('\n330\nB1\n')
})

test('appends a text entity into a block by handle when source text is not UTF-8', () => {
  const source = [
    '0', 'SECTION', '2', 'BLOCKS',
    '0', 'BLOCK', '5', 'B1', '330', 'BTR1', '2', 'BROKEN_NAME',
    '0', 'ENDBLK', '5', 'B2',
    '0', 'ENDSEC',
    '0', 'SECTION', '2', 'ENTITIES',
    '0', 'ENDSEC', '0', 'EOF'
  ].join('\n')

  const result = acapPatchDxfText(source, [
    {
      mode: 'append-text',
      blockName: '不存在的原始名称',
      blockHandle: 'BTR1',
      value: 'BY_HANDLE',
      position: { x: 1, y: 2 },
      height: 3,
      layer: '0'
    }
  ])

  expect(result.indexOf('\n1\nBY_HANDLE\n')).toBeLessThan(result.indexOf('\n0\nENDBLK\n'))
  expect(result).toContain('\n330\nB1\n')
})

test('audited C3 conversion replaces TEXT in place, preserving owner/layer and no duplicate', () => {
  const source = ['0','SECTION','2','ENTITIES','0','TEXT','5','ABC','330','OWNER','100','AcDbEntity','8','NOTES',
    '100','AcDbText','10','10','20','20','30','0','40','3','1','old','100','AcDbText','73','0',
    '0','ENDSEC','0','EOF'].join('\n')
  const patch = {mode: 'audited-text-layout' as const, handle:'ABC', value:'new', expectedType:'TEXT' as const,
    position:{x:10,y:23,z:0},height:3,convertToMText:true,width:95,attachmentPoint:1,styleName:'STANDARD'}
  const result = acapPatchDxfText(source, [patch])
  expect(result).toContain('\n0\nMTEXT\n5\nABC\n330\nOWNER\n')
  expect(result).toContain('\n8\nNOTES\n')
  expect(result).toContain('\n20\n23\n')
  expect(result).toContain('\n41\n95\n')
  expect(result).toContain('\n7\nSTANDARD\n')
  expect(result).not.toContain('AcDbText')
  expect(result.match(/\n5\nABC\n/g)).toHaveLength(1)
  expect(() => acapPatchDxfText(source, [{...patch,handle:'MISSING'}])).toThrow('missing')
  expect(() => acapPatchDxfText(source, [{...patch,expectedType:'MTEXT'}])).toThrow('type mismatch')
})

test('leaves table and object records untouched', () => {
  const result = acapPatchDxfText(minimalDxf, [
    { mode: 'replace-by-handle', handle: 'a1', value: 'NEW' }
  ])

  expect(result).toContain('\n0\nDICTIONARY\n')
  expect(result).toContain('\n5\nC\n')
})

test('audited inspection layout persists width and centered attachment without duplicating MTEXT', () => {
  const source = ['0','SECTION','2','ENTITIES','0','MTEXT','5','ABC','330','OWNER','100','AcDbEntity','8','NOTES',
    '100','AcDbMText','10','10','20','20','30','0','40','3','41','65','71','1','1','old',
    '0','ENDSEC','0','EOF'].join('\n')
  const result = acapPatchDxfText(source, [{mode:'audited-text-layout',handle:'ABC',expectedType:'MTEXT',
    value:'\\pxqc;5',position:{x:12,y:18,z:0},height:2.5,width:3.8,attachmentPoint:5}])
  expect(result).toContain('\n41\n3.8\n')
  expect(result).toContain('\n71\n5\n')
  expect(result).toContain('\n20\n18\n')
  expect(result.match(/\n5\nABC\n/g)).toHaveLength(1)
  expect(result).toContain('\n330\nOWNER\n')
})

test('audited MTEXT width updates legacy single-column XDATA and rejects multiple columns', () => {
  const source = ['0','SECTION','2','BLOCKS','0','MTEXT','5','ABC','330','OWNER','100','AcDbEntity','8','0',
    '100','AcDbMText','10','12','20','-9','30','0','40','3','41','73','71','4','1','old',
    '1001','ACAD','1000','ACAD_MTEXT_COLUMN_INFO_BEGIN','1070','75','1070','2',
    '1070','76','1070','1','1070','48','1040','73','1070','49','1040','20',
    '1000','ACAD_MTEXT_COLUMN_INFO_END','1001','OTHER','1040','73','0','ENDSEC','0','EOF'].join('\n')
  const patch = {mode:'audited-text-layout' as const,handle:'ABC',expectedType:'MTEXT' as const,
    value:'new',position:{x:43,y:-9,z:0},height:3,width:60,attachmentPoint:5}
  const result = acapPatchDxfText(source, [patch])
  expect(result).toContain('\n41\n60\n')
  expect(result).toContain('\n1070\n48\n1040\n60\n')
  expect(result).toContain('\n1001\nOTHER\n1040\n73\n')
  expect(() => acapPatchDxfText(source.replace('\n76\n1070\n1\n','\n76\n1070\n2\n'), [patch]))
    .toThrow('single column')
})

test('clears every matching ODA ACAD_TABLE representation by table signature', () => {
  const cell = (value: string) => [
    '171', '1',
    '301', 'CELL_VALUE',
    '1', value,
    '302', value,
    '304', 'ACVALUE_END'
  ]
  const table = (handle: string) => [
    '0', 'ACAD_TABLE',
    '5', handle,
    '91', '2',
    '92', '2',
    ...cell('项目'),
    ...cell('内容'),
    ...cell('1'),
    ...cell('原材料尺寸')
  ]
  const source = [
    '0', 'SECTION', '2', 'ENTITIES',
    ...table('A1'),
    ...table('B2'),
    // A different table with the same target coordinate must stay untouched.
    '0', 'ACAD_TABLE', '5', 'C3', '91', '2', '92', '3',
    ...cell('项目'), ...cell('内容'), ...cell('数值'),
    ...cell('1'), ...cell('其他内容'), ...cell(''),
    '0', 'ENDSEC', '0', 'EOF'
  ].join('\n')

  const result = acapPatchDxfText(source, [{
    mode: 'replace-table-cell',
    tableHandle: 'runtime-only-id',
    row: 1,
    col: 1,
    value: '',
    tableRows: 2,
    tableColumns: 2
  }])

  expect(result).not.toContain('\n1\n原材料尺寸\n')
  expect(result).not.toContain('\n302\n原材料尺寸\n')
  expect(result).toContain('\n1\n其他内容\n')
  expect(result).toContain('\n302\n其他内容\n')
})
