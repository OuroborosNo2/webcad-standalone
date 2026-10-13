import {
  ACAP_AUTOCAD_2010_DXF_VERSION,
  acapDxfOutForAutoCad2010,
  acapNormalizeDxfForAutoCad2010
} from '../../src/util/AcApDxfExportCompat'

describe('dxfOut ODA-readable normalize (Track A)', () => {
  it('strips unstable header vars and raises HANDSEED above entity handles', () => {
    const raw = [
      '0','SECTION','2','HEADER',
      '9','$ACADVER','1','AC1024',
      '9','$HANDSEED','5','1',
      '9','$CETRANSPARENCY','440','255',
      '0','ENDSEC',
      '0','SECTION','2','ENTITIES',
      '0','LINE','5','25','100','AcDbEntity','8','0','100','AcDbLine',
      '10','0','20','0','30','0','11','1','21','0','31','0',
      '0','ENDSEC','0','EOF'
    ].join('\n')
    const norm = String(acapNormalizeDxfForAutoCad2010(raw))
    expect(norm.includes('$CETRANSPARENCY')).toBe(false)
    const lines = norm.split(/\r?\n/)
    const idx = lines.findIndex((l) => l.trim() === '$HANDSEED')
    expect(idx).toBeGreaterThan(-1)
    const handseed = parseInt(lines[idx + 2], 16)
    expect(handseed).toBeGreaterThan(0x25)
  })

  it('acapDxfOutForAutoCad2010 wraps dxfOut + normalize', () => {
    const calls: unknown[] = []
    const database = {
      dxfOut: (objectId?: unknown, precision?: number, version?: string) => {
        calls.push([objectId, precision, version])
        return [
          '0','SECTION','2','HEADER',
          '9','$HANDSEED','5','1',
          '9','$CETRANSPARENCY','440','255',
          '0','ENDSEC','0','EOF'
        ].join('\n')
      }
    }
    const out = String(acapDxfOutForAutoCad2010(database))
    expect(calls).toEqual([[undefined, 6, ACAP_AUTOCAD_2010_DXF_VERSION]])
    expect(out.includes('$CETRANSPARENCY')).toBe(false)
  })
})
