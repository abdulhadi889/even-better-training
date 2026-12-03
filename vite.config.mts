import path from "node:path";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [react(), tailwindcss()],
    envPrefix: ["VITE_", "NEXT_PUBLIC_"],
    define: {
      "process.env.NEXT_PUBLIC_SUPABASE_URL": JSON.stringify(
        env.NEXT_PUBLIC_SUPABASE_URL || env.VITE_SUPABASE_URL || "",
      ),
      "process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY": JSON.stringify(
        env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",
      ),
      "process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY": JSON.stringify(
        env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || env.VITE_SUPABASE_PUBLISHABLE_KEY || "",
      ),
      "process.env.NEXT_PUBLIC_APP_URL": JSON.stringify(
        env.NEXT_PUBLIC_APP_URL || "http://localhost:5173",
      ),
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
        "next/link": path.resolve(__dirname, "src/spa/shims/next-link.tsx"),
        "next/image": path.resolve(__dirname, "src/spa/shims/next-image.tsx"),
        "next/navigation": path.resolve(__dirname, "src/spa/shims/next-navigation.ts"),
        "next/headers": path.resolve(__dirname, "src/spa/shims/next-headers.ts"),
        "next/font/google": path.resolve(__dirname, "src/spa/shims/next-font-google.ts"),
        "next/server": path.resolve(__dirname, "src/spa/shims/next-server.ts"),
        "next/cache": path.resolve(__dirname, "src/spa/shims/next-cache.ts"),
      },
    },
    publicDir: "public",
    appType: "spa",
    server: {
      port: 5173,
      strictPort: true,
    },
    preview: {
      port: 5173,
      strictPort: true,
    },
    build: {
      outDir: "dist",
      emptyOutDir: true,
    },
  };
});
