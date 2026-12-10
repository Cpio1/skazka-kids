import type { NextConfig } from "next";

/**
 * Статический сайт для GitHub Pages (папка `out/`, без Node.js-сервера).
 *
 * Сайт публикуется на собственном домене https://skazkasad.edu.kz/ — в корне, без подпути,
 * поэтому basePath пустой. Если сайт снова понадобится открыть по адресу вида
 * https://<user>.github.io/<repo>/, задайте при сборке BASE_PATH="/<repo>" и SITE_URL.
 */
const isProd = process.env.NODE_ENV === "production";

const basePath = (process.env.BASE_PATH ?? "").replace(/\/+$/, "");
const siteUrl = (
  process.env.SITE_URL ?? (isProd ? "https://skazkasad.edu.kz" : "http://localhost:3000")
).replace(/\/+$/, "");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  poweredByHeader: false,
  // Значения встраиваются в код при сборке (см. src/lib/paths.ts и src/app/layout.tsx)
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_SITE_URL: siteUrl,
  },
  images: {
    // На GitHub Pages нет сервера для оптимизации — отдаём файлы из public/ как есть
    unoptimized: true,
  },
};

export default nextConfig;
