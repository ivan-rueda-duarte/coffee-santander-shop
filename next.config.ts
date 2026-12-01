import type { NextConfig } from "next";
import { decisionNegociosDesdeDisco } from "./src/infrastructure/compuerta-negocios";

// GitHub Pages solo sirve archivos estáticos: exportamos HTML en `out/`.
// El basePath solo se aplica en el despliegue (GITHUB_PAGES=true).
const repo = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "coffee-santander-shop";
const enPages = process.env.GITHUB_PAGES === "true";

// Compuerta de /negocios/ (LEG-204): mientras la Política de datos publicada sea anterior a la 1.1, la ruta NO existe en el
// build: su archivo es `page.negocios.tsx` y solo cuenta como página si «negocios.tsx» está en pageExtensions. Así no queda
// ni HTML, ni payload, ni mención en el árbol de rutas de `out/`. (`notFound()` dejaría un `out/negocios/index.html`, y un
// `generateStaticParams` vacío hace fallar la exportación.) Para previsualizarla: NEGOCIOS_PREVISUALIZAR=si (nunca en el despliegue).
const negocios = decisionNegociosDesdeDisco();
const extensionesDePagina = ["tsx", "ts", "jsx", "js"];

const nextConfig: NextConfig = {
  output: "export",
  pageExtensions: negocios.publicado ? [...extensionesDePagina, "negocios.tsx"] : extensionesDePagina,
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: enPages ? `/${repo}` : "",
  assetPrefix: enPages ? `/${repo}/` : undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: enPages ? `/${repo}` : "",
    // Lo que decidió esta configuración; el build de las páginas lo contrasta con data/config.csv (src/app/_datos/catalogo.ts).
    NEGOCIOS_PUBLICADO: negocios.publicado ? "si" : "no",
  },
};

export default nextConfig;
