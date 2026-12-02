// The port repairs a damaged save field by field where the originals start fresh (decision q22, 02-12-2026), and keeps
// the fields it does not know, as the originals do (q23). This is that change made to each original's load, by page:
// [the original's load, the repair in its place], applied with the text changes, so the goldens and the oracle hold
// the repaired behaviour and everything else stays the original's. It mirrors repairSave in src/arcade/save.
const repairStart = `if (!S || typeof S !== 'object' || Array.isArray(S)) S = fresh();
else (function (F, known, reset) {
  function num(v) { return typeof v === 'number' && isFinite(v); }
  function nums(v) {
    if (!v || typeof v !== 'object' || Array.isArray(v)) return null;
    var o = {}; Object.keys(v).forEach(function (k) { if (num(v[k])) o[k] = v[k]; }); return o;
  }
  var kinds = { x: 'n', done: 'm', q: 'm', met: 'm', miss: 'm', flag: 'm', ask: 'm', bonus: 'n', hi: 'n', reg: 'm',
    name: 's', snd: 'b', cur: 'n' };
  var ok = typeof S.screen === 'string' && known.indexOf(S.screen) >= 0 && reset.indexOf(S.screen) < 0;
  S.screen = ok ? S.screen : 'room';
  Object.keys(kinds).forEach(function (k) {
    var v = S[k], t = kinds[k];
    var typed = t === 'n' ? num(v) : t === 's' ? typeof v === 'string' : typeof v === 'boolean';
    var kept = t === 'm' ? nums(v) : typed ? v : null;
    S[k] = kept != null ? kept : F[k];
  });
  Object.keys(F.reg).forEach(function (k) { if (!(k in S.reg)) S.reg[k] = F.reg[k]; });
})(fresh(), `

const engineScreens = `'title', 'room', 'intro', 'talk', 'ask', 'game', 'cert', 'admin'`

export const saveRepair: Record<string, [string, string]> = {
  'basement-bootcamp.html': [
    `if (!S || !S.screen || !S.done || !S.q || !S.met) S = fresh();
if (S.screen === 'game' || S.screen === 'talk' || S.screen === 'intro' || S.screen === 'ask' || S.screen === 'admin') S.screen = 'room';
S.miss = S.miss || {}; S.flag = S.flag || {}; S.ask = S.ask || {}; S.bonus = S.bonus || 0; S.reg = S.reg || fresh().reg;`,
    `${repairStart}[${engineScreens}], ['game', 'talk', 'intro', 'ask', 'admin']);`,
  ],
  'ground-control.html': [
    `if (!S || !S.screen || !S.done || !S.q || !S.met) S = fresh();
if (S.screen === 'game' || S.screen === 'talk' || S.screen === 'intro' || S.screen === 'ask' || S.screen === 'admin' || S.screen === 'stairs' || S.screen === 'lift') S.screen = 'room';
S.miss = S.miss || {}; S.flag = S.flag || {}; S.ask = S.ask || {}; S.bonus = S.bonus || 0; S.reg = S.reg || fresh().reg; ['sky', 'zero', 'vis'].forEach(function (k) { S.reg[k] = S.reg[k] || 0; });`,
    `${repairStart}[${engineScreens}, 'lift', 'stairs'], ['game', 'talk', 'intro', 'ask', 'admin', 'stairs', 'lift']);`,
  ],
}
