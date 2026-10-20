import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { once } from 'node:events'
import { mkdtemp, writeFile, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApi, configFromEnv, ApiError, resolveDwgConverterPreference } from '../tools/api.mjs'
const dxf = Buffer.from('0\nSECTION\n2\nENTITIES\n0\nENDSEC\n0\nEOF\n')
const dwg = Buffer.from('AC1024' + 'x'.repeat(64))
async function fixture(t, options = {}, hooks = {}) {
  const dir = await mkdtemp(join(tmpdir(), 'webcad-test-')), converter = join(dir, 'converter')
  await writeFile(converter, '')
  const api = createApi({ ...configFromEnv({}), remoteFonts: false, odaPath: converter, ...options }, hooks)
  const server = createServer((req, res) => api(req, res).then(handled => { if (!handled) { res.statusCode = 404; res.end() } }))
  server.listen(0, '127.0.0.1'); await once(server, 'listening')
  t.after(async () => { server.closeAllConnections(); await new Promise(r => server.close(r)); await rm(dir, { recursive: true, force: true }) })
  const base = `http://127.0.0.1:${server.address().port}`
  return { base, dir, get: path => fetch(base + path), post: (path, bytes = dxf, headers = {}) => fetch(base + path, { method: 'POST', headers: { 'content-type': 'application/octet-stream', ...headers }, body: bytes }) }
}
test('health and capability contract does not disclose local paths', async t => {
  const f = await fixture(t)
  const response = await f.get('/api/v1/health'), body = await response.json()
  assert.equal(response.status, 200); assert.equal(body.apiVersion, '1.0'); assert.equal(body.converter.available, true)
  assert.equal(body.converter.preference, 'auto'); assert.equal(body.converter.oda, true); assert.equal(body.converter.dxfToDwg, true)
  assert.equal(body.requestId, response.headers.get('x-request-id')); assert.equal(JSON.stringify(body).includes(tmpdir()), false)
  const caps = await (await f.get('/api/v1/capabilities')).json(); assert.equal(caps.conversion.maxUploadBytes, 67108864)
  assert.equal(caps.conversion.preference, 'auto')
})
test('structured failures: method, path, content-type, filename, size, data', async t => {
  const f = await fixture(t, { maxUploadBytes: 128 })
  const cases = [
    [await f.get('/api/v1/conversions/dxf-to-dwg'), 405, 'METHOD_NOT_ALLOWED'],
    [await f.get('/api/old/convert'), 404, 'NOT_FOUND'],
    [await f.post('/api/v1/conversions/dxf-to-dwg?filename=x.dxf', dxf, { 'content-type': 'application/json' }), 415, 'UNSUPPORTED_MEDIA_TYPE'],
    [await f.post('/api/v1/conversions/dxf-to-dwg?filename=../x.dxf'), 400, 'INVALID_FILENAME'],
    [await f.post('/api/v1/conversions/dxf-to-dwg?filename=x.dxf&filename=y.dxf'), 400, 'INVALID_QUERY'],
    [await f.post('/api/v1/conversions/dxf-to-dwg?filename=x.dxf', Buffer.alloc(150)), 413, 'PAYLOAD_TOO_LARGE'],
    [await f.post('/api/v1/conversions/dxf-to-dwg?filename=x.dxf', Buffer.alloc(0)), 400, 'EMPTY_FILE'],
    [await f.post('/api/v1/conversions/dxf-to-dwg?filename=x.dxf', Buffer.from('invalid')), 422, 'INVALID_CAD_FILE'],
    [await f.post('/api/v1/conversions/dxf-to-dwg?filename=x.dxf', dxf, { origin: 'https://unrelated.example' }), 403, 'ORIGIN_NOT_ALLOWED']
  ]
  for (const [response, status, code] of cases) { assert.equal(response.status, status); const value = await response.json(); assert.equal(value.error.code, code); assert.equal(value.error.requestId, response.headers.get('x-request-id')) }
})
test('missing ODA is 503 without blocking DXF capabilities', async t => {
  const f = await fixture(t, { odaPath: '', libredwgPath: '' })
  assert.equal((await (await f.get('/api/v1/health')).json()).converter.available, false)
  const r = await f.post('/api/v1/conversions/dxf-to-dwg?filename=x.dxf'); assert.equal(r.status, 503)
})
test('resolveDwgConverterPreference accepts aliases and rejects unknown values', () => {
  assert.equal(resolveDwgConverterPreference(''), 'auto')
  assert.equal(resolveDwgConverterPreference('LibreDWG'), 'libredwg')
  assert.equal(resolveDwgConverterPreference('dwg2dxf'), 'libredwg')
  assert.throws(() => resolveDwgConverterPreference('unknown-tool'))
})
test('auto uses LibreDWG for DWG→DXF when ODA is absent', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'webcad-ld-'))
  const dwg2dxf = join(dir, 'dwg2dxf.exe')
  await writeFile(dwg2dxf, '')
  t.after(async () => { await rm(dir, { recursive: true, force: true }) })
  let usedTarget
  const f = await fixture(t, { odaPath: '', libredwgPath: dwg2dxf, dwgConverter: 'auto' }, {
    runConverter: async (_c, _i, output, target) => {
      usedTarget = target
      await writeFile(join(output, 'drawing.dxf'), '0\nSECTION\n0\nENDSEC\n0\nEOF\n')
    }
  })
  const health = await (await f.get('/api/v1/health')).json()
  assert.equal(health.converter.available, true)
  assert.equal(health.converter.libredwg, true)
  assert.equal(health.converter.oda, false)
  assert.equal(health.converter.dwgToDxf, true)
  assert.equal(health.converter.dxfToDwg, false)
  const r = await f.post('/api/v1/conversions/dwg-to-dxf?filename=x.dwg', dwg)
  assert.equal(r.status, 200)
  assert.equal(usedTarget, 'DXF')
  assert.match(await r.text(), /SECTION/)
})
test('force libredwg skips ODA even when ODA exists', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'webcad-ld-force-'))
  const dwg2dxf = join(dir, 'dwg2dxf.exe')
  await writeFile(dwg2dxf, '')
  t.after(async () => { await rm(dir, { recursive: true, force: true }) })
  let sawLibre = false
  const f = await fixture(t, { libredwgPath: dwg2dxf, dwgConverter: 'libredwg' }, {
    runConverter: async (config, _i, output) => {
      assert.equal(config.dwgConverter, 'libredwg')
      sawLibre = true
      await writeFile(join(output, 'drawing.dxf'), 'libredwg-out')
    }
  })
  const r = await f.post('/api/v1/conversions/dwg-to-dxf?filename=x.dwg', dwg)
  assert.equal(r.status, 200)
  assert.equal(await r.text(), 'libredwg-out')
  assert.equal(sawLibre, true)
})
test('force oda does not fall back to LibreDWG', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'webcad-oda-force-'))
  const dwg2dxf = join(dir, 'dwg2dxf.exe')
  await writeFile(dwg2dxf, '')
  t.after(async () => { await rm(dir, { recursive: true, force: true }) })
  const f = await fixture(t, { odaPath: '', libredwgPath: dwg2dxf, dwgConverter: 'oda' }, {
    runConverter: async () => { throw new Error('should not run converter') }
  })
  const r = await f.post('/api/v1/conversions/dwg-to-dxf?filename=x.dwg', dwg)
  assert.equal(r.status, 503)
  assert.equal((await r.json()).error.code, 'CONVERTER_UNAVAILABLE')
})
test('DXF→DWG refuses LibreDWG even when preference is libredwg', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'webcad-ld-write-'))
  const dwg2dxf = join(dir, 'dwg2dxf.exe')
  await writeFile(dwg2dxf, '')
  t.after(async () => { await rm(dir, { recursive: true, force: true }) })
  const f = await fixture(t, { odaPath: '', libredwgPath: dwg2dxf, dwgConverter: 'libredwg' }, {
    runConverter: async () => { throw new Error('must not write DWG via LibreDWG') }
  })
  const r = await f.post('/api/v1/conversions/dxf-to-dwg?filename=x.dxf')
  assert.equal(r.status, 503)
  const body = await r.json()
  assert.equal(body.error.code, 'CONVERTER_UNAVAILABLE')
  assert.match(body.error.message, /ODA|LibreDWG write-back/i)
})
test('conversion isolates filenames, produces bytes and cleans temporary paths', async t => {
  let workInput
  const f = await fixture(t, {}, { runConverter: async (_c, input, output, target) => { workInput = input; assert.equal(target, 'DWG'); assert.deepEqual(await readFile(join(input, 'drawing.dxf')), dxf); await writeFile(join(output, 'drawing.dwg'), 'AC1024-output') } })
  const r = await f.post('/api/v1/conversions/dxf-to-dwg?filename=' + encodeURIComponent('中文图.dxf'))
  assert.equal(r.status, 200); assert.equal(await r.text(), 'AC1024-output'); assert.match(r.headers.get('content-disposition'), /filename\*=UTF-8''%/)
  for (let i = 0; i < 30; i++) { try { await readFile(join(workInput, 'drawing.dxf')); await new Promise(r => setTimeout(r, 10)) } catch { return } }
  assert.fail('Temporary directory was not cleaned')
})
test('busy response does not race concurrent conversions', async t => {
  let release, started
  const running = new Promise(r => { started = r })
  const f = await fixture(t, {}, { runConverter: async (_c, _i, output) => { started(); await new Promise(r => { release = r }); await writeFile(join(output, 'drawing.dwg'), 'AC1024') } })
  const first = f.post('/api/v1/conversions/dxf-to-dwg?filename=x.dxf'); await running
  const second = await f.post('/api/v1/conversions/dxf-to-dwg?filename=x.dxf'); assert.equal(second.status, 429); assert.equal(second.headers.get('retry-after'), '2')
  release(); assert.equal((await first).status, 200)
})
test('timeout and converter errors preserve stable codes; wrong output is rejected', async t => {
  for (const failure of [new ApiError(504, 'CONVERSION_TIMEOUT', 'Timeout'), null]) {
    const f = await fixture(t, {}, { runConverter: async () => { if (failure) throw failure } })
    const r = await f.post('/api/v1/conversions/dxf-to-dwg?filename=x.dxf'), value = await r.json()
    assert.equal(r.status, failure ? 504 : 422); assert.equal(value.error.code, failure ? 'CONVERSION_TIMEOUT' : 'CONVERSION_FAILED')
  }
})
test('OpenAPI is readable; fonts use documented routes', async t => {
  const f = await fixture(t), r = await f.get('/api/v1/openapi.json')
  assert.equal(r.status, 200); assert.equal((await r.json()).openapi, '3.1.0')
  assert.deepEqual(await (await f.get('/api/v1/fonts/fonts.json')).json(), [])
  assert.equal((await f.get('/api/v1/fonts/missing.ttf')).status, 404)
})
