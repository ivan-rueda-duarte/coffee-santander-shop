// PreToolUse (Read | Edit | Write | MultiEdit)
// Protege secretos, archivos generados y la v1 de referencia.
// exit 2  -> bloquea y le explica el motivo a Claude (stderr)
// JSON "ask" -> obliga a pedirte confirmación aunque estés en auto-aceptar
import { readFileSync } from "node:fs";
import path from "node:path";

const entrada = JSON.parse(readFileSync(0, "utf8"));
const herramienta = entrada.tool_name;
const archivo = entrada.tool_input?.file_path ?? entrada.tool_input?.path ?? "";
if (!archivo) process.exit(0);

const raiz = process.env.CLAUDE_PROJECT_DIR || entrada.cwd || process.cwd();
const rel = path
  .relative(raiz, path.resolve(raiz, archivo))
  .split(path.sep)
  .join("/");
const nombre = path.basename(rel);
const escribe = herramienta !== "Read";

function bloquear(motivo) {
  console.error(`Bloqueado por hook: ${motivo}`);
  process.exit(2);
}
function preguntar(motivo) {
  console.log(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "ask",
        permissionDecisionReason: motivo,
      },
    }),
  );
  process.exit(0);
}

// 1. Secretos: ni leer ni escribir .env* (salvo .env.example)
if (/^\.env(\..+)?$/.test(nombre) && nombre !== ".env.example") {
  bloquear(
    `${rel} contiene secretos. Usa .env.example para documentar variables; los valores reales los pone Carlos a mano.`,
  );
}
if (escribe) {
  // 2. Archivos generados: se regeneran, no se editan
  if (nombre === "package-lock.json") {
    bloquear(
      "package-lock.json lo gestiona npm. Usa `npm i` / `npm uninstall`.",
    );
  }
  if (/^(out|\.next|node_modules)\//.test(rel)) {
    bloquear(`${rel} es salida de build o dependencias.`);
  }
  if (rel === "src/data/mapa-santander.json") {
    bloquear(
      "La geometría del mapa se genera con `npm run mapa` (tools/build_mapa.py).",
    );
  }

  // 3. v1 de referencia: se conserva intacta para comparar paridad
  if (rel.startsWith("legacy/")) {
    bloquear(
      "legacy/ es la v1 congelada para comparar paridad. No se modifica.",
    );
  }

  // 4. Marca: se puede tocar, pero solo con tu visto bueno
  if (rel === "docs/marca-v4.1.md" || rel.startsWith("page_style/")) {
    preguntar(
      `${rel} es el sistema de marca De Santander v4.1. ¿Autorizas el cambio?`,
    );
  }
}

process.exit(0);
