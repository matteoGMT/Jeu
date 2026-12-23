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
      works: s.parts.reduce((a, p) => a + (p.works || []).length, 0), parts: s.parts.map(p => ({ key: p.key, label: p.label, emoji: p.emoji, n: p.concepts.length + p.qcm.length + p.vf.length + (p.works || []).length })),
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
    const allWorks = parts.flatMap(p => (p.works || []).map(w => ({ ...w, part: p })));
    // œuvres : que faut-il trouver ? tout | title | artist | mvt
    const find = allWorks.length && ['title', 'artist', 'mvt'].includes(opts.find) ? opts.find : 'all';
    const askable = w => find === 'all' || (find === 'title' ? !!w.img : find === 'mvt' ? !!w.mvt : true);

    // « graines » de questions, par partie
    const perPart = parts.map(p => shuffle([
      ...allConcepts.filter(c => c.part === p).map(c => ({ type: 'concept', part: p, c })),
      ...(p.works || []).filter(askable).map(w => ({ type: 'work', part: p, w: allWorks.find(x => x.title === w.title && x.artist === w.artist && x.img === w.img) })),
      ...(types !== 'vf' ? p.qcm.map(x => ({ type: 'qcm', part: p, x })) : []),
      ...(types !== 'qcm' ? p.vf.map(x => ({ type: 'vf', part: p, x })) : []),
    ], rnd));
    // les questions pas encore vues passent d'abord (opts.seen = identifiants déjà vus)
    const seenSet = new Set(opts.seen || []);
    const sid = sd => sd.type === 'concept' ? 'c:' + sd.c.term : sd.type === 'work' ? 'w:' + sd.w.title + '|' + sd.w.artist : sd.type === 'qcm' ? 'q:' + sd.x.q : 'v:' + sd.x.s;
    for (const l of perPart) { const fresh = l.filter(sd => !seenSet.has(sid(sd))), old = l.filter(sd => seenSet.has(sid(sd))); l.splice(0, l.length, ...fresh, ...old); }
    const freshCount = perPart.reduce((n, l) => n + l.filter(sd => !seenSet.has(sid(sd))).length, 0);
    // on alterne les parties pour qu'elles soient toutes représentées
    const order = [];
    for (let i = 0; perPart.some(l => i < l.length); i++) for (const l of perPart) if (i < l.length) order.push(l[i]);
    if (!order.length) throw new Error(types === 'vf' ? 'Pas de vrai/faux dans ces parties : choisis « Mélange » ou « QCM ».' : 'Aucune question pour ce choix');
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

    // --- œuvres d'art : on montre l'image, on demande le titre, l'artiste ou les deux
    const members = {};
    for (const w of allWorks) if (w.members) members[w.artist] = w.members;
    const people = a => [a, ...(members[a] || [])].join(',').toLowerCase().replace(/\(.*?\)/g, '').split(/,| et /).map(x => x.trim()).filter(Boolean);
    const sharesArtist = (a, b) => { const B = people(b); return people(a).some(x => B.includes(x)); };
    const norm = t => t.toLowerCase().replace(/[^a-z0-9à-ÿ]/g, '');
    const realPairs = new Set(allWorks.map(w => norm(w.title) + '|' + norm(w.artist)));
    const uniq = list => list.filter((x, i) => list.indexOf(x) === i);
    function otherTitles(w, n) {
      const pool = allWorks.filter(o => o.img);
      const same = shuffle(pool.filter(o => o.artist === w.artist), rnd), part = shuffle(pool.filter(o => o.part === w.part), rnd), rest = shuffle(pool, rnd);
      const k = rnd() < 0.5 ? 1 : 0; // parfois un titre du même artiste, pour piéger
      return uniq([...same.slice(0, k), ...part, ...rest].map(o => o.title).filter(t => norm(t) !== norm(w.title))).slice(0, n);
    }
    function otherArtists(w, n) {
      const part = shuffle(allWorks.filter(o => o.part === w.part), rnd), rest = shuffle(allWorks, rnd);
      return uniq([...part, ...rest].map(o => o.artist).filter(a => !sharesArtist(a, w.artist))).slice(0, n);
    }
    const de = a => /^les /i.test(a) ? `des ${a.slice(4)}` : /^[aeiouyéèêâîôûœh]/i.test(a) ? `d'${a}` : `de ${a}`;
    const label = (t, a) => `« ${t} » ${de(a)}`;
    function wrongPairs(w, n) {
      const ok = ([t, a]) => !realPairs.has(norm(t) + '|' + norm(a)) && !(norm(t) === norm(w.title) && sharesArtist(a, w.artist));
      const ts = otherTitles(w, 12).filter(t => !allWorks.some(o => norm(o.title) === norm(t) && sharesArtist(o.artist, w.artist)));
      const as = otherArtists(w, 12);
      const out = [];
      const add = pr => { if (pr[0] && pr[1] && ok(pr) && !out.some(x => x[0] === pr[0] && x[1] === pr[1])) out.push(pr); };
      // un piège avec le bon artiste, un piège avec le bon titre, puis des paires toutes fausses
      add([ts[0], w.artist]); add([w.title, as[0]]);
      for (let i = 1; out.length < n + 2 && i < 12; i++) add([ts[i], as[i]]);
      for (let i = 0; out.length < n && i < 12; i++) for (let j = 0; out.length < n && j < 12; j++) add([ts[i], as[j]]);
      return shuffle(out, rnd).slice(0, n);
    }
    const near = subj.mvtNear || {};
    const allMvts = uniq(allWorks.map(w => w.mvt).filter(Boolean));
    const subjMvts = uniq(subj.parts.flatMap(p => (p.works || []).map(w => w.mvt)).filter(Boolean));
    function otherMvts(w, n) {
      const bad = new Set([w.mvt, ...(near[w.mvt] || [])]);
      return shuffle(uniq([...allMvts, ...subjMvts]).filter(m => !bad.has(m)), rnd).slice(0, n);
    }
    function workQuestion(sd, base) {
      const w = sd.w;
      const who = w.credit || w.artist;
      const explain = `« ${w.title} », ${who}${w.date ? `, ${w.date}` : ''}.${w.mvt ? ` Mouvement : ${w.mvtFull || w.mvt}.` : ''}`;
      const fiche = { title: w.title, artist: who, date: w.date || '', tech: w.tech || '', about: w.about || '', mvt: w.mvtFull || w.mvt || '', mvtName: w.mvt || '', mvtDef: (w.mvt && (subj.mvtDefs || {})[w.mvt]) || '' };
      const b0 = { ...base, partLabel: subj.label, partEmoji: subj.emoji, fiche };
      const q0 = w.img ? { ...b0, img: w.img, alt: 'Œuvre à reconnaître' } : b0;
      const named = w.img ? 'cette œuvre' : `« ${w.title} »`;
      const canMvt = !!w.mvt && otherMvts(w, 3).length === 3;
      let forms = w.img ? ['title', 'artist', 'both', 'title', 'artist'] : ['artist', 'artist'];
      if (canMvt) forms.push('mvt', 'mvt');
      let vfForms = ['vf'];
      if (canMvt) vfForms.push('vfmvt');
      if (find === 'title') { forms = ['title']; vfForms = ['vf']; }
      else if (find === 'artist') { forms = ['artist']; vfForms = ['vf']; }
      else if (find === 'mvt') { forms = ['mvt']; vfForms = ['vfmvt']; }
      const form = types === 'qcm' ? pick(forms, rnd) : types === 'vf' ? pick(vfForms, rnd) : pick([...forms, ...vfForms, ...vfForms], rnd);
      if (form === 'vfmvt') {
        const truth = rnd() < 0.5;
        const m = truth ? w.mvt : otherMvts(w, 1)[0];
        return { ...q0, kind: 'vf', prompt: 'Vrai ou faux ?', quote: w.img ? `Cette œuvre se rattache au mouvement : ${m}.` : `« ${w.title} » (${w.artist}) se rattache au mouvement : ${m}.`, options: ['Vrai', 'Faux'], answer: truth ? 0 : 1, explain };
      }
      if (form === 'vf') {
        const truth = rnd() < 0.5;
        let t = w.title, a = w.artist;
        if (!truth) {
          if (w.img) { const wp = wrongPairs(w, 1)[0]; if (wp) [t, a] = wp; else a = otherArtists(w, 1)[0]; }
          else a = otherArtists(w, 1)[0];
        }
        return { ...q0, kind: 'vf', prompt: 'Vrai ou faux ?', quote: w.img ? `Cette œuvre est ${label(t, a)}.` : `${label(t, a)}.`.replace(/^« (.*) » (de|d'|des )/, '« $1 » est une œuvre $2'), options: ['Vrai', 'Faux'], answer: truth ? 0 : 1, explain };
      }
      if (form === 'mvt') {
        const o = shuffle([w.mvt, ...otherMvts(w, 3)], rnd);
        return { ...q0, kind: 'qcm', prompt: w.img ? 'À quel mouvement se rattache cette œuvre ?' : `À quel mouvement se rattache « ${w.title} » (${w.artist}) ?`, options: o, answer: o.indexOf(w.mvt), explain };
      }
      if (form === 'title') {
        const o = shuffle([w.title, ...otherTitles(w, 3)], rnd);
        return { ...q0, kind: 'qcm', prompt: 'Quel est le titre de cette œuvre ?', options: o, answer: o.indexOf(w.title), explain };
      }
      if (form === 'artist') {
        const o = shuffle([w.artist, ...otherArtists(w, 3)], rnd);
        return { ...q0, kind: 'qcm', prompt: w.img ? 'Qui a réalisé cette œuvre ?' : `Qui a réalisé ${named} ?`, options: o, answer: o.indexOf(w.artist), explain };
      }
      const good = label(w.title, w.artist);
      const o = shuffle([good, ...wrongPairs(w, 3).map(([t, a]) => label(t, a))], rnd);
      return { ...q0, kind: 'qcm', prompt: 'Quelle est cette œuvre ? (titre et artiste)', options: o, answer: o.indexOf(good), explain, long: true };
    }

    const notionsByTerm = {};
    for (const p of subj.parts) for (const c of [...(p.notions || []), ...p.concepts]) notionsByTerm[c.term] = c;
    const quiz = seeds.map((sd, i) => {
      const base = { n: i + 1, id: sid(sd), part: sd.part.key, partLabel: sd.part.label, partEmoji: sd.part.emoji };
      if (sd.type === 'work') return workQuestion(sd, base);
      // wrongs : pour chaque proposition fausse affichée, pourquoi elle est fausse (champ wx, parallèle à wrong)
      const note = (x, wrongs) => {
        const nt = x.n && notionsByTerm[x.n];
        if (!x.ex && !nt && !(wrongs && wrongs.length)) return {};
        return { fiche: { kind: 'note', text: x.explain, ex: x.ex || '', notion: nt ? { term: nt.term, def: nt.def, ex: nt.ex || '', tip: nt.tip || '' } : null, wrongs: wrongs || [] } };
      };
      if (sd.type === 'qcm') {
        const opts4 = shuffle([sd.x.a, ...shuffle(sd.x.wrong, rnd).slice(0, 3)], rnd);
        const wx = sd.x.wx || [];
        const wrongs = wx.length ? opts4.filter(o => o !== sd.x.a).map(o => ({ text: o, why: wx[sd.x.wrong.indexOf(o)] || '' })).filter(w => w.why) : [];
        return { ...base, kind: 'qcm', prompt: sd.x.q, options: opts4, answer: opts4.indexOf(sd.x.a), explain: sd.x.explain, ...note(sd.x, wrongs) };
      }
      if (sd.type === 'vf') {
        return { ...base, kind: 'vf', prompt: 'Vrai ou faux ?', quote: sd.x.s, options: ['Vrai', 'Faux'], answer: sd.x.v ? 0 : 1, explain: sd.x.explain, ...note(sd.x) };
      }
      const c = sd.c;
      const explain = `« ${c.term} » : ${c.def}`;
      // fiche montrée après la réponse : la notion, un exemple, et ce que voulaient dire les autres propositions
      const notion = others => ({ fiche: { kind: 'notion', term: c.term, def: c.def, ex: c.ex || '', tip: c.tip || '', group: (c.part.groups || {})[c.g] || '', others: (others || []).map(o => ({ term: o.term, def: o.def })) } });
      const form = types === 'qcm' ? pick(['d2t', 't2d'], rnd) : types === 'vf' ? 'vf' : pick(['d2t', 'd2t', 't2d', 't2d', 'vf', 'vf', 'd2t'], rnd);
      if (form === 'vf') {
        const truth = rnd() < 0.5;
        const other = truth ? null : distractors(c, 1)[0];
        return { ...base, kind: 'vf', prompt: 'Cette définition est-elle correcte ?', quote: `« ${c.term} » : ${truth ? c.def : other.def}`,
          options: ['Vrai', 'Faux'], answer: truth ? 0 : 1,
          explain: truth ? explain : `${explain} (La définition proposée correspondait à « ${other.term} ».)`, ...notion(other ? [other] : []) };
      }
      const ds = distractors(c, 3);
      if (form === 't2d') {
        const o = shuffle([c.def, ...ds.map(d => d.def)], rnd);
        return { ...base, kind: 'qcm', prompt: `Que désigne « ${c.term} » ?`, options: o, answer: o.indexOf(c.def), explain, long: true, ...notion(ds) };
      }
      const o = shuffle([c.term, ...ds.map(d => d.term)], rnd);
      return { ...base, kind: 'qcm', prompt: 'Quelle notion correspond à cette définition ?', quote: c.def, options: o, answer: o.indexOf(c.term), explain, ...notion(ds) };
    });
    quiz.fresh = freshCount; // nombre de questions encore jamais vues avant ce quiz
    return quiz;
  }
  // mémorise les questions vues ; quand il n'en reste presque plus de nouvelles, on repart pour un tour
  function markSeen(seen, quiz) {
    const ids = quiz.map(q => q.id);
    if ((quiz.fresh || 0) <= quiz.length) return [...new Set(ids)]; // tout a été vu : nouveau tour, ce quiz passe en dernier
    return [...new Set([...seen, ...ids])].slice(-5000);
  }

  return { buildQuiz, catalog, shuffle, markSeen };
});
