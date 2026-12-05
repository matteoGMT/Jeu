// Fini les bêtises — générateur de quiz (utilisé dans le navigateur pour le solo et sur le serveur pour les groupes)
// À chaque partie : questions tirées au hasard, propositions mélangées, mauvaises réponses différentes.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.RevEngine = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  function shuffle(a, rnd) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  const pick = (a, rnd) => a[Math.floor(rnd() * a.length)];

  // catalogue pour les écrans de choix
  function catalog(subjects) {
    return subjects.map(s => ({
      key: s.key, label: s.label, emoji: s.emoji,
      parts: s.parts.map(p => ({ key: p.key, label: p.label, emoji: p.emoji, n: p.concepts.length + p.qcm.length + p.vf.length })),
    }));
  }

  // opts : { subject, parts: [clés], count, types: 'mix' | 'qcm' | 'vf' }
  function buildQuiz(subjects, opts, rnd = Math.random) {
    const subj = subjects.find(s => s.key === opts.subject);
    if (!subj) throw new Error('Matière inconnue');
    const parts = subj.parts.filter(p => (opts.parts || []).includes(p.key));
    if (!parts.length) throw new Error('Choisis au moins une partie');
    const types = ['qcm', 'vf', 'mix'].includes(opts.types) ? opts.types : 'mix';
    const count = Math.max(1, Math.min(200, Number(opts.count) || 10));
    const allConcepts = parts.flatMap(p => p.concepts.map(c => ({ ...c, part: p })));

    // « graines » de questions, par partie
    const perPart = parts.map(p => shuffle([
      ...allConcepts.filter(c => c.part === p).map(c => ({ type: 'concept', part: p, c })),
      ...(types !== 'vf' ? p.qcm.map(x => ({ type: 'qcm', part: p, x })) : []),
      ...(types !== 'qcm' ? p.vf.map(x => ({ type: 'vf', part: p, x })) : []),
    ], rnd));
    // on alterne les parties pour qu'elles soient toutes représentées
    const order = [];
    for (let i = 0; perPart.some(l => i < l.length); i++) for (const l of perPart) if (i < l.length) order.push(l[i]);
    const seeds = [];
    while (seeds.length < count) seeds.push(...(seeds.length ? shuffle(order, rnd) : order).slice(0, count - seeds.length));

    function distractors(c, n) {
      const same = shuffle(allConcepts.filter(o => o.part === c.part && o.g === c.g && o.term !== c.term), rnd);
      const part = shuffle(allConcepts.filter(o => o.part === c.part && o.g !== c.g), rnd);
      const other = shuffle(allConcepts.filter(o => o.part !== c.part), rnd);
      // surtout des notions de la même famille (crédibles), mais pas toujours les mêmes : 1 à 3 voisines, le reste ailleurs dans la partie
      const k = Math.min(same.length, n, 1 + Math.floor(rnd() * 3 * 0.999) + (rnd() < 0.4 ? 1 : 0));
      const out = [...same.slice(0, k), ...part, ...same.slice(k), ...other].filter(o => o.term !== c.term && o.def !== c.def);
      return out.filter((o, i) => out.findIndex(x => x.term === o.term) === i).slice(0, n);
    }

    return seeds.map((sd, i) => {
      const base = { n: i + 1, part: sd.part.key, partLabel: sd.part.label, partEmoji: sd.part.emoji };
      if (sd.type === 'qcm') {
        const opts4 = shuffle([sd.x.a, ...shuffle(sd.x.wrong, rnd).slice(0, 3)], rnd);
        return { ...base, kind: 'qcm', prompt: sd.x.q, options: opts4, answer: opts4.indexOf(sd.x.a), explain: sd.x.explain };
      }
      if (sd.type === 'vf') {
        return { ...base, kind: 'vf', prompt: 'Vrai ou faux ?', quote: sd.x.s, options: ['Vrai', 'Faux'], answer: sd.x.v ? 0 : 1, explain: sd.x.explain };
      }
      const c = sd.c;
      const explain = `« ${c.term} » : ${c.def}`;
      const form = types === 'qcm' ? pick(['d2t', 't2d'], rnd) : types === 'vf' ? 'vf' : pick(['d2t', 'd2t', 't2d', 't2d', 'vf', 'vf', 'd2t'], rnd);
      if (form === 'vf') {
        const truth = rnd() < 0.5;
        const other = truth ? null : distractors(c, 1)[0];
        return { ...base, kind: 'vf', prompt: 'Cette définition est-elle correcte ?', quote: `« ${c.term} » : ${truth ? c.def : other.def}`,
          options: ['Vrai', 'Faux'], answer: truth ? 0 : 1,
          explain: truth ? explain : `${explain} (La définition proposée correspondait à « ${other.term} ».)` };
      }
      const ds = distractors(c, 3);
      if (form === 't2d') {
        const o = shuffle([c.def, ...ds.map(d => d.def)], rnd);
        return { ...base, kind: 'qcm', prompt: `Que désigne « ${c.term} » ?`, options: o, answer: o.indexOf(c.def), explain, long: true };
      }
      const o = shuffle([c.term, ...ds.map(d => d.term)], rnd);
      return { ...base, kind: 'qcm', prompt: 'Quelle notion correspond à cette définition ?', quote: c.def, options: o, answer: o.indexOf(c.term), explain };
    });
  }

  return { buildQuiz, catalog, shuffle };
});
