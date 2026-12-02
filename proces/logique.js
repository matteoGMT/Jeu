// « Objection, Moufle ! » — logique serveur du procès.
// Toutes les décisions sont prises ici : les navigateurs envoient des actions, le serveur valide
// selon le rôle et l'étape, puis diffuse l'état à tout le monde.

const crypto = require('crypto');
const { CATEGORIES, CARTES, ACCUSATIONS, PEINES } = require('./contenu');

// ---------- Rôles ----------
// Pour ajouter un rôle : l'ajouter ici, dans OPTIONAL_ORDER s'il est facultatif,
// puis lui donner une description dans public/proces.js (ROLE_INFO).
const CORE = ['juge', 'procureur', 'defense', 'accuse'];
const OPTIONAL_ORDER = ['temoin', 'journaliste', 'plaignant', 'huissier'];
const ROLE_LABEL = { temoin: 'témoin', journaliste: 'journaliste', plaignant: 'plaignant·e', huissier: 'huissier' };
const VOTER_ROLES = ['jure', 'temoin', 'journaliste', 'huissier'];
const STAGES = ['accusation', 'preuves', 'debat', 'temoignages', 'vote', 'verdict'];
const REACTIONS = ['😂', '😱', '👏', '🤡', '💀', '🔥', '🙄', '⚖️'];

const VOTE_SECONDS = 45;
const VERDICT_SECONDS = 60;
const MUTE_SECONDS = 30;
const MAX_CUSTOM_CARDS = 60;
const MAX_IMG_CHARS = 220000; // ~160 Ko d'image

const DEFAULT_SETTINGS = {
  debate: 180,           // durée des débats (s) : preuves + débat + témoignages
  rounds: 5,             // nombre de procès
  roles: { temoin: true, journaliste: true, plaignant: true, huissier: true },
  mute: true,            // l'huissier peut faire taire
  base: true,            // paquet de base
  custom: true,          // paquet perso
  score: true,           // score facultatif
};

const BASE_DECK = CARTES.map(([cat, emoji, title, desc], i) => ({ id: 'b' + i, cat, emoji, title, desc }));

const shuffle = arr => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = crypto.randomInt(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const pick = arr => arr[crypto.randomInt(arr.length)];
const clean = (t, max) => String(t || '').replace(/[\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
const unquote = t => t.replace(/^[\s«"“'‘]+|[\s»"”'’]+$/g, '').trim();

module.exports = function createProces(h) {
  // h = { broadcast, emit, connectedPlayers, isConnected }

  // ---------- Paramètres & paquet perso (survivent aux parties, pas aux redémarrages) ----------
  function ensureRoom(room) {
    if (!room.prSettings) room.prSettings = JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
    if (!room.prDeck) room.prDeck = { rev: 0, cards: [] };
  }

  // ---------- Distribution des rôles ----------
  function plan(n, settings) {
    if (n < 3) return null;
    const roles = n === 3 ? ['juge', 'procureur', 'accuse'] : CORE.slice();
    const rest = n - roles.length;
    const enabled = OPTIONAL_ORDER.filter(r => settings.roles[r]);
    // on garde au moins 1 « vrai » juré ; témoin, journaliste et huissier votent aussi
    const k = rest >= 2 ? Math.min(rest - 1, enabled.length) : 0;
    roles.push(...enabled.slice(0, k));
    while (roles.length < n) roles.push('jure');
    const notes = [];
    if (n === 3) notes.push('3 joueurs : configuration simplifiée. Pas d\'avocat (l\'accusé·e se défend seul·e) et pas de jury (le juge tranche seul).');
    else if (n === 4) notes.push('4 joueurs : pas de jury, le juge rend le verdict seul.');
    if (enabled.length > k && n >= 5) notes.push(`Rôles facultatifs non attribués faute de joueurs : ${enabled.slice(k).map(r => ROLE_LABEL[r]).join(', ')}.`);
    return { roles, notes };
  }

  function assignRoles(room) {
    const P = room.pr;
    const online = h.connectedPlayers(room);
    // ordre : joueurs connus d'abord (dans l'ordre de rotation), puis nouveaux venus
    P.order = P.order.filter(id => online.some(p => p.id === id));
    online.forEach(p => { if (!P.order.includes(p.id)) P.order.push(p.id); });
    const n = P.order.length;
    const pl = plan(n, room.prSettings);
    const off = (room.round - 1) % n;
    const rotated = P.order.slice(off).concat(P.order.slice(0, off));
    const roles = {};
    rotated.forEach((id, i) => { roles[id] = pl.roles[i]; });
    return { roles, notes: pl.notes };
  }

  // ---------- Paquet de cartes ----------
  function deckFor(room) {
    const s = room.prSettings;
    const custom = room.prDeck.cards.map(c => ({ id: c.id, cat: c.cat, emoji: c.emoji || '🃏', title: c.title, desc: c.desc, img: !!c.img, custom: true }));
    let deck = [...(s.base ? BASE_DECK : []), ...(s.custom ? custom : [])];
    // un paquet trop petit est complété par le paquet de base (sinon les mains seraient faites de doublons)
    if (deck.length < 16) deck = [...deck, ...BASE_DECK.filter(c => !deck.includes(c))];
    return deck;
  }
  function draw(room, count, preferCat) {
    const P = room.pr;
    const out = [];
    for (let i = 0; i < count; i++) {
      if (!P.pile.length) P.pile = shuffle(deckFor(room));
      let idx = preferCat ? P.pile.findIndex(c => c.cat === preferCat) : -1;
      if (idx < 0) idx = P.pile.length - 1;
      const c = P.pile.splice(idx, 1)[0];
      out.push({ ...c, id: `${c.id}~${++P.cardSeq}`, src: c.id }); // identifiant unique par exemplaire
    }
    return out;
  }

  // ---------- Partie ----------
  function start(room) {
    ensureRoom(room);
    const n = h.connectedPlayers(room).length;
    if (n < 3) return 'Il faut au moins 3 joueurs pour un procès.';
    clear(room);
    room.pr = { order: shuffle(h.connectedPlayers(room).map(p => p.id)), pile: [], scores: {}, history: [], trial: null, msgSeq: 0, evSeq: 0, cardSeq: 0 };
    room.round = 0;
    newTrial(room);
    return null;
  }

  function newTrial(room) {
    const P = room.pr;
    room.round += 1;
    const { roles, notes } = assignRoles(room);
    const byRole = r => Object.keys(roles).filter(id => roles[id] === r);
    P.trial = {
      roles, notes,
      stage: 'accusation',
      accusation: null,
      suggestions: shuffle(ACCUSATIONS).slice(0, 3),
      complaint: null,
      hands: {},
      evidence: [],
      chat: [],
      floorQueue: [],
      speaker: null,
      muted: {},
      votes: {},
      endsAt: null,
      timer: null,
      result: null,
      verdict: null,
      mvp: {},
      accusedId: byRole('accuse')[0],
      judgeId: byRole('juge')[0],
    };
    room.phase = 'proces';
    sys(room, `Affaire n° ${room.round} : ${name(room, P.trial.accusedId)} est à la barre. Le procureur prépare l'accusation.`);
  }

  function name(room, id) { const p = room.players.get(id); return p ? p.name : 'Quelqu\'un'; }
  function roleOf(room, id) { const t = room.pr && room.pr.trial; return t ? (t.roles[id] || 'jure') : null; }
  function holderOf(room, role) { const t = room.pr.trial; return Object.keys(t.roles).find(id => t.roles[id] === role) || null; }
  function defenderId(room) { return holderOf(room, 'defense') || room.pr.trial.accusedId; }
  function voters(room) {
    const t = room.pr.trial;
    return h.connectedPlayers(room).filter(p => VOTER_ROLES.includes(t.roles[p.id] || 'jure'));
  }
  function present(room, id) { const p = room.players.get(id); return !!(p && h.isConnected(p)); }
  // Le juge, ou l'hôte si le juge est absent, contrôle le procès
  function canJudge(room, pid, isHost) {
    const t = room.pr.trial;
    return pid === t.judgeId || (isHost && !present(room, t.judgeId));
  }

  function sys(room, text, kind = 'system') {
    const P = room.pr;
    P.trial.chat.push({ id: ++P.msgSeq, pid: null, text, ts: Date.now(), kind });
    trimChat(P.trial);
  }
  function trimChat(t) { if (t.chat.length > 250) t.chat.splice(0, t.chat.length - 250); }

  function clearTimer(room) { const t = room.pr && room.pr.trial; if (t && t.timer) { clearTimeout(t.timer); t.timer = null; } }
  function clear(room) { clearTimer(room); }

  function setTimer(room, seconds, fn) {
    const t = room.pr.trial;
    clearTimer(room);
    t.endsAt = Date.now() + seconds * 1000;
    t.timer = setTimeout(() => {
      if (room.pr && room.pr.trial === t) { fn(); h.broadcast(room); }
    }, seconds * 1000 + 300);
  }

  // ---------- Étapes ----------
  function setAccusation(room, text) {
    const t = room.pr.trial;
    t.accusation = text;
    // distribution des cartes
    const procId = holderOf(room, 'procureur');
    const defId = defenderId(room);
    if (procId) t.hands[procId] = draw(room, 4);
    if (defId) t.hands[defId] = draw(room, 4);
    const temoin = holderOf(room, 'temoin'); if (temoin) t.hands[temoin] = draw(room, 2, 'temoignage');
    const journ = holderOf(room, 'journaliste'); if (journ) t.hands[journ] = draw(room, 3, 'presse');
    sys(room, `📜 Acte d'accusation : ${name(room, t.accusedId)} est accusé·e de : « ${text} »`, 'accusation');
    goStage(room, 'preuves');
  }

  function goStage(room, stage) {
    const t = room.pr.trial;
    const prev = t.stage;
    t.stage = stage;
    const labels = { preuves: '🗂 Présentation des preuves', debat: '💬 Débat ouvert', temoignages: '🧑‍⚖️ Place aux témoignages', vote: '🗳 Le jury vote', verdict: '🔨 Délibération du juge' };
    if (labels[stage]) sys(room, labels[stage], 'stage');
    if (stage === 'preuves' && prev === 'accusation') setTimer(room, room.prSettings.debate, () => openVote(room));
    if (stage === 'vote') openVote(room);
  }

  function openVote(room) {
    const t = room.pr.trial;
    if (['vote', 'verdict', 'resume'].includes(t.stage) && t.stage !== 'vote') return;
    t.stage = 'vote';
    t.speaker = null; t.floorQueue = [];
    if (!voters(room).length) {
      sys(room, 'Pas de jury dans cette configuration : le juge tranche seul.', 'stage');
      return openVerdict(room);
    }
    setTimer(room, VOTE_SECONDS, () => openVerdict(room));
  }

  function checkVotes(room) {
    const t = room.pr.trial;
    if (t.stage !== 'vote') return;
    const v = voters(room);
    if (!v.length || v.every(p => t.votes[p.id])) openVerdict(room); // plus de juré présent : on ne bloque pas
  }

  function openVerdict(room) {
    const t = room.pr.trial;
    if (t.stage === 'verdict' || t.stage === 'resume') return;
    let guilty = 0, innocent = 0;
    Object.values(t.votes).forEach(v => (v === 'coupable' ? guilty++ : innocent++));
    const abstain = voters(room).filter(p => !t.votes[p.id]).map(p => p.id);
    t.result = { guilty, innocent, abstain, jury: guilty + innocent + abstain.length };
    t.stage = 'verdict';
    t.sentences = shuffle(PEINES).slice(0, 3);
    sys(room, `🗳 Vote clos : ${guilty} coupable, ${innocent} non coupable${abstain.length ? `, ${abstain.length} abstention(s)` : ''}.`, 'stage');
    // si le juge ne se décide pas, le jury l'emporte (égalité → non coupable)
    setTimer(room, VERDICT_SECONDS, () => giveVerdict(room, guilty > innocent, pick(t.sentences), true));
  }

  function giveVerdict(room, isGuilty, sentence, auto = false) {
    const P = room.pr, t = P.trial;
    if (t.stage !== 'verdict') return;
    clearTimer(room);
    t.verdict = { guilty: !!isGuilty, sentence: isGuilty ? (sentence || pick(PEINES)) : null, auto };
    t.stage = 'resume';
    t.endsAt = null;
    // score facultatif : l'avocat qui gagne +1
    if (room.prSettings.score) {
      const winner = isGuilty ? holderOf(room, 'procureur') : defenderId(room);
      if (winner) P.scores[winner] = (P.scores[winner] || 0) + 1;
      t.winnerLawyer = winner;
    }
    sys(room, `🔨 Verdict : ${name(room, t.accusedId)} est ${isGuilty ? 'COUPABLE' : 'NON COUPABLE'}${t.verdict.sentence ? ` — ${t.verdict.sentence}` : ''}.`, 'verdict');
    t.summary = summary(room);
    P.history.push({
      round: room.round, accusedId: t.accusedId, judgeId: t.judgeId, accusation: t.accusation,
      verdict: t.verdict, result: t.result,
      evidence: t.evidence.map(e => ({ title: e.card.title, emoji: e.card.emoji, by: e.by, status: e.status })),
      summary: t.summary,
    });
  }

  function summary(room) {
    const t = room.pr.trial;
    const acc = name(room, t.accusedId);
    const judge = name(room, t.judgeId);
    const ev = t.evidence.filter(e => e.status !== 'rejete');
    const star = ev.length ? pick(ev).card.title : null;
    const rejected = t.evidence.filter(e => e.status === 'rejete').length;
    const g = t.verdict.guilty;
    const lines = [
      g ? `${acc} n'a pas réussi à convaincre. ${star ? `La preuve « ${star} » a pesé lourd.` : 'Même sans preuve, tout le monde était sûr.'}`
        : `${acc} ressort libre${star ? `, malgré « ${star} »` : ''}. Le doute a profité à la moufle.`,
      rejected ? `Le juge ${judge} a rejeté ${rejected} preuve${rejected > 1 ? 's' : ''} avec une autorité inquiétante.` : `Le juge ${judge} a tout accepté, même l'inacceptable.`,
      t.result && t.result.abstain.length ? `${t.result.abstain.length} juré·e·s se sont endormi·e·s pendant le vote.` : (t.result && t.result.jury ? 'Le jury a voté au complet, un miracle judiciaire.' : 'Pas de jury : le juge a tout décidé seul, comme au bon vieux temps.'),
    ];
    return lines.join(' ');
  }

  function next(room, isHost, pid) {
    const P = room.pr;
    if (!P || !P.trial) return start(room);
    if (P.trial.stage !== 'resume') return 'Le procès n\'est pas terminé.';
    if (!(isHost || pid === P.trial.judgeId)) return 'Seul l\'hôte ou le juge peut appeler l\'affaire suivante.';
    if (h.connectedPlayers(room).length < 3) return 'Il faut au moins 3 joueurs connectés.';
    if (room.round >= room.prSettings.rounds) { room.phase = 'final'; return null; }
    newTrial(room);
    return null;
  }

  // ---------- Actions ----------
  function action(room, p, actionName, body, isHost) {
    ensureRoom(room);
    // --- éditeur de paquet & réglages (lobby, propriétaire du salon = hôte) ---
    if (actionName === 'pr-settings') {
      if (!isHost) return [403, "Seul l'hôte règle la partie."];
      const s = room.prSettings, b = body.settings || {};
      if ([120, 180, 300, 480].includes(b.debate)) s.debate = b.debate;
      if ([1, 3, 5, 8, 12].includes(b.rounds)) s.rounds = b.rounds;
      if (b.roles) OPTIONAL_ORDER.forEach(r => { if (typeof b.roles[r] === 'boolean') s.roles[r] = b.roles[r]; });
      ['mute', 'base', 'custom', 'score'].forEach(k => { if (typeof b[k] === 'boolean') s[k] = b[k]; });
      return [200];
    }
    if (actionName === 'pr-card-save' || actionName === 'pr-card-del' || actionName === 'pr-deck-import') {
      if (!isHost) return [403, "Seul le propriétaire du salon modifie le paquet."];
      const D = room.prDeck;
      if (body.rev !== D.rev) return [409, 'Le paquet a été modifié entre-temps (autre onglet ?). Recharge et réessaie.'];
      if (actionName === 'pr-card-del') {
        D.cards = D.cards.filter(c => c.id !== body.id);
      } else {
        const list = actionName === 'pr-deck-import' ? (Array.isArray(body.cards) ? body.cards : []) : [body.card || {}];
        const out = [];
        for (const raw of list) {
          const card = validateCard(raw);
          if (typeof card === 'string') return [400, card];
          out.push(card);
        }
        if (actionName === 'pr-deck-import') {
          if (out.length > MAX_CUSTOM_CARDS) return [400, `Maximum ${MAX_CUSTOM_CARDS} cartes.`];
          D.cards = out.map(c => ({ ...c, id: 'c' + crypto.randomBytes(4).toString('hex') }));
        } else {
          const c = out[0];
          const existing = body.card.id && D.cards.find(x => x.id === body.card.id);
          if (existing) {
            Object.assign(existing, { title: c.title, desc: c.desc, cat: c.cat, emoji: c.emoji });
            if (c.img !== undefined) existing.img = c.img; // undefined = image inchangée
          } else {
            if (D.cards.length >= MAX_CUSTOM_CARDS) return [400, `Maximum ${MAX_CUSTOM_CARDS} cartes perso.`];
            D.cards.push({ ...c, img: c.img || null, id: 'c' + crypto.randomBytes(4).toString('hex') });
          }
        }
      }
      D.rev += 1;
      return [200];
    }

    const P = room.pr;
    const t = P && P.trial;
    if (!t || room.phase !== 'proces') return [409, 'Aucun procès en cours.'];
    const role = roleOf(room, p.id);
    const judge = canJudge(room, p.id, isHost);
    const inHearing = ['preuves', 'debat', 'temoignages'].includes(t.stage);

    switch (actionName) {
      case 'pr-accuse': {
        if (t.stage !== 'accusation') return [409, "L'accusation est déjà prononcée."];
        const procId = holderOf(room, 'procureur');
        if (!(p.id === procId || (judge && (body.random || !present(room, procId))))) return [403, 'Seul le procureur rédige l\'accusation.'];
        const text = body.random ? pick(ACCUSATIONS) : unquote(clean(body.text, 160));
        if (text.length < 4) return [400, 'Accusation trop courte.'];
        setAccusation(room, text);
        return [200];
      }
      case 'pr-complaint': {
        if (role !== 'plaignant') return [403, 'Réservé au plaignant.'];
        if (!['accusation', 'preuves'].includes(t.stage)) return [409, 'Trop tard pour la plainte.'];
        const text = unquote(clean(body.text, 200));
        if (text.length < 3) return [400, 'Plainte trop courte.'];
        t.complaint = text;
        sys(room, `😤 Plainte de ${p.name} : « ${text} »`, 'complaint');
        return [200];
      }
      case 'pr-play': {
        if (!inHearing) return [409, "On ne présente pas de preuve à cette étape."];
        const hand = t.hands[p.id] || [];
        const idx = hand.findIndex(c => c.id === body.cardId);
        if (idx < 0) return [400, "Cette carte n'est pas dans ta main."];
        const card = hand.splice(idx, 1)[0];
        const note = unquote(clean(body.note, 200));
        t.evidence.push({ id: ++P.evSeq, card, by: p.id, role, note, status: 'en-attente', ts: Date.now() });
        sys(room, `📎 ${p.name} présente la preuve « ${card.title} »${note ? ` : ${note}` : ''}`, 'evidence');
        return [200];
      }
      case 'pr-article': {
        if (role !== 'journaliste') return [403, 'Réservé au journaliste.'];
        if (!inHearing) return [409, "La presse attend l'audience."];
        const title = unquote(clean(body.title, 80));
        const text = clean(body.text, 200);
        if (title.length < 3) return [400, 'Titre trop court.'];
        const card = { id: 'a' + (++P.evSeq), cat: 'presse', emoji: '📰', title: `« ${title} »`, desc: text || 'Édition spéciale', article: true };
        t.evidence.push({ id: ++P.evSeq, card, by: p.id, role, note: '', status: 'en-attente', ts: Date.now() });
        sys(room, `📰 EXCLUSIF — ${p.name} publie : « ${title} »`, 'evidence');
        return [200];
      }
      case 'pr-testify': {
        if (role !== 'temoin') return [403, 'Réservé au témoin.'];
        if (!inHearing) return [409, "Ce n'est pas le moment de témoigner."];
        const text = unquote(clean(body.text, 220));
        if (text.length < 3) return [400, 'Témoignage trop court.'];
        const card = { id: 'w' + (++P.evSeq), cat: 'temoignage', emoji: '🗣️', title: `Témoignage de ${p.name}`, desc: `« ${text} »`, testimony: true };
        t.evidence.push({ id: ++P.evSeq, card, by: p.id, role, note: '', status: 'en-attente', ts: Date.now() });
        sys(room, `🗣️ Témoignage de ${p.name} : « ${text} »`, 'testimony');
        return [200];
      }
      case 'pr-rule': {
        if (!judge) return [403, 'Seul le juge statue sur les preuves.'];
        const e = t.evidence.find(x => x.id === body.id);
        if (!e) return [404, 'Preuve introuvable.'];
        if (!['admise', 'rejete', 'en-attente'].includes(body.status)) return [400, 'Statut invalide'];
        e.status = body.status;
        if (body.status !== 'en-attente') sys(room, `⚖️ Le juge ${body.status === 'admise' ? 'admet' : 'rejette'} la preuve « ${e.card.title} ».`, 'ruling');
        return [200];
      }
      case 'pr-stage': {
        if (!judge) return [403, 'Seul le juge fait avancer le procès.'];
        const target = body.stage;
        if (!['preuves', 'debat', 'temoignages', 'vote'].includes(target)) return [400, 'Étape invalide'];
        if (t.stage === 'accusation') return [409, "Il faut d'abord une accusation (ou en tirer une au hasard)."];
        if (!inHearing) return [409, 'Le procès est déjà au vote.'];
        if (target === t.stage) return [200];
        goStage(room, target);
        return [200];
      }
      case 'pr-extend': {
        if (!judge) return [403, 'Seul le juge prolonge les débats.'];
        if (!inHearing) return [409, 'Les débats sont clos.'];
        const left = Math.max(0, t.endsAt - Date.now()) / 1000;
        setTimer(room, left + 60, () => openVote(room));
        sys(room, '⏱ Le juge accorde une minute de plus.', 'stage');
        return [200];
      }
      case 'pr-floor': {
        if (!inHearing) return [409, 'La parole n\'est pas ouverte.'];
        const i = t.floorQueue.indexOf(p.id);
        if (i >= 0) t.floorQueue.splice(i, 1); else t.floorQueue.push(p.id);
        return [200];
      }
      case 'pr-give': {
        if (!judge) return [403, 'Seul le juge donne la parole.'];
        if (body.pid && !room.players.has(body.pid)) return [404, 'Joueur inconnu'];
        t.speaker = body.pid || null;
        t.floorQueue = t.floorQueue.filter(id => id !== body.pid);
        sys(room, body.pid ? `🎙 Le juge donne la parole à ${name(room, body.pid)}.` : '🎙 Le juge reprend la parole.', 'floor');
        return [200];
      }
      case 'pr-mute': {
        const canMute = (role === 'huissier' && room.prSettings.mute) || judge;
        if (!canMute) return [403, "Seul l'huissier (si l'option est active) ou le juge peut faire taire."];
        if (!room.players.has(body.pid) || body.pid === t.judgeId) return [400, 'Impossible de faire taire cette personne.'];
        t.muted[body.pid] = Date.now() + MUTE_SECONDS * 1000;
        sys(room, `🤐 ${p.name} ordonne le silence à ${name(room, body.pid)} pendant ${MUTE_SECONDS} s.`, 'ruling');
        return [200];
      }
      case 'pr-chat': {
        const text = clean(body.text, 300);
        if (!text) return [400, 'Message vide'];
        const now = Date.now();
        if ((t.muted[p.id] || 0) > now) return [403, `🤐 Silence ! Encore ${Math.ceil((t.muted[p.id] - now) / 1000)} s.`];
        let priv = false;
        if (body.private) {
          if (![t.accusedId, defenderId(room)].includes(p.id) || t.accusedId === defenderId(room)) return [403, 'Canal privé réservé à l\'accusé·e et son avocat.'];
          priv = true;
        }
        if (p.prLastMsg && now - p.prLastMsg < 500) return [429, 'Doucement !'];
        p.prLastMsg = now;
        t.chat.push({ id: ++P.msgSeq, pid: p.id, role, text, ts: now, private: priv });
        trimChat(t);
        return [200];
      }
      case 'pr-react': {
        if (!REACTIONS.includes(body.emoji)) return [400, 'Réaction inconnue'];
        const now = Date.now();
        if (p.prLastReact && now - p.prLastReact < 400) return [429, ''];
        p.prLastReact = now;
        h.emit(room, 'react', { pid: p.id, emoji: body.emoji });
        return [204];
      }
      case 'pr-vote': {
        if (t.stage !== 'vote') return [409, 'Le vote n\'est pas ouvert.'];
        if (!VOTER_ROLES.includes(role)) return [403, 'Tu ne fais pas partie du jury.'];
        if (!['coupable', 'innocent'].includes(body.choice)) return [400, 'Choix invalide'];
        t.votes[p.id] = body.choice;
        checkVotes(room);
        return [200];
      }
      case 'pr-close-vote': {
        if (!judge) return [403, 'Seul le juge clôt le vote.'];
        if (t.stage === 'vote') openVerdict(room);
        return [200];
      }
      case 'pr-verdict': {
        if (!judge) return [403, 'Seul le juge rend le verdict.'];
        if (t.stage !== 'verdict') return [409, 'Pas encore de délibération.'];
        const sentence = body.sentence ? clean(body.sentence, 120) : null;
        giveVerdict(room, !!body.guilty, sentence);
        return [200];
      }
      case 'pr-mvp': {
        if (!room.prSettings.score) return [409, 'Le score est désactivé.'];
        if (t.stage !== 'resume') return [409, 'Pas encore.'];
        if (body.pid === p.id) return [400, 'Pas de vote pour soi-même 😉'];
        if (!room.players.has(body.pid)) return [404, 'Joueur inconnu'];
        const prev = t.mvp[p.id];
        if (prev) P.scores[prev] = (P.scores[prev] || 1) - 1;
        t.mvp[p.id] = body.pid;
        P.scores[body.pid] = (P.scores[body.pid] || 0) + 1;
        return [200];
      }
      case 'pr-shuffle': {
        if (!isHost) return [403, "Seul l'hôte mélange les rôles."];
        P.order = shuffle(P.order);
        sys(room, '🔀 Les rôles seront redistribués au hasard au prochain procès.', 'stage');
        return [200];
      }
    }
    return null; // action inconnue pour ce jeu
  }

  function validateCard(raw) {
    const title = clean(raw.title, 50);
    const desc = clean(raw.desc, 140);
    const cat = CATEGORIES[raw.cat] ? raw.cat : 'objet';
    const emoji = clean(raw.emoji, 8) || '🃏';
    if (title.length < 2) return 'Chaque carte a besoin d\'un titre (2 caractères minimum).';
    let img;
    if (raw.img === null || raw.img === '') img = null;
    else if (typeof raw.img === 'string') {
      if (!/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(raw.img)) return 'Format d\'image refusé (PNG, JPEG, WebP ou GIF uniquement).';
      if (raw.img.length > MAX_IMG_CHARS) return 'Image trop lourde (160 Ko max après compression).';
      img = raw.img;
    }
    return { title, desc, cat, emoji, img };
  }

  function cardImage(room, id) {
    ensureRoom(room);
    const c = room.prDeck.cards.find(x => x.id === id);
    if (!c || !c.img) return null;
    const m = c.img.match(/^data:(image\/[a-z]+);base64,(.*)$/);
    return m ? { type: m[1], data: Buffer.from(m[2], 'base64') } : null;
  }

  // ---------- État diffusé ----------
  function publicState(room) {
    ensureRoom(room);
    const P = room.pr;
    const t = P && P.trial;
    const base = {
      settings: room.prSettings,
      deck: { rev: room.prDeck.rev, cards: room.prDeck.cards.map(c => ({ id: c.id, title: c.title, desc: c.desc, cat: c.cat, emoji: c.emoji, img: !!c.img })) },
      plan: plan(h.connectedPlayers(room).length, room.prSettings),
      categories: CATEGORIES,
      reactions: REACTIONS,
      scores: P ? P.scores : {},
      history: room.phase === 'final' && P ? P.history : null,
      rounds: room.prSettings.rounds,
    };
    if (!t || room.phase !== 'proces') return base;
    const now = Date.now();
    const done = t.stage === 'verdict' || t.stage === 'resume';
    return {
      ...base,
      trial: {
        roles: t.roles, notes: t.notes, stage: t.stage,
        accusedId: t.accusedId, judgeId: t.judgeId,
        accusation: t.accusation, complaint: t.complaint,
        evidence: t.evidence,
        chat: t.chat.filter(m => !m.private),
        floorQueue: t.floorQueue, speaker: t.speaker,
        muted: Object.fromEntries(Object.entries(t.muted).filter(([, until]) => until > now)),
        votedIds: Object.keys(t.votes),
        votes: done ? t.votes : null,
        voterIds: voters(room).map(p => p.id),
        endsAt: t.endsAt,
        result: done ? t.result : null,
        verdict: t.verdict,
        sentences: t.stage === 'verdict' ? t.sentences : null,
        summary: t.summary || null,
        mvpCount: Object.keys(t.mvp).length,
        winnerLawyer: t.winnerLawyer || null,
        handCounts: Object.fromEntries(Object.entries(t.hands).map(([id, hd]) => [id, hd.length])),
      },
    };
  }

  function privateState(room, pid) {
    const t = room.pr && room.pr.trial;
    if (!t || room.phase !== 'proces') return null;
    const inPrivate = [t.accusedId, defenderId(room)].includes(pid) && t.accusedId !== defenderId(room);
    return {
      role: t.roles[pid] || 'jure',
      hand: t.hands[pid] || [],
      suggestions: t.roles[pid] === 'procureur' || pid === t.judgeId ? t.suggestions : null,
      privateChat: inPrivate ? t.chat.filter(m => m.private) : null,
      myVote: t.votes[pid] || null,
      myMvp: t.mvp[pid] || null,
    };
  }

  function finalState(room) {
    const P = room.pr;
    return { scores: P ? P.scores : {}, history: P ? P.history : [], score: room.prSettings ? room.prSettings.score : true };
  }

  // Un joueur part ou se déconnecte : ne jamais bloquer la partie
  function onPresenceChange(room) {
    const t = room.pr && room.pr.trial;
    if (!t || room.phase !== 'proces') return;
    if (t.stage === 'vote') checkVotes(room);
  }

  return { start, next, action, publicState, privateState, finalState, clear, cardImage, onPresenceChange, ensureRoom };
};
