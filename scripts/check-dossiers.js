// Vérifie data/dossiers.js : chaque référence « date:rang » existe et n'est classée qu'une fois.
global.window = {};
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
require(path.join(root, 'data/dossiers.js'));
const seen = new Set(), errs = [];
for (const d of window.SCOOP_DOSSIERS) {
  if (!d.id || !d.titre || !Array.isArray(d.infos) || d.infos.length < 2) errs.push(`dossier incomplet : ${d.id}`);
  for (const ref of d.infos || []) {
    const [date, i] = ref.split(':'), f = path.join(root, 'data/days', `${date}.js`);
    if (fs.existsSync(f)) require(f);
    if (!window.SCOOP_DAYS?.[date]?.stories[+i]) errs.push(`${d.id} : info introuvable ${ref}`);
    if (seen.has(ref)) errs.push(`info classée deux fois : ${ref}`);
    seen.add(ref);
  }
}
console.log(errs.length ? 'ÉCHEC\n' + errs.join('\n') : `OK : ${window.SCOOP_DOSSIERS.length} dossiers, ${seen.size} infos`);
process.exit(errs.length ? 1 : 0);
