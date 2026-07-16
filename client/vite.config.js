import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite = React app fast-a build/run panna use panra modern tool
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
  },
});
