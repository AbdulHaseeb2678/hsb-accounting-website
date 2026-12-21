import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import process from 'node:process'
import { build } from 'esbuild'

export default defineConfig(({ mode }) => ({
  optimizeDeps: { include: ['xlsx'] },
  plugins: [react(), {
    // Bundle a separate, disposable IndexedDB implementation for standalone HTML demos.
    name: 'demo-storage',
    resolveId(id) { if (id==='virtual:demo-storage') return '\0'+id },
    async load(id) {
      if (id!=='\0virtual:demo-storage') return
      const bundle = await build({entryPoints:['fake-indexeddb/auto'],bundle:true,
        format:'iife',platform:'browser',write:false,minify:true})
      return 'export default '+JSON.stringify(bundle.outputFiles[0].text)
    }
  }, {
    name: 'workspace-api',
    configureServer(server) {
      const env = loadEnv(mode,process.cwd(),['BLOB_','HSB_OWNER_'])
      if (env.HSB_OWNER_UID) process.env.HSB_OWNER_UID = env.HSB_OWNER_UID
      if (env.BLOB_READ_WRITE_TOKEN) process.env.BLOB_READ_WRITE_TOKEN = env.BLOB_READ_WRITE_TOKEN
      server.middlewares.use('/api/workspace',async (req,res) => {
        try {
          const { default: handler } = await import('./api/workspace.js')
          let body = ''
          req.setEncoding('utf8')
          for await (const chunk of req) {
            body += chunk
            if (body.length > 100000) return res.writeHead(413).end()
          }
          req.body = body ? JSON.parse(body) : {}
          await handler(req,res)
        } catch { res.writeHead(400).end() }
      })
    }
  }]
}))
