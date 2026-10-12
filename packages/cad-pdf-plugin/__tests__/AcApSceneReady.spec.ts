import { waitForPdfSceneReady } from '../src/AcApSceneReady'

test('waits for glyph completion after the layout already exists', async () => {
  const view = { cadScene: { activeLayout: {} }, isProcessingEntities: true }
  let resolved = false
  const ready = waitForPdfSceneReady(view, 1000, 2).then(() => { resolved = true })
  await new Promise(resolve => setTimeout(resolve, 10))
  expect(resolved).toBe(false)
  view.isProcessingEntities = false
  await ready
  expect(resolved).toBe(true)
})

test('does not accept an empty document or timeout as export success', async () => {
  await expect(waitForPdfSceneReady({ cadScene: { activeLayout: null },
    isProcessingEntities: false }, 10, 2)).rejects.toThrow('not ready')
  await expect(waitForPdfSceneReady({ cadScene: { activeLayout: {} },
    isProcessingEntities: true }, 10, 2)).rejects.toThrow('not ready')
})

test('requires a stable idle layout', async () => {
  let reads = 0
  const stable = {}
  const view = { cadScene: { get activeLayout() { return ++reads < 3 ? {} : stable } },
    isProcessingEntities: false }
  await waitForPdfSceneReady(view, 1000, 2)
  expect(reads).toBeGreaterThanOrEqual(4)
})
