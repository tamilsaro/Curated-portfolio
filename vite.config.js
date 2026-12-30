import { defineConfig } from "vite";
export default defineConfig({
  build: {
    rolldownOptions: {
      input: { home: "index.html", about: "about/index.html" },
    },
  },
});
