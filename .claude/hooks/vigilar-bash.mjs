// PreToolUse (Bash)
// Bloquea comandos destructivos y exige tu confirmación para todo lo que
// toque servicios remotos (Sanity, GitHub, npm), como dice CLAUDE.md.
import { readFileSync } from "node:fs";

const entrada = JSON.parse(readFileSync(0, "utf8"));
const cmd = (entrada.tool_input?.command ?? "").replace(/\s+/g, " ");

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

// --- Siempre bloqueados ---
const prohibidos = [
  [
    /\brm\s+-[a-z]*r[a-z]*f?\s+(\/|~|\$HOME|\.\/?\s*$|\*)/i,
    "rm -rf sobre la raíz, el home o todo el proyecto",
  ],
  [/\bgit\s+push\b.*(--force\b|-f\b|--force-with-lease)/, "git push forzado"],
  [/\bgit\s+reset\s+--hard\b/, "git reset --hard (pierde cambios sin commit)"],
  [/\bgit\s+clean\s+-[a-z]*f/, "git clean -f (borra archivos sin seguimiento)"],
  [
    /\bgit\s+(checkout|restore)\s+(--\s+)?\.(\s|$)/,
    "descartar todos los cambios del árbol de trabajo",
  ],
  // Solo nombres de archivo .env, .env.local… (no `process.env` ni `.env.example`).
  [
    /(?:^|[\s'"=/<>(:])\.env(?!\.example\b)(?:\.[\w-]+)*(?=$|[\s'";|&)>])/,
    "acceso a archivos .env desde la terminal (secretos)",
  ],
];
for (const [patron, motivo] of prohibidos) {
  if (patron.test(cmd)) bloquear(motivo);
}

// --- Permitidos solo con tu confirmación (servicios remotos) ---
const remotos = [
  [/\bgit\s+push\b/, "push a GitHub"],
  [
    /\bsanity\s+(login|init|deploy|dataset|graphql\s+deploy|cors|hook|tokens)\b/,
    "cambio en el proyecto de Sanity",
  ],
  [
    /\bgh\s+(pr\s+(create|merge)|repo\s+(create|delete)|release|secret|workflow\s+run|api\s+.*-X\s*(POST|PUT|PATCH|DELETE))/i,
    "operación en GitHub",
  ],
  [/\bnpm\s+publish\b/, "publicar un paquete en npm"],
  [/\b(vercel|netlify)\b/, "despliegue en un hosting"],
];
for (const [patron, motivo] of remotos) {
  if (patron.test(cmd))
    preguntar(`Este comando hace ${motivo}. ¿Lo autorizas?`);
}

process.exit(0);
