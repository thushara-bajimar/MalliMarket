import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'
import assistantHandler from './api/assistant.js'

const localAssistantApi = {
  name: 'local-assistant-api',
  configureServer(server) {
    server.middlewares.use('/api/assistant', async (request, response) => {
      let rawBody = ''
      for await (const chunk of request) rawBody += chunk

      try {
        request.body = rawBody ? JSON.parse(rawBody) : {}
      } catch {
        response.statusCode = 400
        response.setHeader('Content-Type', 'application/json')
        response.end(JSON.stringify({ error: 'Request body must be valid JSON.' }))
        return
      }

      const result = {
        status(statusCode) {
          response.statusCode = statusCode
          return result
        },
        json(body) {
          response.setHeader('Content-Type', 'application/json')
          response.end(JSON.stringify(body))
        },
      }

      await assistantHandler(request, result)
    })
  },
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  process.env.GEMINI_API_KEY ??= env.GEMINI_API_KEY

  return {
    plugins: [react(), tailwindcss(), localAssistantApi],
  }
})
