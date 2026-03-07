import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  // REPLACE 'your-repo-name' with your actual GitHub repository name
  base: 'https://github.com/ravennn-rbls/se2-lab6-mood-app', 
  plugins: [
    vue(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})