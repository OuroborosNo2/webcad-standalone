/**
 * P1.7：缺层 pending 释放为公开 API（能力债，非观感拧参）。
 * 完整场景需浏览器打开 DXF；此处钉：构建产物暴露 releaseOrphanPendingEntities / beginDocumentOpen。
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import test from 'node:test'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const distJs = resolve(
  root,
  'packages/cad-simple-viewer/dist/cad-simple-viewer.js'
)

test('cad-simple-viewer dist 暴露缺层孤儿 pending 释放 API', () => {
  const src = readFileSync(distJs, 'utf8')
  assert.match(src, /releaseOrphanPendingEntities/)
  assert.match(src, /beginDocumentOpen/)
  assert.match(src, /materializeOrphanLayer/)
  // 开档结束后才 materialize，避免与晚到的真实 layerAppended 竞态
  assert.match(src, /_documentOpenActive/)
})
