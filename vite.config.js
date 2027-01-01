import { existsSync, readFileSync, realpathSync } from 'node:fs'
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const projectRoot = dirname(fileURLToPath(import.meta.url))
const publicRoot = resolve(projectRoot, 'public')
const publicRootReal = realpathSync(publicRoot)
const approvedPublicFiles = [
  'favicon.svg',
  'logo_emblem.png',
  'assets/images/sesame-seeds.jpg',
  'assets/images/cashew.png',
  'assets/images/shea_nut.png',
  'assets/images/shea-butter.jpg',
  'assets/images/soya_beans.png',
  'assets/images/maize_yellow.jpg',
  'assets/images/groundnuts-assorted.jpg',
  'assets/images/sorghum_red.png',
  'assets/images/beans-four-varieties.jpg',
  'assets/images/yam_flour.png',
  'assets/images/paddy-rice.jpg',
]

function isWithinRoot(root, candidate) {
  const pathFromRoot = relative(root, candidate)
  return pathFromRoot === '' || (
    pathFromRoot !== '..'
    && !pathFromRoot.startsWith(`..${sep}`)
    && !isAbsolute(pathFromRoot)
  )
}

function decodeRequestPath(pathname) {
  let decodedPath = pathname

  for (let attempt = 0; attempt < 8; attempt += 1) {
    const nextPath = decodeURIComponent(decodedPath)
    if (nextPath === decodedPath) return decodedPath
    decodedPath = nextPath
  }

  if (/%[\da-f]{2}/i.test(decodedPath)) throw new Error('Encoded path nesting limit exceeded')
  return decodedPath
}

function isApprovedPublicPath(pathname) {
  const path = pathname.replace(/^\/+/, '')
  return approvedPublicFiles.includes(path)
}

function shouldBlockPublicPath(pathname) {
  const decodedPath = decodeRequestPath(pathname)
  if (decodedPath.includes('\\') || decodedPath.includes('\0')) return true

  const segments = decodedPath.split('/')
  if (segments.some((segment) => segment === '.' || segment === '..')) return true

  const absolutePath = resolve(publicRoot, decodedPath.replace(/^\/+/, ''))
  if (!isWithinRoot(publicRoot, absolutePath) || absolutePath === publicRoot) return false
  if (!existsSync(absolutePath)) return false

  let actualPath
  try {
    actualPath = realpathSync(absolutePath)
  } catch {
    return true
  }

  if (!isWithinRoot(publicRootReal, actualPath)) return true

  const requestedRelativePath = relative(publicRoot, absolutePath).split(sep).join('/')
  const actualRelativePath = relative(publicRootReal, actualPath).split(sep).join('/')
  return !isApprovedPublicPath(requestedRelativePath) || !isApprovedPublicPath(actualRelativePath)
}

function approvedPublicAssets() {
  return {
    name: 'sa-agro-approved-public-assets',

    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        let pathname

        try {
          pathname = new URL(request.url || '/', 'http://localhost').pathname
          pathname = decodeRequestPath(pathname)
        } catch {
          response.statusCode = 400
          response.setHeader('Content-Type', 'text/plain; charset=utf-8')
          response.end('Invalid request path')
          return
        }

        if (pathname === '/proforma_invoice.html') {
          request.url = '/index.html'
          return next()
        }

        let blocked
        try {
          blocked = shouldBlockPublicPath(pathname)
        } catch {
          blocked = true
        }

        if (!blocked) return next()

        response.statusCode = 404
        response.setHeader('Content-Type', 'text/plain; charset=utf-8')
        response.end('Not found')
      })
    },

    generateBundle() {
      for (const approvedPath of approvedPublicFiles) {
        const filePath = resolve(publicRoot, approvedPath)
        this.addWatchFile(filePath)
        this.emitFile({
          type: 'asset',
          fileName: relative(publicRoot, filePath).split(sep).join('/'),
          source: readFileSync(filePath),
        })
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), approvedPublicAssets()],
  build: {
    // The public folder contains private business material. Copy only the explicit
    // image and favicon roots emitted by approvedPublicAssets().
    copyPublicDir: false,
  },
})
