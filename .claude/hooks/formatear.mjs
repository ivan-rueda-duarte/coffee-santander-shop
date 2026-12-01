// PostToolUse (Edit | Write | MultiEdit)
// Formatea con Prettier cada archivo que Claude toca y, en TS/JS, corre
// ESLint --fix. Si quedan errores de lint, se los devuelve a Claude (exit 2)
// para que los corrija en el siguiente paso.
// Antes del Paso 1 (sin node_modules) no hace nada.
import { readFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";

const entrada = JSON.parse(readFileSync(0, "utf8"));
const archivo = entrada.tool_input?.file_path ?? "";
if (!archivo || !existsSync(archivo)) process.exit(0);

const raiz = process.env.CLAUDE_PROJECT_DIR || entrada.cwd || process.cwd();
const rel = path
  .relative(raiz, path.resolve(raiz, archivo))
  .split(path.sep)
  .join("/");
if (/^(node_modules|out|\.next|legacy)\//.test(rel)) process.exit(0);

const ext = path.extname(archivo).toLowerCase();
const bin = (nombre) => {
  const p = path.join(
    raiz,
    "node_modules",
    ".bin",
    nombre + (process.platform === "win32" ? ".cmd" : ""),
  );
  return existsSync(p) ? p : null;
};
const correr = (exe, args, input) =>
  spawnSync(exe, args, {
    cwd: raiz,
    encoding: "utf8",
    input,
    shell: process.platform === "win32",
  });

// ¿La versión de HEAD ya tenía el formato de Prettier? Si no, no se formatea:
// reformatear un archivo entero mezcla el cambio real con ruido en el diff.
// Los archivos nuevos (sin versión en HEAD) sí se formatean.
function estabaFormateado(prettier) {
  const enHead = correr("git", ["show", `HEAD:${rel}`]);
  if (enHead.status !== 0) return true;
  const formateado = correr(prettier, ["--stdin-filepath", rel], enHead.stdout);
  return formateado.status === 0 && formateado.stdout === enHead.stdout;
}

// Prettier (respeta .prettierignore: docs/legal/ no se toca)
const formateables = [
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".css",
  ".json",
  ".md",
  ".mdx",
  ".yml",
  ".yaml",
];
const prettier = bin("prettier");
if (prettier && formateables.includes(ext) && estabaFormateado(prettier)) {
  correr(prettier, ["--write", "--log-level", "warn", archivo]);
}

// ESLint (solo código)
const eslint = bin("eslint");
if (eslint && [".ts", ".tsx", ".js", ".jsx", ".mjs"].includes(ext)) {
  const r = correr(eslint, ["--fix", "--no-warn-ignored", archivo]);
  if (r.status === 1) {
    console.error(
      `ESLint encontró errores en ${rel} que no se pudieron corregir solos:\n${r.stdout || r.stderr}`,
    );
    process.exit(2);
  }
}

process.exit(0);
