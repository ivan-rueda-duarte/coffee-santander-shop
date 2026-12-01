import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { errorSalidaNegocios } from "../src/domain/negocios/publicacion";
import { versionPoliticaEnConfig } from "../src/infrastructure/compuerta-negocios";

// Paso posterior al build en .github/workflows/deploy.yml (LEG-221): falla si el sitio exportado trae /negocios/ mientras
// `version_politica_datos` de data/config.csv sea anterior a 1.1. Uso: npx tsx tools/comprobar-salida-negocios.ts [carpeta-out] [config.csv]

const salida = process.argv[2] ?? "out";
const config = process.argv[3] ?? join("data", "config.csv");
const version = versionPoliticaEnConfig(readFileSync(config, "utf8")) ?? "";
const error = errorSalidaNegocios(existsSync(join(salida, "negocios")), version);
if (error) {
  console.error(`\nError: ${error}`);
  process.exit(1);
}
console.log(`Para negocios: ${existsSync(join(salida, "negocios")) ? `se despliega (version_politica_datos ${version})` : "no está en el sitio exportado"}.`);
