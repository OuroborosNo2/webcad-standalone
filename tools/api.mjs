import { randomUUID } from 'node:crypto'
import { mkdtemp, mkdir, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises'
import { spawn } from 'node:child_process'
import { dirname, extname, join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { fileURLToPath } from 'node:url'
export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
export const API = '/api/v1'
export class ApiError extends Error {
  constructor(status, code, message) { super(message); this.status = status; this.code = code }
}
function integer(env, name, fallback, maximum) {
  if (!env[name]) return fallback
  const value = Number(env[name])
  if (!Number.isInteger(value) || value < 1 || value > maximum) throw new Error(`Invalid ${name}`)
  return value
}
export function configFromEnv(env = process.env) {
  return {
    odaPath: env.WEBCAD_ODA_PATH ? resolve(ROOT, env.WEBCAD_ODA_PATH) : '',
    fontDir: env.WEBCAD_FONT_DIR ? resolve(ROOT, env.WEBCAD_FONT_DIR) : '',
    remoteFonts: env.WEBCAD_REMOTE_FONTS !== '0',
    maxUploadBytes: integer(env, 'WEBCAD_MAX_UPLOAD_BYTES', 67108864, 536870912),
    timeoutMs: integer(env, 'WEBCAD_CONVERT_TIMEOUT_MS', 120000, 600000),
    concurrency: integer(env, 'WEBCAD_CONVERT_CONCURRENCY', 1, 8)
  }
}
const available = async p => { try { return !!p && (await stat(p)).isFile() } catch { return false } }
const json = (res, status, value) => { res.statusCode = status; res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.end(JSON.stringify(value)) }
function method(req, res, expected) {
  if (req.method !== expected) { res.setHeader('Allow', expected); throw new ApiError(405, 'METHOD_NOT_ALLOWED', `Use ${expected}.`) }
}
export function validateFileName(value, extension) {
  if (typeof value !== 'string' || value.length > 180 || !value.trim() || /[<>:"/\\|?*\x00-\x1f]/.test(value) || value.startsWith('.') || !value.toLowerCase().endsWith(extension)) throw new ApiError(400, 'INVALID_FILENAME', `filename must be a plain ${extension} file name, without a path.`)
  return value
}
async function body(req, limit) {
  if (Number(req.headers['content-length']) > limit) { req.resume(); throw new ApiError(413, 'PAYLOAD_TOO_LARGE', `Maximum input size is ${limit} bytes.`) }
  return new Promise((resolveBody, reject) => {
    let bytes = 0, done = false
    const chunks = []
    req.on('data', chunk => {
      if (done) return
      bytes += chunk.length
      if (bytes > limit) { done = true; chunks.length = 0; reject(new ApiError(413, 'PAYLOAD_TOO_LARGE', `Maximum input size is ${limit} bytes.`)); return }
      chunks.push(chunk)
    })
    req.on('end', () => { if (!done) resolveBody(Buffer.concat(chunks)) })
    req.on('error', reject)
    req.on('aborted', () => reject(new ApiError(400, 'REQUEST_ABORTED', 'Upload interrupted.')))
  })
}
export function validateContent(bytes, extension) {
  if (!bytes.length) throw new ApiError(400, 'EMPTY_FILE', 'The uploaded file is empty.')
  const valid = extension === '.dwg' ? /^AC10\d\d/.test(bytes.subarray(0, 6).toString('ascii')) : /(?:^|\r?\n)\s*0\r?\nSECTION\r?\n/.test(bytes.subarray(0, 8192).toString('utf8'))
  if (!valid) throw new ApiError(422, 'INVALID_CAD_FILE', 'Expected DWG or ASCII DXF; binary DXF is not supported.')
}
async function runConverter(config, input, output, target, signal) {
  const env = { ...process.env }; delete env.QT_PLUGIN_PATH; delete env.QT_QPA_PLATFORM_PLUGIN_PATH
  await new Promise((resolveRun, reject) => {
    if (signal.aborted) return reject(new ApiError(499, 'REQUEST_ABORTED', 'Request cancelled.'))
    const child = spawn(config.odaPath, [input, output, 'ACAD2010', target, '0', '1', target === 'DXF' ? '*.dwg' : '*.dxf'], { cwd: dirname(config.odaPath), env, windowsHide: true, stdio: 'ignore' })
    let failure
    const cancel = () => { failure = new ApiError(499, 'REQUEST_ABORTED', 'Request cancelled.'); child.kill() }
    signal.addEventListener('abort', cancel, { once: true })
    const timer = setTimeout(() => { failure = new ApiError(504, 'CONVERSION_TIMEOUT', 'Conversion exceeded the configured timeout.'); child.kill() }, config.timeoutMs)
    child.once('error', () => { failure = new ApiError(503, 'CONVERTER_UNAVAILABLE', 'ODA could not start. Check WEBCAD_ODA_PATH.') })
    child.once('close', code => { clearTimeout(timer); signal.removeEventListener('abort', cancel); if (failure) reject(failure); else if (code !== 0) reject(new ApiError(422, 'CONVERSION_FAILED', 'ODA could not convert this drawing.')); else resolveRun() })
  })
}
const REMOTE_FONTS = 'https://cdn.jsdelivr.net/gh/mlightcad/cad-data@main/fonts/'
export function createApi(config = configFromEnv(), hooks = {}) {
  let active = 0
  return async function handleApi(req, res) {
    const url = new URL(req.url, 'http://localhost')
    if (!url.pathname.startsWith('/api/')) return false
    const requestId = randomUUID(); res.setHeader('X-Request-Id', requestId); res.setHeader('Cache-Control', 'no-store')
    try {
      const origin = req.headers.origin
      if (origin && (!/^https?:\/\//.test(origin) || new URL(origin).host !== req.headers.host)) throw new ApiError(403, 'ORIGIN_NOT_ALLOWED', 'Use a same-origin request or a server-side HTTP client.')
      if (url.pathname === API + '/health') {
        method(req, res, 'GET'); json(res, 200, { apiVersion: '1.0', service: 'webcad', status: 'ok', converter: { available: await available(config.odaPath), active, maxConcurrent: config.concurrency }, requestId })
      } else if (url.pathname === API + '/capabilities') {
        method(req, res, 'GET'); json(res, 200, { apiVersion: '1.0', conversion: { available: await available(config.odaPath), input: ['dwg', 'ascii-dxf'], output: ['dxf', 'dwg'], version: 'ACAD2010', maxUploadBytes: config.maxUploadBytes, timeoutMs: config.timeoutMs }, browser: ['text-edit', 'object-groups', 'shared-blocks', 'incremental-dxf', 'scene-pdf'], requestId })
      } else if (url.pathname === API + '/openapi.json') {
        method(req, res, 'GET'); json(res, 200, JSON.parse(await readFile(join(ROOT, 'docs/openapi.json'), 'utf8')))
      } else if ([API + '/conversions/dwg-to-dxf', API + '/conversions/dxf-to-dwg'].includes(url.pathname)) {
        method(req, res, 'POST')
        if ((req.headers['content-type'] || '').split(';')[0].trim().toLowerCase() !== 'application/octet-stream') throw new ApiError(415, 'UNSUPPORTED_MEDIA_TYPE', 'Send raw bytes with Content-Type: application/octet-stream.')
        if ([...url.searchParams.keys()].some(k => k !== 'filename') || url.searchParams.getAll('filename').length !== 1) throw new ApiError(400, 'INVALID_QUERY', 'Supply exactly one filename query parameter.')
        const target = url.pathname.endsWith('dwg-to-dxf') ? 'DXF' : 'DWG', extension = target === 'DXF' ? '.dwg' : '.dxf'
        const name = validateFileName(url.searchParams.get('filename'), extension)
        if (active >= config.concurrency) { req.resume(); res.setHeader('Retry-After', '2'); throw new ApiError(429, 'CONVERTER_BUSY', 'Conversion capacity is busy. Retry later.') }
        active++
        let dir
        const controller = new AbortController(), cancel = () => { if (!res.writableEnded) controller.abort() }
        res.once('close', cancel)
        try {
          const bytes = await body(req, config.maxUploadBytes); validateContent(bytes, extension)
          if (!(await available(config.odaPath))) throw new ApiError(503, 'CONVERTER_UNAVAILABLE', 'Install ODA and configure WEBCAD_ODA_PATH; DXF viewing remains available.')
          dir = await mkdtemp(join(tmpdir(), 'webcad-convert-'))
          const input = join(dir, 'input'), output = join(dir, 'output'); await mkdir(input); await mkdir(output)
          await writeFile(join(input, 'drawing' + extension), bytes)
          await (hooks.runConverter || runConverter)(config, input, output, target, controller.signal)
          const outputName = 'drawing.' + target.toLowerCase(), candidates = await readdir(output), match = candidates.find(item => item.toLowerCase() === outputName)
          if (!match) throw new ApiError(422, 'CONVERSION_FAILED', 'ODA did not produce the expected output.')
          const result = await readFile(join(output, match))
          if (!result.length) throw new ApiError(422, 'CONVERSION_FAILED', 'ODA produced an empty output.')
          res.setHeader('Content-Type', 'application/octet-stream')
          res.setHeader('Content-Disposition', `attachment; filename="drawing.${target.toLowerCase()}"; filename*=UTF-8''${encodeURIComponent(name.slice(0, -4) + '.' + target.toLowerCase())}`)
          res.setHeader('Content-Length', result.length); res.end(result)
        } finally { res.removeListener('close', cancel); try { if (dir) await rm(dir, { recursive: true, force: true }) } finally { active-- } }
      } else if (url.pathname.startsWith(API + '/fonts/')) {
        method(req, res, 'GET')
        const name = url.pathname.slice((API + '/fonts/').length)
        if (!/^[a-zA-Z0-9_-][\w.-]*\.(json|ttf|otf|woff2?|shx)$/i.test(name) || name.includes('..')) throw new ApiError(404, 'NOT_FOUND', 'Font not found.')
        if (name === 'fonts.json') {
          let fonts = []
          if (config.remoteFonts) { try { const response = await fetch(REMOTE_FONTS + name, { signal: AbortSignal.timeout(10000) }); if (response.ok) { const value = await response.json(); if (Array.isArray(value)) fonts = value } } catch { /* Local fonts remain usable offline. */ } }
          if (config.fontDir) { try { const custom = JSON.parse(await readFile(join(config.fontDir, 'fonts.json'), 'utf8')); if (!Array.isArray(custom)) throw Error(); fonts = [...fonts, ...custom] } catch { throw new ApiError(503, 'FONT_CONFIG_INVALID', 'Local font directory must contain a valid fonts.json array.') } }
          json(res, 200, fonts)
        } else if (config.fontDir && await available(join(config.fontDir, name))) { res.setHeader('Content-Type', extname(name) === '.ttf' ? 'font/ttf' : 'application/octet-stream'); res.end(await readFile(join(config.fontDir, name))) }
        else if (config.remoteFonts) { res.statusCode = 302; res.setHeader('Location', REMOTE_FONTS + name); res.end() }
        else throw new ApiError(404, 'NOT_FOUND', 'Font not found.')
      } else throw new ApiError(404, 'NOT_FOUND', 'Unknown API route. Use /api/v1/openapi.json.')
    } catch (error) {
      const status = error instanceof ApiError ? error.status : 500
      const code = error instanceof ApiError ? error.code : 'INTERNAL_ERROR'
      if (status >= 500) console.error(JSON.stringify({ event: 'webcad.api.error', requestId, status, code, message: error instanceof Error ? error.message : String(error) }))
      if (!res.headersSent && !res.destroyed) json(res, status, { error: { code, message: error instanceof ApiError ? error.message : 'Unexpected service error.', requestId } })
    }
    return true
  }
}
