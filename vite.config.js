import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import process from 'node:process'

export default defineConfig(({ mode }) => ({
  plugins: [react(), {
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
