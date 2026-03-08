import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { forumApiPlugin } from './vite-forum-api.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), forumApiPlugin()],
  server: {
    allowedHosts: true,
    // Forum API is served by forumApiPlugin(); no separate Express server needed.
  },
})
