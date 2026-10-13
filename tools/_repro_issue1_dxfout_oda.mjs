/**
 * Issue #1 复现：最小 LINE/CIRCLE dxfOut → ODA ACAD2010 DWG
 * 用法：node tools/_repro_issue1_dxfout_oda.mjs
 */
import { createRequire } from 'node:module'
import { mkdir, writeFile, readFile, readdir, copyFile, rm } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawn } from 'node:child_process'
import { tmpdir } from 'node:os'
import { acapNormalizeDxfForAutoCad2010 } from '../packages/cad-simple-viewer/src/util/AcApDxfExportCompat.ts'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const ODA =
  process.env.WEBCAD_ODA_PATH ||
  process.env.ODA_PATH ||
  'D:\\ODAFileConverter 26.4.0\\ODAFileConverter.exe'
const OUT = join(ROOT, '_tmp_pack', 'issue1_repro')

const require = createRequire(join(ROOT, 'packages/cad-simple-viewer/package.json'))
const { AcDbDatabase, AcDbLine, AcDbCircle, AcGePoint3d } = require('@mlightcad/data-model')

function extractHandseed(dxf) {
  const m = String(dxf).match(/\$HANDSEED\r?\n5\r?\n([0-9A-Fa-f]+)/)
  return m ? m[1] : '(missing)'
}

function countHandles(dxf) {
  const handles = []
  const lines = String(dxf).split(/\r?\n/)
  for (let i = 0; i < lines.length - 1; i++) {
    const code = lines[i].trim()
    if (code === '5' || code === '105') {
      const h = lines[i + 1].trim()
      if (/^[0-9A-Fa-f]+$/.test(h)) handles.push(h.toUpperCase())
    }
  }
  const uniq = new Set(handles)
  return { total: handles.length, unique: uniq.size, dupes: handles.length - uniq.size }
}

async function runOda(inputDxfPath, label) {
  const stageRoot = join(tmpdir(), `oda_issue1_${label}_${Date.now()}`)
  const inputDir = join(stageRoot, 'input')
  const outputDir = join(stageRoot, 'output')
  await mkdir(inputDir, { recursive: true })
  await mkdir(outputDir, { recursive: true })
  const staged = join(inputDir, 'drawing.dxf')
  await copyFile(inputDxfPath, staged)

  const cmd = [ODA, inputDir, outputDir, 'ACAD2010', 'DWG', '0', '1', '*.DXF']
  const result = await new Promise(resolve => {
    const child = spawn(cmd[0], cmd.slice(1), {
      cwd: dirname(ODA),
      windowsHide: true,
      stdio: ['ignore', 'pipe', 'pipe']
    })
    let stdout = ''
    let stderr = ''
    child.stdout.on('data', d => (stdout += d.toString('utf8')))
    child.stderr.on('data', d => (stderr += d.toString('utf8')))
    child.on('error', err =>
      resolve({ code: -1, stdout, stderr: String(err), files: [], errText: '' })
    )
    child.on('close', async code => {
      let files = []
      let errText = ''
      try {
        files = await readdir(outputDir)
        for (const name of files) {
          if (name.toLowerCase().endsWith('.err')) {
            errText += await readFile(join(outputDir, name), 'utf8')
          }
        }
      } catch {
        /* ignore */
      }
      resolve({ code, stdout, stderr, files, errText })
    })
  })

  const dwgName = result.files.find(n => n.toLowerCase() === 'drawing.dwg')
  let keptDwg = null
  if (dwgName) {
    keptDwg = join(OUT, `${label}.dwg`)
    await copyFile(join(outputDir, dwgName), keptDwg)
  }
  await rm(stageRoot, { recursive: true, force: true }).catch(() => {})
  return { ...result, keptDwg, cmd }
}

async function main() {
  await mkdir(OUT, { recursive: true })
  const db = new AcDbDatabase()
  const model = db.tables.blockTable.modelSpace
  const line = new AcDbLine(new AcGePoint3d(0, 0, 0), new AcGePoint3d(80, 0, 0))
  const circle = new AcDbCircle(new AcGePoint3d(40, 25, 0), 12)
  model.appendEntity([line, circle])

  const raw = String(db.dxfOut(undefined, 6, 'AC1024'))
  const normalized = String(acapNormalizeDxfForAutoCad2010(raw))

  const rawPath = join(OUT, 'minimal_raw.dxf')
  const normPath = join(OUT, 'minimal_normalized.dxf')
  await writeFile(rawPath, raw, 'utf8')
  await writeFile(normPath, normalized, 'utf8')

  const summary = {
    oda: ODA,
    entities: ['LINE', 'CIRCLE'],
    raw: {
      path: rawPath,
      bytes: Buffer.byteLength(raw, 'utf8'),
      handseed: extractHandseed(raw),
      handles: countHandles(raw)
    },
    normalized: {
      path: normPath,
      bytes: Buffer.byteLength(normalized, 'utf8'),
      handseed: extractHandseed(normalized),
      handles: countHandles(normalized),
      changed: raw !== normalized
    }
  }

  console.log('=== Issue #1 repro: dxfOut → ODA ===')
  console.log(JSON.stringify(summary, null, 2))

  console.log('\n--- ODA on RAW dxfOut ---')
  const rawOda = await runOda(rawPath, 'raw')
  console.log(
    JSON.stringify(
      {
        exitCode: rawOda.code,
        stdout: rawOda.stdout.trim(),
        stderr: rawOda.stderr.trim(),
        errFile: rawOda.errText.trim(),
        outputFiles: rawOda.files,
        dwg: rawOda.keptDwg,
        success: !!rawOda.keptDwg && rawOda.code === 0
      },
      null,
      2
    )
  )

  console.log('\n--- ODA on normalized DXF ---')
  const normOda = await runOda(normPath, 'normalized')
  console.log(
    JSON.stringify(
      {
        exitCode: normOda.code,
        stdout: normOda.stdout.trim(),
        stderr: normOda.stderr.trim(),
        errFile: normOda.errText.trim(),
        outputFiles: normOda.files,
        dwg: normOda.keptDwg,
        success: !!normOda.keptDwg && normOda.code === 0
      },
      null,
      2
    )
  )

  const report = {
    summary,
    rawOda: {
      exitCode: rawOda.code,
      stdout: rawOda.stdout,
      stderr: rawOda.stderr,
      errFile: rawOda.errText,
      files: rawOda.files,
      dwg: rawOda.keptDwg,
      success: !!rawOda.keptDwg && rawOda.code === 0
    },
    normOda: {
      exitCode: normOda.code,
      stdout: normOda.stdout,
      stderr: normOda.stderr,
      errFile: normOda.errText,
      files: normOda.files,
      dwg: normOda.keptDwg,
      success: !!normOda.keptDwg && normOda.code === 0
    }
  }
  await writeFile(join(OUT, 'repro_result.json'), JSON.stringify(report, null, 2), 'utf8')
  console.log('\nWrote', join(OUT, 'repro_result.json'))
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
