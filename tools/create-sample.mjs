import { createRequire } from 'node:module'
import { writeFile } from 'node:fs/promises'
import { ROOT } from './api.mjs'
import { join } from 'node:path'
import { acapNormalizeDxfForAutoCad2010 } from '../packages/cad-simple-viewer/src/util/AcApDxfExportCompat.ts'
const require = createRequire(join(ROOT, 'packages/cad-simple-viewer/package.json'))
const { AcDbDatabase, AcDbLine, AcDbCircle, AcDbText, AcDbMText, AcGePoint3d } = require('@mlightcad/data-model')
const db = new AcDbDatabase(), model = db.tables.blockTable.modelSpace
const line = new AcDbLine(new AcGePoint3d(0, 0, 0), new AcGePoint3d(80, 0, 0))
const circle = new AcDbCircle(new AcGePoint3d(40, 25, 0), 12)
const text = new AcDbText(); text.textString = 'WebCAD sample'; text.height = 4; text.position = new AcGePoint3d(0, 50, 0)
const chinese = new AcDbText(); chinese.textString = '通用示例图'; chinese.height = 3; chinese.position = new AcGePoint3d(0, 42, 0)
const mtext = new AcDbMText(); mtext.contents = 'Line 1\\PLine 2'; mtext.height = 3; mtext.width = 30; mtext.position = new AcGePoint3d(90, 40, 0)
model.appendEntity([line, circle, text, chinese, mtext])
await writeFile(join(ROOT, 'examples/sample.dxf'), acapNormalizeDxfForAutoCad2010(db.dxfOut(undefined, 6, 'AC1024')))
console.log('Created synthetic sample.dxf with five entities.')
