import { defineConfig, loadEnv, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import svgLoader from 'vite-svg-loader'
import { viteStaticCopy } from 'vite-plugin-static-copy'
import { fileURLToPath } from 'node:url'
import { resolve, dirname } from 'node:path'
// @ts-ignore shared Node implementation for dev, preview and standalone server
import { createApi, configFromEnv } from '../../tools/api.mjs'
const here = dirname(fileURLToPath(import.meta.url))
export default defineConfig(({ mode }) => {
  const handler = createApi(configFromEnv({ ...loadEnv(mode, resolve(here, '../..'), ''), ...process.env }))
  const api: Plugin = {
    name: 'webcad-api-v1',
    configureServer(server) { server.middlewares.use((req, res, next) => { handler(req, res).then((handled: boolean) => { if (!handled) next() }).catch(next) }) },
    configurePreviewServer(server) { server.middlewares.use((req, res, next) => { handler(req, res).then((handled: boolean) => { if (!handled) next() }).catch(next) }) }
  }
  return { base: './', plugins: [api, vue(), svgLoader(), viteStaticCopy({ targets: [
    { src: '../cad-simple-viewer/dist/*-worker.js', dest: 'assets', rename: { stripBase: true } },
    { src: '../cad-html-plugin/dist/viewer-runtime.iife.js', dest: 'assets', rename: { stripBase: true } },
    { src: '../../examples/embed.html', dest: 'examples', rename: { stripBase: true } },
    { src: '../../examples/sample.dxf', dest: 'examples', rename: { stripBase: true } }
  ] })], build: { outDir: 'dist', modulePreload: false }, server: { host: '127.0.0.1' } }
})
