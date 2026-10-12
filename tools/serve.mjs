import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { resolve, extname, sep } from 'node:path'
import { createApi, ROOT } from './api.mjs'
const handleApi = createApi(), root = resolve(ROOT, 'packages/cad-viewer-example/dist')
const port = Number(process.env.WEBCAD_PORT || 5174)
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid WEBCAD_PORT')
await stat(resolve(root, 'index.html')).catch(() => { throw new Error('Build the viewer first: pnpm build') })
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.wasm': 'application/wasm', '.png': 'image/png', '.ico': 'image/x-icon', '.woff2': 'font/woff2' }
const server = createServer(async (req, res) => {
  try {
    if (await handleApi(req, res)) return
    if (!['GET', 'HEAD'].includes(req.method)) { res.writeHead(405, { Allow: 'GET, HEAD' }); return res.end() }
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
    const file = resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname))
    if (!file.startsWith(root + sep)) { res.writeHead(404); return res.end() }
    const bytes = await readFile(file)
    res.setHeader('Content-Type', mime[extname(file)] || 'application/octet-stream'); res.setHeader('X-Content-Type-Options', 'nosniff'); res.setHeader('Content-Length', bytes.length)
    res.end(req.method === 'HEAD' ? undefined : bytes)
  } catch { if (!res.headersSent) res.writeHead(404); res.end('Not found') }
})
server.requestTimeout = 30000
server.listen(port, process.env.WEBCAD_HOST || '127.0.0.1', () => console.log(`WebCAD: http://${process.env.WEBCAD_HOST || '127.0.0.1'}:${port}/`))
