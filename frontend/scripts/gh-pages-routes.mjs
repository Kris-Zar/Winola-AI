import { copyFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const distDir = resolve(__dirname, '..', 'dist')
const indexHtml = resolve(distDir, 'index.html')

const STATIC_ROUTES = [
  'dashboard',
  'create',
  'create/banner',
  'insights',
  'library',
  'settings',
]

if (existsSync(indexHtml)) {
  copyFileSync(indexHtml, resolve(distDir, '404.html'))
  writeFileSync(resolve(distDir, '.nojekyll'), '')

  for (const route of STATIC_ROUTES) {
    const routeDir = resolve(distDir, route)
    mkdirSync(routeDir, { recursive: true })
    copyFileSync(indexHtml, resolve(routeDir, 'index.html'))
  }
}
