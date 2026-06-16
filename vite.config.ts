import { defineConfig } from "vite"
import vue from "@vitejs/plugin-vue" // Import the correct Vite plugin

// @ts-expect-error process is a nodejs global
const host = process.env.TAURI_DEV_HOST

// https://vite.dev/config/
export default defineConfig(async () => ({
  // 1. Tell Vite to use the Vue compiler plugin!
  plugins: [vue()],

  // Vite options tailored for Tauri development and only applied in `tauri dev` or `tauri build`
  //
  // 2. prevent Vite from obscuring rust errors
  clearScreen: false,

  // 3. tauri expects a fixed port, fail if that port is not available
  server: {
    port: 1423,
    strictPort: true,
    host: host || false,
    hmr: host
      ? {
          protocol: "ws",
          host,
          port: 1421,
        }
      : undefined,
    watch: {
      // 4. tell Vite to ignore watching `src-tauri`
      ignored: ["**/src-tauri/**"],
    },
  },
}))
