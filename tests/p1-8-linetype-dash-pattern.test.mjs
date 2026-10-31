/**
 * P1.8 G12：ODA 假 complex flag 不得把 CENTER 负 gap 翻成实线。
 * 直接钉 three-renderer / svg-plugin 源码逻辑（不依赖已 build 的 dist）。
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import test from 'node:test'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const shaderSrc = readFileSync(
  join(
    root,
    'packages/three-renderer/src/style/AcTrLinePatternShaders.ts'
  ),
  'utf8'
)
const svgSrc = readFileSync(
  join(root, 'packages/cad-svg-plugin/src/AcSvgStyleUtil.ts'),
  'utf8'
)

test('shader gates gap→dash rewrite on real complex content', () => {
  assert.match(shaderSrc, /hasRenderableComplexContent/)
  assert.ok(
    shaderSrc.includes('hasRenderableComplexContent(pattern[i])'),
    'shader must call hasRenderableComplexContent before flipping gaps'
  )
  assert.ok(
    !shaderSrc.includes(
      'if (len < 0 && pattern[i].elementTypeFlag !== 0) {\n        // If current element is a complex linetype element.'
    ),
    'old unconditional complex-gap rewrite must be gone'
  )
})

test('SVG dash util uses the same real-complex gate', () => {
  assert.match(svgSrc, /hasRenderableComplexContent/)
  assert.ok(
    svgSrc.includes('this.hasRenderableComplexContent(element)'),
    'SVG util must gate complex-gap rewrite'
  )
})
