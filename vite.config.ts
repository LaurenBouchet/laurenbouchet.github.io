import { sveltekit } from "@sveltejs/kit/vite"
import adapter from "@sveltejs/adapter-static"
import { defineConfig } from "vite"

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [
    sveltekit({
      paths: { relative: false },
      adapter: adapter(),
    }),
  ],
})
