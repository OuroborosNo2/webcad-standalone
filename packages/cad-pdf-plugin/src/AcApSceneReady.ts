/** Scene-outline export must wait for deferred glyph jobs, not a fixed delay. */
export async function waitForPdfSceneReady(
  view: { isProcessingEntities: boolean; cadScene: { activeLayout: unknown } },
  timeoutMs = 90000,
  pollMs = 50
): Promise<void> {
  const deadline = Date.now() + timeoutMs
  let idleLayout: unknown
  while (Date.now() < deadline) {
    const layout = view.cadScene.activeLayout
    if (layout && view.isProcessingEntities === false) {
      // Require the same layout to stay idle across an event-loop turn. A
      // transient idle state during document conversion is not export-ready.
      if (idleLayout === layout) return
      idleLayout = layout
    } else {
      idleLayout = undefined
    }
    await new Promise(resolve => setTimeout(resolve, pollMs))
  }
  throw new Error('PDF scene is not ready: entity or glyph geometry is still loading')
}
