import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from "@tailwindcss/vite"
import typescript from '@rollup/plugin-typescript'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), typescript()],
  define: {
    process: { env: {} },
    global: 'globalThis',
  },
  build: {
    lib: {
      entry: 'src/web-component.ts',
      name: 'DemoWebComponent',
      fileName: 'demo-web-component',
      formats: ['es', 'umd']
    },
    rollupOptions: {
      external: [],
      output: {
        globals: {},
      },
    },
  }
})
