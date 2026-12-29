import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // On a laptop, /api is forwarded to the Go backend (see README). The live site does the same in vercel.json.
  server: { proxy: { "/api": process.env.API_TARGET || "http://localhost:8080" } },
});
