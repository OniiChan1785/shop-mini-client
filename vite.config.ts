import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Luôn chạy ở cổng 5173; nếu cổng đang bận thì báo lỗi chứ không tự nhảy sang 5174
  server: {
    port: 5173,
    strictPort: true,
  },
})
