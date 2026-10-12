import type { AcDbDatabase, AcDbBlockTableRecord } from '@mlightcad/data-model'
import { acapConfigureBlockAttributeDisplay } from '../src/util/AcApBlockAttributeDisplay'

function fixture(type = 'ATTDEF', constant = false, space = 'block') {
  const draw = jest.fn(function (this: {
    textString: string
    isInvisible: boolean
  }) {
    return this.isInvisible ? undefined : this.textString
  })
  const block = {
    isModelSapce: space === 'model',
    isPaperSapce: space === 'paper',
    newIterator: () => [entity]
  }
  const db = {
    tables: { blockTable: { newIterator: () => [block], getIdAt: () => block } }
  }
  const entity = {
    dxfTypeName: type,
    isConst: constant,
    isInvisible: false,
    textString: '6.3',
    tag: '6.3',
    ownerId: 'block',
    database: db,
    subWorldDraw: draw
  }
  return { entity, draw, block, db: db as unknown as AcDbDatabase }
}

describe('block attribute definition display', () => {
  it('guards nested definitions before progressive INSERT draw, including cycles', () => {
    const { db, entity, block } = fixture()
    const parent = { isModelSapce: false, isPaperSapce: false,
      newIterator: () => [{ dxfTypeName: 'INSERT', blockTableRecord: block }] }
    const entities = [entity, { dxfTypeName: 'INSERT', blockTableRecord: parent }]
    block.newIterator = () => entities as typeof entity[]
    expect(acapConfigureBlockAttributeDisplay(db, parent as unknown as AcDbBlockTableRecord)).toBe(1)
    expect(entity.subWorldDraw()).toBeUndefined()
    expect(acapConfigureBlockAttributeDisplay(db, parent as unknown as AcDbBlockTableRecord)).toBe(0)
  })
  it('suppresses variable defaults without changing their persisted data', () => {
    const { db, entity, draw } = fixture()
    expect(acapConfigureBlockAttributeDisplay(db)).toBe(1)
    expect(entity.subWorldDraw()).toBeUndefined()
    expect(draw).not.toHaveBeenCalled()
    expect(entity.textString).toBe('6.3')
    expect(entity.tag).toBe('6.3')
    expect(entity.isInvisible).toBe(false)
  })
  it.each(['ATTRIB', 'TEXT', 'MTEXT'])('preserves actual %s values', type => {
    const { db, entity } = fixture(type)
    entity.textString = '1.6'
    expect(acapConfigureBlockAttributeDisplay(db)).toBe(0)
    expect(entity.subWorldDraw()).toBe('1.6')
  })
  it('keeps constant definitions and respects invisible flags', () => {
    const { db, entity } = fixture('ATTDEF', true)
    acapConfigureBlockAttributeDisplay(db)
    expect(entity.subWorldDraw()).toBe('6.3')
    entity.isInvisible = true
    expect(entity.subWorldDraw()).toBeUndefined()
  })
  it.each(['model', 'paper'])(
    'keeps loose %s-space ATTDEF drawing behavior',
    space => {
      const { db, entity, draw } = fixture('ATTDEF', false, space)
      expect(acapConfigureBlockAttributeDisplay(db)).toBe(0)
      expect(entity.subWorldDraw).toBe(draw)
    }
  )
  it('is idempotent and checks edited constant flags at draw time', () => {
    const { db, entity } = fixture()
    acapConfigureBlockAttributeDisplay(db)
    const wrapper = entity.subWorldDraw
    expect(acapConfigureBlockAttributeDisplay(db)).toBe(0)
    expect(entity.subWorldDraw).toBe(wrapper)
    entity.isConst = true
    expect(entity.subWorldDraw()).toBe('6.3')
  })
  it('allows a definition subsequently moved into drawing space', () => {
    const { db, entity, block } = fixture()
    acapConfigureBlockAttributeDisplay(db)
    block.isModelSapce = true
    expect(entity.subWorldDraw()).toBe('6.3')
  })
})
