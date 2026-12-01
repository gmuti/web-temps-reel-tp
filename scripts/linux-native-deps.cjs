// Liste les binaires natifs Linux (musl) attendus par les dépendances pour
// l'architecture du conteneur (x64 ou arm64), avec leur version exacte, à partir
// de package-lock.json.
//
// Le lockfile est généré sous Windows et, à cause d'un bug npm sur les
// dépendances optionnelles (https://github.com/npm/cli/issues/4828), il ne
// contient que les binaires win32 : `npm install` dans une image Alpine ne
// récupère alors pas ceux de rolldown, tailwind (oxide), lightningcss...
// Les Dockerfiles les installent explicitement avec la sortie de ce script.
//
// L'architecture vient de `process.arch` : x64 sur un PC Intel/AMD, arm64 sur
// un Mac Apple Silicon. Imposer x64 fait échouer l'installation sur arm64
// (EBADPLATFORM).
const lock = require('../package-lock.json');

const suffix = `linux-${process.arch}-musl`;

const wanted = new Map();
for (const meta of Object.values(lock.packages)) {
  for (const [name, version] of Object.entries(meta.optionalDependencies ?? {})) {
    if (name.endsWith(suffix)) wanted.set(name, version);
  }
}

console.log([...wanted].map(([name, version]) => `${name}@${version}`).join(' '));
