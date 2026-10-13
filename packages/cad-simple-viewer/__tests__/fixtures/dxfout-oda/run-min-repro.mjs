/**
 * 最小 LINE/CIRCLE：raw dxfOut vs ExportCompat 规范化
 * 用法: node run-min-repro.mjs [outDir]
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const outDir = resolve(process.argv[2] || resolve(__dirname, 'out'))
mkdirSync(outDir, { recursive: true })
const require = createRequire(import.meta.url)

function loadDataModel() {
  const candidates = [
    process.env.WEBCAD_DATAMODEL_CJS,
    '@mlightcad/data-model',
  ].filter(Boolean)
  for (const c of candidates) {
    try { return require(c) } catch { /* next */ }
  }
  throw new Error('无法加载 @mlightcad/data-model，请设置 WEBCAD_DATAMODEL_CJS')
}

const dm = loadDataModel()
const { AcDbDatabase, AcDbLine, AcDbCircle, AcGePoint3d } = dm
const { acapNormalizeDxfForAutoCad2010 } = require('../../../lib/util/AcApDxfExportCompat.js')

const db = new AcDbDatabase()
const model = db.tables.blockTable.modelSpace
model.appendEntity(new AcDbLine(new AcGePoint3d(0, 0, 0), new AcGePoint3d(100, 0, 0)))
model.appendEntity(new AcDbCircle(new AcGePoint3d(50, 25, 0), 15))
const raw = String(db.dxfOut(undefined, 6, 'AC1024'))
const norm = String(acapNormalizeDxfForAutoCad2010(raw))
writeFileSync(resolve(outDir, 'min_raw.dxf'), raw, 'utf8')
writeFileSync(resolve(outDir, 'min_norm.dxf'), norm, 'utf8')
console.log(JSON.stringify({ outDir, rawBytes: Buffer.byteLength(raw), normBytes: Buffer.byteLength(norm) }, null, 2))
