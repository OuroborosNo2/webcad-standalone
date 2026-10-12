// node examples/convert.mjs input.dxf output.dwg [http://127.0.0.1:5174]
import { readFile, writeFile } from 'node:fs/promises'
import { basename, extname } from 'node:path'
const [input, output, base = 'http://127.0.0.1:5174'] = process.argv.slice(2)
if (!input || !output) throw Error('Usage: node examples/convert.mjs input.dxf output.dwg [baseURL]')
const from = extname(input).slice(1).toLowerCase(), to = extname(output).slice(1).toLowerCase()
if (!['dwg-dxf', 'dxf-dwg'].includes(from + '-' + to)) throw Error('Use DWG → DXF or DXF → DWG.')
const response = await fetch(`${base}/api/v1/conversions/${from}-to-${to}?filename=${encodeURIComponent(basename(input))}`, {
  method: 'POST', headers: { 'Content-Type': 'application/octet-stream' }, body: await readFile(input), signal: AbortSignal.timeout(180000)
})
if (!response.ok) throw Error(`${response.status} ${await response.text()}`)
// Refuse overwrite: choose a new output name when rerunning.
await writeFile(output, new Uint8Array(await response.arrayBuffer()), { flag: 'wx' })
console.log(`Saved ${output}; request ${response.headers.get('x-request-id')}`)
