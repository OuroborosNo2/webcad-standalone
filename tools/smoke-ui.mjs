import { createRequire } from 'node:module'
import { spawn } from 'node:child_process'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { ROOT } from './api.mjs'
const require = createRequire(join(ROOT, 'packages/cad-viewer-example/package.json'))
const { chromium } = require('@playwright/test')
const port = process.env.WEBCAD_TEST_PORT || '5197', base = `http://127.0.0.1:${port}`
const out = join(ROOT, 'verification'); await mkdir(out, { recursive: true })
const child = spawn(process.execPath, ['tools/serve.mjs'], { cwd: ROOT, env: { ...process.env, WEBCAD_HOST: '127.0.0.1', WEBCAD_PORT: port }, windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] })
let serverLog = ''; child.stdout.on('data', b => { serverLog += b }); child.stderr.on('data', b => { serverLog += b })
let browser
const checks = [], errors = []
try {
  for (let i = 0; i < 100 && !serverLog.includes('WebCAD:'); i++) { if (child.exitCode !== null) throw Error(serverLog); await new Promise(r => setTimeout(r, 100)) }
  if (!serverLog.includes('WebCAD:')) throw Error('Server did not start: ' + serverLog)
  browser = await chromium.launch({ channel: process.env.WEBCAD_TEST_BROWSER || (process.platform === 'win32' ? 'msedge' : 'chromium'), headless: true })
  const page = await browser.newPage({ viewport: { width: 1600, height: 1000 }, acceptDownloads: true })
  page.on('pageerror', error => errors.push(error.message))
  await page.goto(base, { waitUntil: 'domcontentloaded', timeout: 60000 })
  await page.waitForFunction(() => !!window.WebCAD, { timeout: 60000 })
  await page.getByRole('button', { name: '保存 DXF', exact: true }).click()
  await page.waitForTimeout(150)
  const call = (method, params = {}) => page.evaluate(async ({ method, params }) => {
    if (params.byteArray) { params.bytes = new Uint8Array(params.byteArray); delete params.byteArray }
    const reply = await window.WebCAD.request(method, params)
    if (!reply.ok) throw Error(JSON.stringify(reply.error))
    if (reply.data?.bytes) reply.data.bytes = Array.from(reply.data.bytes)
    return reply.data
  }, { method, params })
  const bytes = Array.from(await readFile(join(ROOT, 'examples/sample.dxf')))
  await call('document.open', { name: 'sample.dxf', byteArray: bytes }); checks.push('open synthetic DXF')
  let entities = await call('entities.list'); assert.equal(entities.total, 5)
  const original = entities.items.find(e => e.text === 'WebCAD sample')
  await call('text.update', { id: original.id, text: 'Edited by partner' })
  const created = await call('text.create', { text: 'New standalone text', x: 0, y: 65, height: 3 })
  await call('text.delete', { id: created.id }); checks.push('text update/create/delete')
  const line = entities.items.find(e => e.type === 'LINE'), circle = entities.items.find(e => e.type === 'CIRCLE')
  await call('groups.create', { ids: [line.id, circle.id] })
  await call('selection.set', { ids: [line.id] }); assert.equal((await call('selection.get')).ids.length, 2)
  await call('groups.selectionMode', { mode: 'single' }); await call('selection.set', { ids: [line.id] }); assert.equal((await call('selection.get')).ids.length, 1)
  await call('groups.selectionMode', { mode: 'whole' })
  await call('groups.translate', { ids: [line.id, circle.id], dx: 120, dy: 0, copy: true }); assert.equal((await call('groups.list')).groups.length, 2)
  checks.push('group selection and independent group copy')
  await call('groups.ungroup', { ids: [line.id, circle.id] })
  await call('blocks.create', { label: 'Sample', ids: [line.id, circle.id] })
  const block = (await call('blocks.list')).blocks[0]
  await call('blocks.insert', { name: block.name, x: 0, y: -70, rotation: 0, scale: 1 })
  const blockDetail = await call('blocks.describe', { name: block.name })
  await call('blocks.update', { name: block.name, edits: [{ id: blockDetail.members.find(e => e.type === 'CIRCLE').id, radius: 15 }] })
  assert.equal((await call('blocks.list')).blocks[0].instances.length, 2); checks.push('shared block create/insert/update')
  const exported = await call('document.export'); const exportedBytes = Uint8Array.from(exported.bytes)
  await writeFile(join(out, 'edited-sample.dxf'), exportedBytes)
  assert.match(Buffer.from(exportedBytes).toString('utf8'), /Edited by partner/)
  await call('document.open', { name: 'roundtrip.dxf', byteArray: exported.bytes })
  entities = await call('entities.list'); assert.ok(entities.items.some(e => e.text === 'Edited by partner'))
  assert.equal((await call('groups.list')).groups.length, 1); assert.equal((await call('blocks.list')).blocks[0].instances.length, 2)
  checks.push('incremental DXF save and reopen')
  await page.waitForTimeout(1500)
  await page.screenshot({ path: join(out, 'workspace.png'), fullPage: true })
  const pdfEvent = page.waitForEvent('download', { timeout: 60000 })
  await call('document.download', { format: 'pdf' })
  const pdf = await pdfEvent; await pdf.saveAs(join(out, 'sample.pdf'))
  const pdfBytes = await readFile(join(out, 'sample.pdf')); assert.ok(pdfBytes.subarray(0, 5).equals(Buffer.from('%PDF-'))); assert.ok(pdfBytes.length > 1000); checks.push('rendered scene PDF export')
  await call('document.open', { name: 'readonly.dxf', byteArray: bytes, mode: 'read' })
  const denied = await page.evaluate(() => window.WebCAD.request('text.create', { text: 'denied', x: 1, y: 1 }))
  assert.equal(denied.ok, false); assert.equal(denied.error.code, 'READ_ONLY'); checks.push('read-only mutation rejected')
  const bad = await page.evaluate(() => window.WebCAD.request('unknown.method'))
  assert.equal(bad.error.code, 'METHOD_NOT_FOUND'); checks.push('browser method errors')
  if (process.env.WEBCAD_ODA_PATH) {
    let r = await fetch(base + '/api/v1/conversions/dxf-to-dwg?filename=sample.dxf', { method: 'POST', headers: { 'Content-Type': 'application/octet-stream' }, body: exportedBytes })
    if (!r.ok) throw Error(await r.text())
    const dwg = new Uint8Array(await r.arrayBuffer()); await writeFile(join(out, 'sample.dwg'), dwg)
    r = await fetch(base + '/api/v1/conversions/dwg-to-dxf?filename=sample.dwg', { method: 'POST', headers: { 'Content-Type': 'application/octet-stream' }, body: dwg })
    if (!r.ok) throw Error(await r.text())
    const back = Array.from(new Uint8Array(await r.arrayBuffer()))
    await call('document.open', { name: 'oda-roundtrip.dxf', byteArray: back })
    assert.ok((await call('entities.list')).items.some(e => e.text === 'Edited by partner'))
    assert.equal((await call('blocks.list')).blocks[0].instances.length, 2); checks.push('actual ODA DXF → DWG → DXF and browser reopen')
  }
  await page.goto(base + '/examples/embed.html', { waitUntil: 'domcontentloaded' })
  await page.waitForFunction(() => document.querySelector('#file')?.disabled === false, { timeout: 60000 })
  await page.setInputFiles('#file', join(ROOT, 'examples/sample.dxf'))
  await page.getByText('图纸已打开。', { exact: true }).waitFor({ timeout: 90000 })
  await page.getByRole('button', { name: '读取图纸信息' }).click()
  await page.waitForFunction(() => document.querySelector('#status').textContent.includes('sample.dxf'))
  checks.push('same-origin iframe ready/request/response and typed file payload')
  assert.deepEqual(errors, [])
  await writeFile(join(out, 'ui-result.json'), JSON.stringify({ status: 'PASS', checks, pageErrors: errors }, null, 2))
  console.log(JSON.stringify({ status: 'PASS', checks }))
} catch (error) {
  await writeFile(join(out, 'ui-result.json'), JSON.stringify({ status: 'FAIL', checks, message: String(error), pageErrors: errors }, null, 2))
  throw error
} finally { if (browser) await browser.close(); child.kill() }
