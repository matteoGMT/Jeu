// Mini-jeux entre potes — serveur temps réel sans dépendance (Node.js >= 18)
// Temps réel : Server-Sent Events (serveur -> navigateurs) + requêtes POST (navigateurs -> serveur).

const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { QUESTIONS } = require('./questions');
const { ADULTE, HISTO } = require('./questions-packs');
const TP_PACKS = {
  noir: { label: '💀 Humour noir', list: QUESTIONS },
  adulte: { label: '🔞 Adulte', list: ADULTE },
  histo: { label: '🏛️ Personnages historiques', list: HISTO },
  art: { label: "🎨 Histoire de l'art (œuvres, artistes, mouvements)", list: [], gen: artDilemmas },
};
// --- Tu préfères × Histoire de l'art : 2 œuvres (toujours avec photo), 2 artistes ou 2 mouvements ---
function artDilemmas() {
  const A = require('./public/revision/art.js');
  const works = A.parts.flatMap(p => p.works || []).filter(w => w.img && w.title && w.artist);
  const mvtOf = {};
  for (const w of works) if (w.mvt) (mvtOf[w.artist] = mvtOf[w.artist] || new Set()).add(w.mvt);
  const artists = [...new Set(works.map(w => w.artist))].filter(a => !/,| et |^Les |anonyme|^Artistes/i.test(a)); // un seul artiste nommé par option
  const mvts = [...new Set(works.map(w => w.mvt).filter(Boolean))];
  const first = t => (t || '').split(/(?<=\.)\s/)[0];
  const id = x => typeof x === 'string' ? x : x.img;
  const pairs = (arr, n) => { const out = [], seen = new Set(); for (let i = 0; i < n * 6 && out.length < n; i++) { const [x, y] = shuffle(arr).slice(0, 2); const k = [id(x), id(y)].sort().join('|'); if (x && y && x !== y && !seen.has(k)) { seen.add(k); out.push([x, y]); } } return out; };
  const W = w => ({ t: `« ${w.title} »`, s: `${w.artist}${w.date ? ', ' + w.date : ''}`, i: '/revision/' + w.img });
  const out = [];
  for (const [x, y] of pairs(works, 90)) { const a = W(x), b = W(y); out.push({ kind: 'oeuvre', a: a.t + ' — ' + x.artist, b: b.t + ' — ' + y.artist, sa: a.s, sb: b.s, ia: a.i, ib: b.i }); }
  for (const [x, y] of pairs(artists, 50)) out.push({ kind: 'artiste', a: x, b: y, sa: [...(mvtOf[x] || [])].join(', '), sb: [...(mvtOf[y] || [])].join(', ') });
  for (const [x, y] of pairs(mvts, 40)) out.push({ kind: 'mouvement', a: x, b: y, sa: first(A.mvtDefs && A.mvtDefs[x]), sb: first(A.mvtDefs && A.mvtDefs[y]) });
  return out;
}
const { PROPOSITIONS } = require('./propositions');
const { JUGE_QUESTIONS } = require('./questions-juge');
const { IMPOSTEUR_CATEGORIES } = require('./imposteur-mots');
const { DEFIS } = require('./missions-defis');
const PURETE = require('./purete-questions');
const POLITIQUE = require('./politique-questions');
const CN_WORDS = require('./mots-codes');
const CQ_MAP = require('./public/conquete-carte.js');
// cartes de Conquête : la classique + celles avec lacs et montagnes
const CQ_MAPS = { classique: { ...CQ_MAP, key: 'classique', title: 'Le Continent' }, ...require('./public/conquete-cartes.js') };
const GAMES = ['tu-preferes', 'qui-de-nous', 'meilleure-reponse', 'imposteur', 'reponses', 'mission', 'meme', 'codes', 'conquete', 'roulette', 'blackjack', 'purete', 'politique', 'revision'];
// Deux sites, un seul code : SITE_MODE=revision → « Fini les bêtises » (révisions uniquement)
const SITE_MODE = process.env.SITE_MODE === 'revision' ? 'revision' : 'fun';
const SITE_GAMES = SITE_MODE === 'revision' ? ['revision'] : GAMES.filter(g => g !== 'revision');
const REVISION_URL = (process.env.REVISION_URL || 'https://fini-les-betises.onrender.com').replace(/\/$/, '');
const RevEngine = require('./public/revision/engine.js');
const REV_DIR = path.join(__dirname, 'public', 'revision');
const REV_FILES = fs.readdirSync(REV_DIR).filter(f => f.endsWith('.js') && f !== 'engine.js').sort();
const REV_SUBJECTS = REV_FILES.map(f => require(path.join(REV_DIR, f)));
const REV_CATALOG = RevEngine.catalog(REV_SUBJECTS);

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const MAX_PLAYERS = 20;
const ROOM_IDLE_MS = 30 * 60 * 1000;      // groupe vide supprimé après 30 min
const PLAYER_GONE_MS = 2 * 60 * 1000;     // joueur déconnecté retiré après 2 min
const HOST_HANDOVER_MS = 15 * 1000;       // l'hôte absent 15 s passe la main

const rooms = new Map(); // code -> room
let publicUrl = process.env.PUBLIC_URL || null; // lien public (tunnel), si dispo

// ---------- utilitaires ----------
const unquote = t => t.replace(/^[\s«"“'‘]+|[\s»"”'’]+$/g, '').trim();
const rid = (n = 16) => crypto.randomBytes(n).toString('hex');
function makeCode() {
  let code;
  do {
    code = Array.from(crypto.randomBytes(5), b => CODE_CHARS[b % CODE_CHARS.length]).join('');
  } while (rooms.has(code) || code === 'DEBUG');
  return code;
}
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = crypto.randomInt(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function cleanName(name) {
  return String(name || '').replace(/[\u0000-\u001f]/g, '').trim().slice(0, 20);
}
function json(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(data));
}
function readBody(req, limit = 50000) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', c => {
      size += c.length;
      if (size > limit * 4) { req.destroy(); return; }   // abus : on coupe
      if (size > limit) return;                          // trop gros : on lit jusqu'au bout pour pouvoir répondre proprement
      chunks.push(c);
    });
    req.on('end', () => {
      if (size > limit) return reject(new Error('too big'));
      try { resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {}); }
      catch { reject(new Error('bad json')); }
    });
    req.on('error', reject);
  });
}

// ---------- logique des groupes ----------
function createRoom(game) {
  const room = {
    code: makeCode(),
    game: SITE_GAMES.includes(game) ? game : SITE_GAMES[0],
    hostId: null,
    phase: 'lobby',          // lobby | question | reveal | prompts | qvote | qresult | qcourt | jask… | final
    round: 0,
    players: new Map(),      // id -> { id, token, name, conns:Set, lastSeen, joinedAt }
    votes: new Map(),        // id -> 'a' | 'b'
    tpPacks: { noir: true, adulte: true, histo: true, art: false },
    tpSeen: new Set(),       // questions déjà jouées dans ce groupe (pas de répétition tant qu'il en reste)
    custom: [],              // questions perso [{a,b}]
    tpUser: [],              // dilemmes proposés par les joueurs en cours de partie [{a,b,by,anon}]
    board: new Map(),        // classement du groupe sur toute la session : id -> { pts, wins }
    boardGames: 0,           // nombre de jeux à points terminés
    banked: true,            // les points du jeu en cours sont-ils déjà comptés ?
    names: new Map(),        // id -> pseudo (garde le nom des joueurs partis)
    deck: [],
    question: null,
    history: [],             // derniers résultats
    msgSeq: 0,
    // Qui de nous ?
    qBase: true,             // ajouter des propositions surprises
    q: null,
    j: null,                 // Meilleure Réponse
    im: null,                // L'Imposteur
    ra: null,                // Réponses Anonymes
    ms: null,                // Mission Secrète
    mm: null,                // Le Mème
    pu: null,                // Test de pureté
    po: null,                // Test politique
    chat: [],                // chat général du groupe (garde les 100 derniers messages)
    dms: [],                 // messages privés (chacun ne reçoit que les siens)
    cn: null,                // Agents Secrets
    cq: null,                // Conquête Express
    cqSet: { size: 'auto', timer: 90, fog: true, spy: true, map: 'classique', mode: 'solo', win: 0 },
    cnSet: { mode: 'auto', mute: true },
    ruSet: { timer: 25 },
    bjSet: { timer: 20 },
    cnTeams: {},             // id -> 'r' | 'b' (gardé d'une partie à l'autre)
    cnCaps: { r: null, b: null },
    rv: null,                // Révisions en groupe
    rvSet: { subject: REV_CATALOG[0] ? REV_CATALOG[0].key : null, parts: REV_CATALOG[0] ? REV_CATALOG[0].parts.map(p => p.key) : [], count: 10, types: 'mix', find: 'all', timer: 45 },
    puAdult: false,          // catégorie sexe : seulement si tout le monde a 18 ans ou plus
    mmRounds: 6,
    mmFamous: true,
    raBase: true,
    imCats: { perso: true, situations: true, noir: true },
    imCustom: [],
    imBlind: false,
    lastActivity: Date.now(),
  };
  rooms.set(room.code, room);
  return room;
}

function addPlayer(room, name) {
  const p = { id: rid(6), token: rid(16), name, conns: new Set(), lastSeen: Date.now(), joinedAt: Date.now() };
  room.players.set(p.id, p);
  room.names.set(p.id, name);
  if (!room.hostId) room.hostId = p.id;
  return p;
}

const isConnected = p => p.conns.size > 0;
const connectedPlayers = room => [...room.players.values()].filter(isConnected);

const tpKey = q => q.a + '|' + q.b;
function buildDeck(room) {
  let pool = [...Object.keys(TP_PACKS).filter(k => room.tpPacks[k]).flatMap(k => TP_PACKS[k].gen ? TP_PACKS[k].gen() : TP_PACKS[k].list), ...room.custom, ...room.tpUser];
  if (!pool.length) pool = QUESTIONS;
  // d'abord les questions jamais jouées dans ce groupe ; quand tout a été vu, on repart à zéro
  let fresh = pool.filter(q => !room.tpSeen.has(tpKey(q)));
  if (!fresh.length) { room.tpSeen.clear(); fresh = pool; }
  // les dilemmes des joueurs pas encore joués passent en premier (la pioche se vide par la fin)
  const mine = fresh.filter(q => q.by), rest = fresh.filter(q => !q.by);
  room.deck = [...shuffle(rest), ...shuffle(mine)];
}

function nextQuestion(room) {
  if (!room.deck.length) buildDeck(room);
  const q = room.deck.pop();
  room.tpSeen.add(tpKey(q));
  // l'ordre gauche/droite est tiré au sort à chaque fois
  const sw = crypto.randomInt(2);
  room.question = sw ? { a: q.b, b: q.a } : { a: q.a, b: q.b };
  if (q.kind) { // dilemme « histoire de l'art » : sous-titres et photos suivent leur option
    room.question.kind = q.kind;
    for (const [k, x, y] of [['s', 'sa', 'sb'], ['i', 'ia', 'ib']]) { if (q[x] || q[y]) { room.question[k + 'a'] = sw ? q[y] : q[x]; room.question[k + 'b'] = sw ? q[x] : q[y]; } }
  }
  if (q.by) room.question.by = q.anon ? 'anon' : (room.names.get(q.by) || '???');
  room.votes = new Map();
  room.round += 1;
  room.phase = 'question';
}

function checkProgress(room) {
  if (room.game === 'qui-de-nous') { courtCheck(room); return qdnCheck(room); }
  if (room.game === 'meilleure-reponse') return jugeCheck(room);
  if (room.game === 'imposteur') return imPresence(room);
  if (room.game === 'reponses') return raCheck(room);
  if (room.game === 'meme') return mmCheck(room);
  if (room.game === 'purete') return puCheck(room);
  if (room.game === 'politique') return poCheck(room);
  if (room.game === 'revision') return rvCheck(room);
  if (room.game === 'codes') return cnCheck(room);
  if (room.game === 'conquete') return cqCheck(room);
  if (room.game === 'roulette') return ruCheck(room);
  if (room.game === 'blackjack') return bjCheck(room);
  if (room.game === 'mission') { msCheckWrite(room); return msEvaluate(room); }
  return checkAllVoted(room);
}

function checkAllVoted(room) {
  if (room.phase !== 'question') return;
  const voters = connectedPlayers(room);
  if (voters.length && voters.every(p => room.votes.has(p.id))) reveal(room);
}

function reveal(room) {
  room.phase = 'reveal';
  const a = [...room.votes.values()].filter(v => v === 'a').length;
  const b = [...room.votes.values()].filter(v => v === 'b').length;
  room.history.push({ round: room.round, question: room.question, a, b, votes: Object.fromEntries(room.votes) });
  if (room.history.length > 200) room.history.shift();
}

// ---------- Qui de nous ? ----------
const QDN_SURPRISES = 5;
let propSeq = 0;

function qdnStart(room) {
  room.q = { props: [], ready: new Set(), deck: [], current: null, votes: new Map(), scores: new Map(), result: null, total: 0 };
  room.round = 0;
  room.phase = 'prompts';
}

function qdnCheck(room) {
  const q = room.q; if (!q) return;
  const online = connectedPlayers(room);
  if (room.phase === 'prompts') {
    if (online.length && q.props.length && online.every(p => q.ready.has(p.id))) qdnBegin(room);
  } else if (room.phase === 'qvote') {
    if (online.length && online.every(p => q.votes.has(p.id))) qdnReveal(room);
  }
}

function qdnBegin(room) {
  const q = room.q;
  let deck = shuffle(q.props);
  if (room.qBase || !deck.length) {
    const extra = shuffle(PROPOSITIONS).slice(0, deck.length ? QDN_SURPRISES : 10)
      .map(text => ({ id: ++propSeq, pid: null, text }));
    deck = shuffle([...deck, ...extra]);
  }
  q.deck = deck;
  q.total = deck.length;
  room.round = 0;
  qdnNext(room);
}

function qdnNext(room) {
  const q = room.q;
  if (!q.deck.length) { room.phase = 'final'; q.current = null; return; }
  q.current = q.deck.pop();
  q.votes = new Map();
  q.result = null;
  q.revote = false; q.excludedId = null; q.court = null;
  room.round += 1;
  room.phase = 'qvote';
}

function qdnReveal(room) {
  const q = room.q;
  const counts = {};
  for (const target of q.votes.values()) counts[target] = (counts[target] || 0) + 1;
  const max = Math.max(0, ...Object.values(counts));
  const winners = max ? Object.keys(counts).filter(id => counts[id] === max) : [];
  const gained = [];
  for (const [voter, target] of q.votes) {
    if (winners.includes(target)) { q.scores.set(voter, (q.scores.get(voter) || 0) + 1); gained.push(voter); }
  }
  q.result = { counts, winners, gained, max, revote: !!q.revote, acquittedId: q.excludedId || null };
  q.history = q.history || [];
  if (q.revote) {
    // nouveau coupable après un acquittement : pas de contestation possible
    q.result.contest = { possible: false, reason: 'Nouveau coupable désigné après un acquittement : pas de contestation possible.' };
    const last = q.history[q.history.length - 1];
    if (last) last.newWinners = winners;
  } else {
    q.result.contest = contestCheck(room);
    q.history.push({ text: q.current.text, winners });
  }
  q.court = null;
  room.phase = 'qresult';
}

// ---------- Contestation : le tribunal de « Qui de nous ? » ----------
const COURT_DEBATE_S = 120;
const COURT_VOTE_S = 40;
const JUDGE_WEIGHT = 5;

function contestCheck(room) {
  const q = room.q, r = q.result;
  if (r.winners.length !== 1) return { possible: false, reason: 'Égalité : personne ne peut contester.' };
  const accusedId = r.winners[0];
  const accused = room.players.get(accusedId);
  if (!accused || !isConnected(accused)) return { possible: false, reason: "La personne désignée n'est plus là." };
  const others = connectedPlayers(room).map(p => p.id).filter(id => id !== accusedId);
  const forHim = others.filter(id => q.votes.get(id) === accusedId);
  const notForHim = others.filter(id => q.votes.get(id) !== accusedId);
  if (!notForHim.length) return { possible: false, reason: 'Tout le monde a voté pour toi : impossible de contester !' };
  if (others.length < 3) return { possible: false, reason: 'Il faut au moins 4 joueurs pour ouvrir un tribunal.' };
  if (!forHim.length) return { possible: false, reason: "Personne d'autre n'a voté pour toi : pas de procureur possible." };
  return { possible: true, accusedId };
}

function clearCourtTimer(room) { const c = room.q && room.q.court; if (c && c.timer) { clearTimeout(c.timer); c.timer = null; } }
function courtTimer(room, seconds, fn) {
  const c = room.q.court;
  clearCourtTimer(room);
  c.endsAt = Date.now() + seconds * 1000;
  c.timer = setTimeout(() => { if (room.q && room.q.court === c) { fn(); broadcast(room); } }, seconds * 1000 + 300);
}
function courtSys(c, text) { c.chat.push({ id: ++c.seq, pid: null, text, ts: Date.now() }); }

function openCourt(room) {
  const q = room.q;
  const accusedId = q.result.contest.accusedId;
  const others = connectedPlayers(room).map(p => p.id).filter(id => id !== accusedId);
  const forHim = shuffle(others.filter(id => q.votes.get(id) === accusedId));
  const notForHim = shuffle(others.filter(id => q.votes.get(id) !== accusedId));
  const procId = forHim[0];          // le procureur a voté pour l'accusé·e
  const avocatId = notForHim[0];     // l'avocat·e n'a PAS voté pour l'accusé·e
  const rest = others.filter(id => id !== procId && id !== avocatId);
  const judgeId = rest[crypto.randomInt(rest.length)]; // juge au hasard parmi les autres
  q.court = { accusedId, judgeId, procId, avocatId, stage: 'debat', chat: [], seq: 0, votes: new Map(), endsAt: null, timer: null, result: null };
  const n = id => room.players.get(id).name;
  courtSys(q.court, `⚖️ ${n(accusedId)} conteste ! « Qui de nous ${q.current.text} ? »`);
  courtSys(q.court, `Juge : ${n(judgeId)} · Procureur : ${n(procId)} · Avocat·e : ${n(avocatId)}. L'audience est ouverte.`);
  room.phase = 'qcourt';
  courtTimer(room, COURT_DEBATE_S, () => courtOpenVote(room));
}

function courtVoters(room) {
  const c = room.q.court;
  return connectedPlayers(room).filter(p => ![c.accusedId, c.procId, c.avocatId].includes(p.id));
}

function courtOpenVote(room) {
  const c = room.q.court;
  if (c.stage !== 'debat') return;
  c.stage = 'vote';
  courtSys(c, '🗳 Les débats sont clos. Le juge (5 points) et le public (1 point chacun) votent.');
  courtTimer(room, COURT_VOTE_S, () => courtVerdict(room));
  courtCheck(room);
}

function courtCheck(room) {
  const c = room.q && room.q.court;
  if (room.phase !== 'qcourt' || !c || c.stage !== 'vote') return;
  const v = courtVoters(room);
  if (!v.length || v.every(p => c.votes.has(p.id))) courtVerdict(room);
}

function courtVerdict(room) {
  const q = room.q, c = q.court;
  if (c.stage === 'verdict') return;
  clearCourtTimer(room);
  c.endsAt = null;
  let guiltyPts = 0, innocentPts = 0, pubG = 0, pubI = 0;
  for (const [id, v] of c.votes) {
    const w = id === c.judgeId ? JUDGE_WEIGHT : 1;
    if (v === 'coupable') guiltyPts += w; else innocentPts += w;
    if (id !== c.judgeId) { if (v === 'coupable') pubG++; else pubI++; }
  }
  const guilty = guiltyPts > innocentPts; // égalité : le doute profite à l'accusé·e
  const changes = {};
  const add = (id, n) => { if (!id) return; q.scores.set(id, (q.scores.get(id) || 0) + n); changes[id] = (changes[id] || 0) + n; };
  if (guilty) add(c.procId, 1);
  else {
    q.result.gained.forEach(id => add(id, -1)); // la désignation est annulée : les points de la majorité sautent
    add(c.avocatId, 1);
    add(c.accusedId, 1);
  }
  c.result = { guilty, guiltyPts, innocentPts, judgeVote: c.votes.get(c.judgeId) || null, pubG, pubI, changes };
  c.stage = 'verdict';
  const last = q.history[q.history.length - 1];
  if (last) last.court = guilty ? 'confirmé' : 'acquitté';
  courtSys(c, guilty ? `🔨 COUPABLE (${guiltyPts} contre ${innocentPts}). La désignation est confirmée.` : `🕊 NON COUPABLE (${innocentPts} contre ${guiltyPts}). La désignation est annulée !`);
}

function courtState(room) {
  const c = room.q && room.q.court;
  if (!c) return null;
  const done = c.stage === 'verdict';
  return {
    accusedId: c.accusedId, judgeId: c.judgeId, procId: c.procId, avocatId: c.avocatId,
    stage: c.stage, chat: c.chat, endsAt: c.endsAt,
    voterIds: courtVoters(room).map(p => p.id),
    votedIds: [...c.votes.keys()],
    votes: done ? Object.fromEntries(c.votes) : null,
    result: c.result,
    judgeWeight: JUDGE_WEIGHT,
  };
}


function qdnState(room, forId) {
  const q = room.q;
  if (!q) return null;
  const showAuthor = room.phase === 'qresult';
  return {
    propCount: q.props.length,
    readyIds: [...q.ready],
    surprises: room.qBase,
    current: q.current ? { text: q.current.text, authorId: showAuthor ? q.current.pid : null, surprise: showAuthor ? !q.current.pid : null } : null,
    votesCount: q.votes.size,
    result: room.phase === 'qresult' || room.phase === 'qcourt' ? q.result : null,
    court: room.phase === 'qcourt' ? courtState(room) : null,
    revote: !!q.revote,
    excludedId: q.excludedId || null,
    scores: Object.fromEntries(q.scores),
    remaining: q.deck.length,
    total: q.total,
  };
}

// ---------- Meilleure Réponse ----------
let answerSeq = 0;
function jugeStart(room) {
  room.j = { order: [], askerId: null, question: null, answers: new Map(), list: [], winner: null, scores: new Map(), history: [] };
  room.round = 0;
  jugeRound(room);
}
function jugeRound(room) {
  const j = room.j;
  const online = connectedPlayers(room);
  let asker = null;
  while (!asker) {
    if (!j.order.length) j.order = shuffle(online.map(p => p.id));
    const id = j.order.pop();
    const p = room.players.get(id);
    if (p && isConnected(p)) asker = id;
  }
  j.askerId = asker; j.question = null; j.answers = new Map(); j.list = []; j.winner = null;
  room.round += 1;
  room.phase = 'jask';
}
function jugeAsk(room, text) {
  room.j.question = text;
  room.phase = 'janswer';
}
function jugeCheck(room) {
  const j = room.j;
  if (!j || room.phase !== 'janswer') return;
  const writers = connectedPlayers(room).filter(p => p.id !== j.askerId);
  if (writers.length && writers.every(p => j.answers.has(p.id))) jugeToPick(room);
}
function jugeToPick(room) {
  const j = room.j;
  j.list = shuffle([...j.answers.entries()].map(([pid, text]) => ({ id: ++answerSeq, pid, text })));
  room.phase = 'jpick';
}
function jugePick(room, answerId) {
  const j = room.j;
  const a = j.list.find(x => x.id === answerId);
  if (!a) return false;
  j.winner = a;
  j.scores.set(a.pid, (j.scores.get(a.pid) || 0) + 1);
  j.history.push({ round: room.round, askerId: j.askerId, question: j.question, winnerId: a.pid, answer: a.text });
  room.phase = 'jresult';
  return true;
}
function jugeState(room) {
  const j = room.j;
  if (!j) return null;
  const showAuthors = room.phase === 'jresult';
  const writers = connectedPlayers(room).filter(p => p.id !== j.askerId);
  return {
    askerId: j.askerId,
    question: j.question,
    answersCount: j.answers.size,
    writersCount: writers.length,
    answeredIds: room.phase === 'janswer' ? [...j.answers.keys()] : [],
    list: room.phase === 'jpick' || showAuthors ? j.list.map(x => ({ id: x.id, text: x.text, pid: showAuthors ? x.pid : null })) : null,
    winner: showAuthors && j.winner ? { id: j.winner.id, pid: j.winner.pid, text: j.winner.text } : null,
    scores: Object.fromEntries(j.scores),
  };
}

// ---------- L'Imposteur ----------
const IM_CLUE_ROUNDS = 2;
const IM_TURN_S = 45;
const IM_VOTE_S = 60;
const IM_GUESS_S = 45;
const norm = t => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
function guessMatches(guess, word) {
  const g = norm(guess), w = norm(word);
  if (!g) return false;
  if (g === w) return true;
  return w.length >= 6 && lev(g, w) <= 2; // petite faute de frappe tolérée
}

function imClearTimer(room) { const m = room.im; if (m && m.timer) { clearTimeout(m.timer); m.timer = null; } }
function imTimer(room, seconds, fn) {
  const m = room.im;
  imClearTimer(room);
  m.endsAt = Date.now() + seconds * 1000;
  m.timer = setTimeout(() => { if (room.im === m) { fn(); broadcast(room); } }, seconds * 1000 + 300);
}

function imPool(room) {
  const cats = Object.keys(IMPOSTEUR_CATEGORIES).filter(k => room.imCats[k]);
  let pool = cats.flatMap(k => IMPOSTEUR_CATEGORIES[k].pairs.map(p => ({ pair: p, cat: k })));
  pool = pool.concat(room.imCustom.map(p => ({ pair: [p.a, p.b], cat: 'perso-groupe' })));
  if (!pool.length) pool = Object.values(IMPOSTEUR_CATEGORIES).flatMap(c => c.pairs.map(p => ({ pair: p, cat: 'mix' })));
  return pool;
}

function imStart(room) {
  room.im = { deck: [], scores: new Map(), history: [], lastImpostors: [], timer: null };
  room.round = 0;
  imRound(room);
}

function imRound(room) {
  const m = room.im;
  imClearTimer(room);
  if (!m.deck.length) m.deck = shuffle(imPool(room));
  const { pair, cat } = m.deck.pop();
  const swap = crypto.randomInt(2) === 1;
  const online = connectedPlayers(room).map(p => p.id);
  // évite que la même personne soit imposteur deux fois de suite
  let candidates = online.filter(id => id !== m.lastImpostors[m.lastImpostors.length - 1]);
  if (!candidates.length) candidates = online;
  const impostorId = candidates[crypto.randomInt(candidates.length)];
  m.lastImpostors.push(impostorId);
  let order = shuffle(online);
  if (order[0] === impostorId && order.length > 1) order.push(order.shift()); // l'imposteur ne commence pas
  Object.assign(m, {
    civilWord: swap ? pair[1] : pair[0],
    impWord: room.imBlind ? null : (swap ? pair[0] : pair[1]),
    cat, impostorId, order, clueRound: 1, turn: 0, clues: [], votes: new Map(),
    guess: null, guessOk: null, result: null, endsAt: null, blind: room.imBlind,
  });
  room.round += 1;
  room.phase = 'iclue';
  imSkipAbsent(room);
  if (room.phase === 'iclue') imTimer(room, IM_TURN_S, () => imAddClue(room, imTurnPid(room), '…', true));
}

const imTurnPid = room => room.im.order[room.im.turn];

function imSkipAbsent(room) {
  const m = room.im;
  // saute les joueurs partis ; termine les tours quand tout le monde est passé
  while (true) {
    if (m.turn >= m.order.length) {
      if (m.clueRound >= IM_CLUE_ROUNDS) { imOpenVote(room); return; }
      m.clueRound += 1; m.turn = 0;
      continue;
    }
    const p = room.players.get(imTurnPid(room));
    if (p && isConnected(p)) return;
    m.turn += 1;
  }
}

function imAddClue(room, pid, text, auto = false) {
  const m = room.im;
  m.clues.push({ pid, text, round: m.clueRound, auto });
  m.turn += 1;
  imSkipAbsent(room);
  if (room.phase === 'iclue') imTimer(room, IM_TURN_S, () => imAddClue(room, imTurnPid(room), '…', true));
}

function imOpenVote(room) {
  const m = room.im;
  room.phase = 'ivote';
  imTimer(room, IM_VOTE_S, () => imCloseVote(room));
}

function imCheckVotes(room) {
  if (room.phase !== 'ivote') return;
  const m = room.im;
  const online = connectedPlayers(room);
  if (online.length && online.every(p => m.votes.has(p.id))) imCloseVote(room);
}

function imCloseVote(room) {
  const m = room.im;
  if (room.phase !== 'ivote') return;
  imClearTimer(room);
  const counts = {};
  for (const t of m.votes.values()) counts[t] = (counts[t] || 0) + 1;
  const max = Math.max(0, ...Object.values(counts));
  const top = max ? Object.keys(counts).filter(id => counts[id] === max) : [];
  m.counts = counts;
  m.caught = top.length === 1 && top[0] === m.impostorId; // démasqué seulement s'il est le seul en tête
  m.top = top;
  const imp = room.players.get(m.impostorId);
  if (m.caught && imp && isConnected(imp)) {
    room.phase = 'iguess';
    imTimer(room, IM_GUESS_S, () => imFinish(room));
  } else imFinish(room);
}

function imFinish(room) {
  const m = room.im;
  imClearTimer(room);
  m.endsAt = null;
  const gains = {};
  const add = (id, n) => { m.scores.set(id, (m.scores.get(id) || 0) + n); gains[id] = (gains[id] || 0) + n; };
  if (m.caught) {
    for (const [voter, t] of m.votes) if (t === m.impostorId && voter !== m.impostorId) add(voter, 1);
    if (m.guessOk) add(m.impostorId, 2);
  } else add(m.impostorId, 3);
  m.result = { gains };
  m.history.push({ round: room.round, civilWord: m.civilWord, impWord: m.impWord, impostorId: m.impostorId, caught: m.caught, guess: m.guess, guessOk: m.guessOk });
  room.phase = 'iresult';
}

function imState(room) {
  const m = room.im;
  if (!m) return { cats: room.imCats, catLabels: Object.fromEntries(Object.entries(IMPOSTEUR_CATEGORIES).map(([k, c]) => [k, `${c.label} (${c.pairs.length})`])), customCount: room.imCustom.length, blindSetting: room.imBlind };
  const revealed = room.phase === 'iresult' || room.phase === 'final';
  const caughtKnown = room.phase === 'iguess' || revealed;
  return {
    cats: room.imCats,
    catLabels: Object.fromEntries(Object.entries(IMPOSTEUR_CATEGORIES).map(([k, c]) => [k, `${c.label} (${c.pairs.length})`])),
    customCount: room.imCustom.length,
    blindSetting: room.imBlind,
    blind: m.blind,
    order: m.order,
    turnPid: room.phase === 'iclue' ? imTurnPid(room) : null,
    clueRound: m.clueRound,
    clueRounds: IM_CLUE_ROUNDS,
    clues: m.clues,
    votedIds: [...m.votes.keys()],
    endsAt: m.endsAt,
    impostorId: caughtKnown ? m.impostorId : null,
    caught: caughtKnown ? m.caught : null,
    counts: caughtKnown ? m.counts : null,
    top: caughtKnown ? m.top : null,
    votes: revealed ? Object.fromEntries(m.votes) : null,
    civilWord: revealed ? m.civilWord : null,
    impWord: revealed ? m.impWord : null,
    guess: revealed ? m.guess : null,
    guessOk: revealed ? m.guessOk : null,
    result: revealed ? m.result : null,
    scores: Object.fromEntries(m.scores),
    cat: revealed ? m.cat : null,
  };
}

// Quelqu'un part : on saute son tour, on ne bloque pas le vote
function imPresence(room) {
  const m = room.im;
  if (!m) return;
  // (pendant les indices, un joueur absent est sauté à la fin de son temps : une coupure réseau d'1 s ne lui fait pas perdre son tour)
  if (room.phase === 'ivote') imCheckVotes(room);
}

function imPrivate(room, pid) {
  const m = room.im;
  if (!m || !['iclue', 'ivote', 'iguess'].includes(room.phase)) return null;
  const isImp = pid === m.impostorId;
  return {
    word: isImp ? m.impWord : m.civilWord,
    knowsImpostor: isImp && m.blind, // en mode aveugle, l'imposteur sait qu'il l'est
    myVote: m.votes.get(pid) || null,
  };
}

// ---------- Réponses Anonymes ----------
const RA_ANSWER_S = 90;
const RA_VOTE_S = 45;
const RA_SURPRISES = 3;
let raSeq = 0;

function raClearTimer(room) { const r = room.ra; if (r && r.timer) { clearTimeout(r.timer); r.timer = null; } }
function raTimer(room, seconds, fn) {
  const r = room.ra;
  raClearTimer(room);
  r.endsAt = Date.now() + seconds * 1000;
  r.timer = setTimeout(() => { if (room.ra === r) { fn(); broadcast(room); } }, seconds * 1000 + 300);
}

function raStart(room) {
  raClearTimer(room);
  room.ra = { props: [], ready: new Set(), deck: [], current: null, answers: new Map(), list: [], votes: new Map(), scores: new Map(), history: [], total: 0, endsAt: null, timer: null, result: null };
  room.round = 0;
  room.phase = 'aw';
}

function raBegin(room) {
  const r = room.ra;
  let deck = shuffle(r.props);
  if (room.raBase || !deck.length) {
    const extra = shuffle(JUGE_QUESTIONS).slice(0, deck.length ? RA_SURPRISES : 8).map(text => ({ id: ++raSeq, pid: null, text }));
    deck = shuffle([...deck, ...extra]);
  }
  r.deck = deck; r.total = deck.length; room.round = 0;
  raNext(room);
}

function raNext(room) {
  const r = room.ra;
  raClearTimer(room);
  if (!r.deck.length) { room.phase = 'final'; r.current = null; r.endsAt = null; return; }
  r.current = r.deck.pop();
  r.answers = new Map(); r.list = []; r.votes = new Map(); r.result = null;
  room.round += 1;
  room.phase = 'aa';
  raTimer(room, RA_ANSWER_S, () => raToVote(room));
}

function raToVote(room) {
  const r = room.ra;
  if (room.phase !== 'aa') return;
  r.list = shuffle([...r.answers.entries()].map(([pid, text]) => ({ id: ++raSeq, pid, text })));
  if (r.list.length < 2) return raReveal(room); // pas assez de réponses pour voter
  room.phase = 'av';
  raTimer(room, RA_VOTE_S, () => raReveal(room));
}

// joueurs qui peuvent voter : présents, et qui ont au moins une réponse qui n'est pas la leur
const raVoters = room => connectedPlayers(room).filter(p => room.ra.list.some(a => a.pid !== p.id));

function raCheck(room) {
  const r = room.ra; if (!r) return;
  const online = connectedPlayers(room);
  if (room.phase === 'aw') {
    if (online.length && r.props.length && online.every(p => r.ready.has(p.id))) raBegin(room);
  } else if (room.phase === 'aa') {
    if (online.length && online.every(p => r.answers.has(p.id))) raToVote(room);
  } else if (room.phase === 'av') {
    const v = raVoters(room);
    if (!v.length || v.every(p => r.votes.has(p.id))) raReveal(room);
  }
}

function raReveal(room) {
  const r = room.ra;
  if (room.phase === 'ar') return;
  raClearTimer(room);
  r.endsAt = null;
  const counts = {};
  for (const id of r.votes.values()) counts[id] = (counts[id] || 0) + 1;
  const gains = {};
  for (const a of r.list) {
    const n = counts[a.id] || 0;
    if (n) { r.scores.set(a.pid, (r.scores.get(a.pid) || 0) + n); gains[a.pid] = (gains[a.pid] || 0) + n; }
  }
  const max = Math.max(0, ...Object.values(counts));
  const best = max ? r.list.filter(a => counts[a.id] === max) : [];
  r.result = { counts, gains, bestIds: best.map(a => a.id) };
  r.history.push({ question: r.current.text, askerId: r.current.pid, best: best.map(a => ({ pid: a.pid, text: a.text, votes: max })) });
  room.phase = 'ar';
}

function raState(room) {
  const r = room.ra;
  if (!r) return { surprises: room.raBase };
  const reveal = room.phase === 'ar';
  return {
    surprises: room.raBase,
    propCount: r.props.length,
    readyIds: [...r.ready],
    question: r.current ? r.current.text : null,
    askerId: reveal && r.current ? r.current.pid : null,
    surpriseQ: reveal && r.current ? !r.current.pid : null,
    answeredIds: room.phase === 'aa' ? [...r.answers.keys()] : [],
    answersCount: r.answers.size,
    list: room.phase === 'av' || reveal ? r.list.map(a => ({ id: a.id, text: a.text, pid: reveal ? a.pid : null })) : null,
    votedIds: room.phase === 'av' ? [...r.votes.keys()] : [],
    voterCount: room.phase === 'av' ? raVoters(room).length : 0,
    votes: reveal ? Object.fromEntries(r.votes) : null,
    result: reveal ? r.result : null,
    endsAt: r.endsAt,
    scores: Object.fromEntries(r.scores),
    remaining: r.deck.length,
    total: r.total,
  };
}

function raPrivate(room, pid) {
  const r = room.ra;
  if (!r) return null;
  const mine = r.list.find(a => a.pid === pid);
  return {
    myProps: room.phase === 'aw' ? r.props.filter(x => x.pid === pid).map(x => ({ id: x.id, text: x.text })) : null,
    myAnswer: r.answers.get(pid) || null,
    myAnswerId: mine ? mine.id : null,
    myVote: r.votes.get(pid) || null,
  };
}

// ---------- Conquête Express ----------
// Économie : chaque manche, chaque joueur reçoit des pièces et les dépense dans la boutique
// (soldats, trébuchets, forts, remparts, ports, bateaux). Les ordres sont donnés en secret puis résolus en même temps.
const cqM = q => CQ_MAPS[(q && q.map) || 'classique'] || CQ_MAPS.classique;
const CQ_MAX_PLAYERS = 6;
const CQ_PRICE = { soldat: 2, treb: 8, fort: 10, mur: 2, port: 8, bateau: 5, champ: 5, village: 15 };
const CQ_FIELD = 1;        // pièces par manche et par champ
const CQ_VILLAGE = 3;      // soldats par manche et par village
// mode équipes : deux joueurs de la même équipe sont alliés (ni attaque ni rempart entre eux, vision partagée)
const cqAlly = (q, a, b) => a != null && b != null && (a === b || (!!q.team && q.team[a] !== undefined && q.team[a] === q.team[b]));
const cqSide = (q, pid) => q.team ? 't' + q.team[pid] : pid;
const CQ_BOAT = 10;        // places par bateau
const CQ_TRADE = 3;        // pièces par manche et par route commerciale, pour chacun des deux
const CQ_MAX_TRADES = 3;   // routes commerciales par joueur
function cqClearTimer(room) { const q = room.cq; if (q && q.timer) { clearTimeout(q.timer); q.timer = null; } }
// combat : chaque soldat engagé (6 max par passe) touche avec une probabilité ; le défenseur est avantagé,
// encore plus derrière un rempart ; un fort double les coups du défenseur
function cqBattle(a, d, o = {}) {
  const pa = 0.5, pd = o.open ? 0.5 : o.wall ? 0.75 : 0.6, mult = o.fort ? 2 : 1;
  while (a > 0 && d > 0) {
    let ha = 0, hd = 0;
    for (let i = 0; i < Math.min(a, 6); i++) if (crypto.randomInt(1000) < pa * 1000) ha++;
    for (let i = 0; i < Math.min(d, 6); i++) if (crypto.randomInt(1000) < pd * 1000) hd++;
    d -= ha; a -= hd * mult;
  }
  return [Math.max(0, a), Math.max(0, d)];
}
function cqSize(room, n) {
  const s = room.cqSet.size;
  return s === 'auto' ? (n <= 2 ? 'petite' : n <= 4 ? 'moyenne' : 'grande') : s;
}
function cqDist(ZZ, active, from) {
  const dist = { [from]: 0 }; const qq = [from];
  while (qq.length) { const x = qq.shift(); for (const y of ZZ[x].nb) if (active.has(y) && dist[y] === undefined) { dist[y] = dist[x] + 1; qq.push(y); } }
  return dist;
}
function cqStart(room) {
  const online = connectedPlayers(room);
  if (online.length < 2) return 'Il faut au moins 2 joueurs.';
  if (online.length > CQ_MAX_PLAYERS) return `${CQ_MAX_PLAYERS} joueurs maximum pour Conquête Express.`;
  const teams = room.cqSet.mode === 'equipes';
  if (teams && (online.length < 4 || online.length % 2)) return 'Le mode équipes se joue à 4 ou 6 joueurs (équipes de 2).';
  cqClearTimer(room);
  const M = CQ_MAPS[room.cqSet.map] || CQ_MAPS.classique, ZZ = M.zones;
  const size = cqSize(room, online.length);
  const regions = M.sets[size];
  const zones = M.zones.filter(z => regions.includes(z.region)).map(z => z.id);
  const active = new Set(zones);
  const players = shuffle(online.map(p => p.id));
  const team = teams ? Object.fromEntries(players.map((p, i) => [p, Math.floor(i / 2)])) : null;
  const owner = {}, troops = {};
  for (const z of zones) { owner[z] = null; troops[z] = ZZ[z].isl ? 3 : 2; }
  // départs : 2 zones voisines par joueur sur le continent, le plus loin possible des autres
  // (en équipes : le coéquipier s'installe à 2 ou 3 zones de son allié)
  const taken = [], takenBy = {};
  const dists = {};
  const D = z => (dists[z] = dists[z] || cqDist(ZZ, active, z));
  // équipes : des bases aussi éloignées que possible les unes des autres (aux extrémités de la carte)
  const bases = [];
  if (team) {
    const land = zones.filter(z => !ZZ[z].isl);
    const dd = (a, b) => { const d = D(a)[b]; return d === undefined ? 99 : d; };
    const ref = pick(land); bases.push(land.reduce((x, y) => (dd(ref, y) > dd(ref, x) ? y : x)));
    while (bases.length < players.length / 2) bases.push(land.filter(z => !bases.includes(z)).reduce((x, y) => (Math.min(...bases.map(b => dd(b, y))) > Math.min(...bases.map(b => dd(b, x))) ? y : x)));
    bases.splice(0, bases.length, ...shuffle(bases));
  }
  // en équipes : d'abord un joueur par équipe (sur sa base), puis les coéquipiers
  const placeOrder = team ? [...players.filter((_, i) => i % 2 === 0), ...players.filter((_, i) => i % 2 === 1)] : players;
  for (const pid of placeOrder) {
    const foesT = taken.filter(t => !team || team[takenBy[t]] !== team[pid]);
    const far = z => foesT.length ? Math.min(...foesT.map(t => { const d = D(t)[z]; return d === undefined ? 99 : d; })) : 0;
    const free = zones.filter(z => owner[z] === null && !ZZ[z].isl);
    const mate = team ? taken.find(t => team[takenBy[t]] === team[pid]) : undefined;
    let a;
    if (team && mate === undefined) a = bases[team[pid]];
    else if (mate !== undefined) {
      const near = free.filter(z => { const d = D(mate)[z]; return d >= 2 && d <= 3; });
      const pool = near.length ? near : free;
      const best = Math.max(...pool.map(far));
      a = pick(pool.filter(z => far(z) === best));
    } else {
      const best = Math.max(...free.map(far));
      a = pick(free.filter(z => far(z) === best));
    }
    owner[a] = pid; troops[a] = 5; taken.push(a); takenBy[a] = pid;
    const nbs = ZZ[a].nb.filter(z => active.has(z) && owner[z] === null && !ZZ[z].isl);
    if (nbs.length) { const b = nbs.reduce((x, y) => (far(y) > far(x) ? y : x)); owner[b] = pid; troops[b] = 5; taken.push(b); takenBy[b] = pid; }
  }
  room.cq = { map: M.key, size, zones, owner, troops, treb: {}, forts: {}, ports: {}, boats: {}, walls: {}, fields: {}, villages: {}, team,
    players, colors: Object.fromEntries(players.map((p, i) => [p, i])),
    coins: Object.fromEntries(players.map(p => [p, 0])), income: {}, trades: [], offers: [],
    round: 0, set: { ...room.cqSet }, orders: new Map(), ready: new Set(),
    spyLeft: Object.fromEntries(players.map(p => [p, 2])), spied: {}, eliminated: [], last: null,
    endsAt: null, timer: null, winner: null, ranking: null, scores: new Map(), history: [] };
  room.phase = 'cqplay';
  cqRound(room);
  return null;
}
const cqAlive = q => q.players.filter(p => !q.eliminated.includes(p));
const cqZonesOf = (q, pid) => q.zones.filter(z => q.owner[z] === pid);
const cqHasPort = (q, pid) => q.zones.some(z => q.owner[z] === pid && q.ports[z]);
const cqRoutes = (q, pid) => q.trades.filter(t => t.a === pid || t.b === pid);
function cqRegionsHeld(q, pid) {
  const M = cqM(q);
  return M.regions.filter(r => M.sets[q.size].includes(r.id) && r.zones.every(z => q.owner[z] === pid));
}
function cqIncome(q, pid) {
  const mine = cqZonesOf(q, pid);
  const zones = mine.length;
  const regions = cqRegionsHeld(q, pid).reduce((a, r) => a + r.bonus * 2, 0);
  const trade = cqRoutes(q, pid).length * CQ_TRADE;
  const fields = mine.filter(z => q.fields[z]).length * CQ_FIELD;
  const recruits = mine.filter(z => q.villages[z]).length * CQ_VILLAGE;
  return { base: 4, zones, regions, trade, fields, recruits, total: 4 + zones + regions + trade + fields };
}
// frontières d'une région où tu touches un adversaire et qui n'ont pas encore de rempart
function cqWallSegs(q, pid, r) {
  const M = cqM(q), reg = M.regions[r], out = [];
  if (!reg || !M.sets[q.size].includes(r)) return out;
  for (const z of reg.zones) {
    if (q.owner[z] !== pid) continue;
    for (const n of M.zones[z].nb) if (q.zones.includes(n) && q.owner[n] && !cqAlly(q, q.owner[n], pid) && !q.walls[`${z}>${n}`]) out.push([z, n]);
  }
  return out;
}
function cqRound(room) {
  const q = room.cq;
  cqClearTimer(room);
  q.round += 1;
  q.orders = new Map(); q.ready = new Set(); q.spied = {};
  for (const p of cqAlive(q)) { const inc = cqIncome(q, p); q.income[p] = inc; q.coins[p] = (q.coins[p] || 0) + inc.total; }
  // villages : de nouvelles recrues chaque manche (pas à la première)
  if (q.round > 1) for (const z of q.zones) if (q.villages[z] && q.owner[z] && !q.eliminated.includes(q.owner[z])) q.troops[z] += CQ_VILLAGE;
  room.round = q.round;
  if (q.set.timer) {
    q.endsAt = Date.now() + q.set.timer * 1000;
    q.timer = setTimeout(() => { if (room.cq === q && room.phase === 'cqplay') { cqResolve(room); broadcast(room); } }, q.set.timer * 1000 + 400);
  } else q.endsAt = null;
}
function cqVisible(q, pid) {
  if (!q.set.fog || !q.players.includes(pid) || q.eliminated.includes(pid) || q.winner) return null; // tout visible
  const v = new Set(), ZZ = cqM(q).zones;
  for (const z of q.zones.filter(z => cqAlly(q, q.owner[z], pid))) { // ses zones et celles de son allié
    v.add(z);
    for (const n of ZZ[z].nb) v.add(n);
    if (q.ports[z]) for (const n of ZZ[z].sea) v.add(n); // depuis un port, on voit les côtes d'en face
  }
  for (const z of q.spied[pid] || []) v.add(z);
  return v;
}
const cqEmptyBuy = () => ({ soldat: {}, treb: {}, fort: [], port: [], bateau: {}, mur: [], champ: [], village: [] });
// nettoie et vérifie les ordres d'un joueur ; renvoie une erreur ou l'ordre propre
function cqCleanOrders(q, pid, body) {
  const ZZ = cqM(q).zones;
  const mine = new Set(cqZonesOf(q, pid));
  const B = body.buy && typeof body.buy === 'object' ? body.buy : {};
  const buy = cqEmptyBuy();
  let cost = 0;
  const count = (obj, max, price, key, check) => {
    for (const [k, v] of Object.entries(obj && typeof obj === 'object' ? obj : {})) {
      const z = Number(k), n = Number(v);
      if (!mine.has(z) || !Number.isInteger(n) || n < 0 || n > max) return 'Achat invalide.';
      if (check) { const e = check(z); if (e) return e; }
      if (n) { buy[key][z] = n; cost += n * price; }
    }
    return null;
  };
  const list = (arr, price, key, check) => {
    for (const v of Array.isArray(arr) ? arr.slice(0, 80) : []) {
      const z = Number(v);
      if (buy[key].includes(z)) continue;
      const e = check(z); if (e) return e;
      buy[key].push(z); cost += price;
    }
    return null;
  };
  let e = list(B.port, CQ_PRICE.port, 'port', z => !mine.has(z) ? 'Tu ne peux construire que sur tes zones.' : !ZZ[z].coast ? `${ZZ[z].name} n'est pas au bord de la mer.` : q.ports[z] ? `${ZZ[z].name} a déjà un port.` : null)
    || list(B.fort, CQ_PRICE.fort, 'fort', z => !mine.has(z) ? 'Tu ne peux construire que sur tes zones.' : q.forts[z] ? `${ZZ[z].name} a déjà un fort.` : null)
    || list(B.champ, CQ_PRICE.champ, 'champ', z => !mine.has(z) ? 'Tu ne peux construire que sur tes zones.' : q.fields[z] ? `${ZZ[z].name} a déjà un champ.` : null)
    || list(B.village, CQ_PRICE.village, 'village', z => !mine.has(z) ? 'Tu ne peux construire que sur tes zones.' : q.villages[z] ? `${ZZ[z].name} a déjà un village.` : null)
    || count(B.soldat, 300, CQ_PRICE.soldat, 'soldat')
    || count(B.treb, 30, CQ_PRICE.treb, 'treb')
    || count(B.bateau, 10, CQ_PRICE.bateau, 'bateau', z => q.ports[z] || buy.port.includes(z) ? null : `Il faut un port à ${ZZ[z].name} pour construire un bateau.`);
  if (e) return e;
  for (const v of Array.isArray(B.mur) ? B.mur.slice(0, 20) : []) {
    const r = Number(v);
    if (buy.mur.includes(r)) continue;
    const segs = cqWallSegs(q, pid, r);
    if (!segs.length) return 'Aucune frontière ennemie à protéger dans cette région.';
    buy.mur.push(r); cost += segs.length * CQ_PRICE.mur;
  }
  if (cost > (q.coins[pid] || 0)) return 'Pas assez de pièces.';
  const moves = [], usedS = {}, usedT = {}, seaUse = {};
  for (const m of Array.isArray(body.moves) ? body.moves.slice(0, 80) : []) {
    const from = Number(m.from), to = Number(m.to), n = Number(m.n || 0), t = Number(m.t || 0), sea = m.sea === true;
    if (!mine.has(from) || !q.zones.includes(to) || from === to) return 'Ordre invalide.';
    if (q.owner[to] !== pid && cqAlly(q, q.owner[to], pid)) return `${ZZ[to].name} appartient à ton allié : tu ne peux pas y envoyer de troupes.`;
    if (!Number.isInteger(n) || !Number.isInteger(t) || n < 0 || t < 0 || n + t < 1) return 'Nombre de troupes invalide.';
    if (sea) {
      if (!ZZ[from].sea.includes(to)) return `${ZZ[to].name} est hors de portée des bateaux.`;
      if (!q.ports[from] && !buy.port.includes(from)) return `Il faut un port à ${ZZ[from].name} pour partir en bateau.`;
      seaUse[from] = (seaUse[from] || 0) + n + t;
      const boats = (q.boats[from] || 0) + (buy.bateau[from] || 0);
      if (seaUse[from] > boats * CQ_BOAT) return boats ? `Pas assez de bateaux à ${ZZ[from].name} (${CQ_BOAT} places par bateau).` : `Il faut un bateau à ${ZZ[from].name}.`;
    } else if (!ZZ[from].nb.includes(to)) return 'Ordre invalide : zones non voisines.';
    if (t > 0 && n < 1 && !mine.has(to)) return 'Un trébuchet doit être accompagné d\'au moins 1 soldat pour attaquer.';
    usedS[from] = (usedS[from] || 0) + n;
    if (usedS[from] > q.troops[from] + (buy.soldat[from] || 0) - 1) return `Pas assez de soldats à ${ZZ[from].name} (il faut en laisser 1).`;
    usedT[from] = (usedT[from] || 0) + t;
    if (usedT[from] > (q.treb[from] || 0) + (buy.treb[from] || 0)) return `Pas assez de trébuchets à ${ZZ[from].name}.`;
    moves.push({ from, to, n, t, sea });
  }
  return { buy, moves, cost };
}
function cqCheck(room) {
  const q = room.cq;
  if (!q || room.phase !== 'cqplay') return;
  const need = cqAlive(q).filter(id => room.players.has(id) && isConnected(room.players.get(id)));
  if (need.length && need.every(id => q.ready.has(id))) cqResolve(room);
}
function cqResolve(room) {
  const q = room.cq;
  cqClearTimer(room);
  const ev = [];
  const before = { owner: { ...q.owner }, troops: { ...q.troops }, treb: { ...q.treb } };
  const alive = cqAlive(q);
  const ord = pid => q.orders.get(pid) || { buy: cqEmptyBuy(), moves: [] };
  const P = CQ_PRICE;
  // 1. achats (vérifiés une deuxième fois avec l'état réel)
  for (const pid of alive) {
    const b = ord(pid).buy;
    let c = q.coins[pid] || 0;
    const mineZ = z => q.owner[z] === pid;
    for (const z of b.port) if (mineZ(z) && !q.ports[z] && c >= P.port) { c -= P.port; q.ports[z] = true; ev.push({ t: 'build', k: 'port', z, p: pid }); }
    for (const z of b.fort) if (mineZ(z) && !q.forts[z] && c >= P.fort) { c -= P.fort; q.forts[z] = true; ev.push({ t: 'build', k: 'fort', z, p: pid }); }
    for (const z of b.champ || []) if (mineZ(z) && !q.fields[z] && c >= P.champ) { c -= P.champ; q.fields[z] = true; ev.push({ t: 'build', k: 'champ', z, p: pid }); }
    for (const z of b.village || []) if (mineZ(z) && !q.villages[z] && c >= P.village) { c -= P.village; q.villages[z] = true; ev.push({ t: 'build', k: 'village', z, p: pid }); }
    for (const r of b.mur) {
      const segs = cqWallSegs(q, pid, r);
      if (segs.length && c >= segs.length * P.mur) { c -= segs.length * P.mur; for (const [z, n] of segs) q.walls[`${z}>${n}`] = true; ev.push({ t: 'build', k: 'mur', r, p: pid, n: segs.length, z: segs[0][0] }); }
    }
    for (const [zz, n] of Object.entries(b.soldat)) { const z = Number(zz); if (!mineZ(z)) continue; const k = Math.min(n, Math.floor(c / P.soldat)); q.troops[z] += k; c -= k * P.soldat; }
    for (const [zz, n] of Object.entries(b.treb)) { const z = Number(zz); if (!mineZ(z)) continue; const k = Math.min(n, Math.floor(c / P.treb)); if (k) { q.treb[z] = (q.treb[z] || 0) + k; c -= k * P.treb; ev.push({ t: 'build', k: 'treb', z, p: pid, n: k }); } }
    for (const [zz, n] of Object.entries(b.bateau)) { const z = Number(zz); if (!mineZ(z) || !q.ports[z]) continue; const k = Math.min(n, Math.floor(c / P.bateau)); if (k) { q.boats[z] = (q.boats[z] || 0) + k; c -= k * P.bateau; ev.push({ t: 'build', k: 'bateau', z, p: pid, n: k }); } }
    q.coins[pid] = c;
  }
  // 2. départs
  const moves = [], seaUsed = {};
  for (const pid of alive) for (const m of ord(pid).moves) {
    if (q.owner[m.from] !== pid) continue;
    let n = Math.max(0, Math.min(m.n, q.troops[m.from] - 1)), t = Math.min(m.t || 0, q.treb[m.from] || 0);
    if (m.sea) {
      if (!q.ports[m.from]) continue;
      const cap = (q.boats[m.from] || 0) * CQ_BOAT - (seaUsed[m.from] || 0);
      n = Math.min(n, cap); t = Math.min(t, cap - n);
      seaUsed[m.from] = (seaUsed[m.from] || 0) + n + t;
    }
    const attack = before.owner[m.to] !== pid;
    if (attack && cqAlly(q, before.owner[m.to], pid)) continue; // pas d'attaque entre alliés
    if (n + t < 1 || (attack && n < 1)) continue;
    q.troops[m.from] -= n; q.treb[m.from] = (q.treb[m.from] || 0) - t;
    moves.push({ p: pid, from: m.from, to: m.to, n, t, sea: !!m.sea, attack });
  }
  // 3. attaques qui se croisent sur la même frontière : combat au milieu
  for (const a of moves) for (const b of moves) {
    if (a === b || a.done || b.done || !a.attack || !b.attack || a.p === b.p || a.sea || b.sea) continue;
    if (a.from === b.to && a.to === b.from) {
      const [x, y] = cqBattle(a.n, b.n, { open: true });
      ev.push({ t: 'clash', a: a.from, b: b.from, pa: a.p, pb: b.p, na: a.n, nb: b.n, ra: x, rb: y });
      a.n = x; b.n = y; if (!x) a.t = 0; if (!y) b.t = 0; a.done = b.done = true;
    }
  }
  // 4. déplacements vers ses propres zones
  for (const m of moves) if (!m.attack && m.n + m.t > 0) { q.troops[m.to] += m.n; q.treb[m.to] = (q.treb[m.to] || 0) + m.t; ev.push({ t: 'move', from: m.from, to: m.to, p: m.p, n: m.n, tr: m.t, sea: m.sea }); }
  // 5. attaques, regroupées par cible
  const byTarget = {};
  for (const m of moves) if (m.attack && m.n > 0) (byTarget[m.to] = byTarget[m.to] || []).push(m);
  for (const [tz, list] of Object.entries(byTarget)) {
    const z = Number(tz);
    const sides = {};
    for (const m of list) {
      const k = cqSide(q, m.p);
      const s = sides[k] = sides[k] || { p: m.p, n: 0, t: 0, from: [], land: [], sea: false, by: {} };
      s.n += m.n; s.t += m.t; s.from.push(m.from); s.by[m.p] = (s.by[m.p] || 0) + m.n;
      if (m.sea) s.sea = true; else s.land.push([m.from, m.n]);
    }
    // deux alliés qui attaquent ensemble : la zone revient à celui qui a envoyé le plus de soldats
    for (const s of Object.values(sides)) s.p = Object.keys(s.by).sort((a, b) => s.by[b] - s.by[a])[0];
    const att = Object.values(sides).sort((x, y) => y.n - x.n);
    const startAtt = att.map(x => ({ p: x.p, n: x.n, t: x.t, from: x.from, sea: x.sea }));
    let cur = att[0];
    for (const other of att.slice(1)) {
      const [x, y] = cqBattle(cur.n, other.n, { open: true });
      if (x > 0) cur.n = x; else if (y > 0) { cur = other; cur.n = y; } else { cur = { p: null, n: 0, t: 0, land: [] }; }
    }
    const defP = q.owner[z], defN = q.troops[z];
    if (!cur.p || cur.n <= 0) { ev.push({ t: 'attack', z, att: startAtt, def: defP, dn: defN, win: defP, left: defN, multi: att.length > 1 }); continue; }
    if (cqAlly(q, defP, cur.p)) { q.troops[z] += cur.n; q.treb[z] = (q.treb[z] || 0) + cur.t; continue; }
    // siège : chaque trébuchet détruit un fort ou un rempart avant l'assaut
    const siege = []; let tl = cur.t;
    if (tl > 0 && q.forts[z]) { delete q.forts[z]; tl--; siege.push('fort'); }
    for (const [f] of cur.land) { const k = `${z}>${f}`; if (tl > 0 && q.walls[k]) { delete q.walls[k]; tl--; siege.push('mur'); } }
    const walled = cur.land.reduce((a, [f, n]) => a + (q.walls[`${z}>${f}`] ? n : 0), 0);
    const mode = { fort: !!q.forts[z], wall: walled * 2 >= cur.n };
    const [x, y] = cqBattle(cur.n, defN, mode);
    if (x > 0 && y === 0) { q.owner[z] = cur.p; q.troops[z] = x; q.treb[z] = cur.t; }
    else q.troops[z] = Math.max(1, y);
    ev.push({ t: 'attack', z, att: startAtt, def: defP, dn: defN, fort: mode.fort, wall: mode.wall, siege, win: q.owner[z], left: q.troops[z], multi: att.length > 1 });
  }
  for (const z of q.zones) if (!q.treb[z]) delete q.treb[z];
  // 6. éliminations
  for (const pid of alive) if (!cqZonesOf(q, pid).length) { q.eliminated.push(pid); ev.push({ t: 'elim', p: pid }); }
  // 7. routes commerciales : rompues par une attaque entre partenaires, la perte du dernier port ou une élimination
  const attacked = new Set();
  for (const e of ev) if (e.t === 'attack' && e.def) for (const a of e.att) attacked.add(`${a.p}>${e.def}`);
  for (const e of ev) if (e.t === 'clash') { attacked.add(`${e.pa}>${e.pb}`); attacked.add(`${e.pb}>${e.pa}`); }
  q.trades = q.trades.filter(tr => {
    let why = null;
    if (q.eliminated.includes(tr.a) || q.eliminated.includes(tr.b)) why = 'elim';
    else if (attacked.has(`${tr.a}>${tr.b}`) || attacked.has(`${tr.b}>${tr.a}`)) why = 'attaque';
    else if (!cqHasPort(q, tr.a) || !cqHasPort(q, tr.b)) why = 'port';
    if (why) ev.push({ t: 'tradeEnd', a: tr.a, b: tr.b, why });
    return !why;
  });
  q.offers = q.offers.filter(o => !q.eliminated.includes(o.from) && !q.eliminated.includes(o.to));
  q.last = { round: q.round, ev, before };
  q.history.push({ round: q.round, counts: Object.fromEntries(q.players.map(p => [p, cqZonesOf(q, p).length])) });
  const still = cqAlive(q);
  const sidesLeft = new Set(still.map(p => cqSide(q, p)));
  // victoire au pourcentage de la carte (si l'hôte l'a choisie)
  const goal = q.set.win ? Math.ceil(q.zones.length * q.set.win / 100) : 0;
  const share = {};
  for (const z of q.zones) if (q.owner[z]) share[cqSide(q, q.owner[z])] = (share[cqSide(q, q.owner[z])] || 0) + 1;
  const reached = goal && Object.values(share).some(n => n >= goal);
  // sinon pas de limite de manches : on joue jusqu'au dernier survivant (garde-fou à 300 manches)
  if (sidesLeft.size <= 1 || reached || q.round >= 300) return cqEnd(room);
  cqRound(room);
}
function cqEnd(room) {
  const q = room.cq;
  cqClearTimer(room);
  q.endsAt = null;
  const tot = p => cqZonesOf(q, p).reduce((a, z) => a + q.troops[z], 0);
  const rows = q.players.map(p => ({ id: p, zones: cqZonesOf(q, p).length, troops: tot(p), out: q.eliminated.indexOf(p) }));
  if (q.team) {
    // équipes : classement de l'équipe (zones cumulées), puis des joueurs dans l'équipe
    const T = {};
    for (const r of rows) { const t = q.team[r.id]; T[t] = T[t] || { zones: 0, troops: 0 }; T[t].zones += r.zones; T[t].troops += r.troops; }
    for (const r of rows) { r.team = q.team[r.id]; r.tz = T[r.team].zones; r.tt = T[r.team].troops; }
    q.ranking = rows.sort((a, b) => b.tz - a.tz || b.tt - a.tt || a.team - b.team || b.zones - a.zones);
    q.winner = q.ranking[0].id; q.winTeam = q.ranking[0].team;
    const order = [...new Set(q.ranking.map(r => r.team))];
    order.forEach((t, i) => { const pts = [3, 1, 0][i] || 0; if (pts) for (const r of q.ranking) if (r.team === t) q.scores.set(r.id, (q.scores.get(r.id) || 0) + pts); });
  } else {
    q.ranking = rows.sort((a, b) => b.zones - a.zones || b.troops - a.troops || b.out - a.out);
    q.winner = q.ranking[0].id;
    [3, 2, 1].forEach((pts, i) => { const r = q.ranking[i]; if (r && (r.zones > 0 || i === 0)) q.scores.set(r.id, (q.scores.get(r.id) || 0) + pts); });
  }
  room.phase = 'final';
}
function cqState(room) {
  const q = room.cq;
  const base = { set: room.cqSet, maxPlayers: CQ_MAX_PLAYERS, price: CQ_PRICE, boat: CQ_BOAT, tradeGain: CQ_TRADE, maxTrades: CQ_MAX_TRADES, fieldGain: CQ_FIELD, villageGain: CQ_VILLAGE,
    maps: Object.values(CQ_MAPS).map(m => ({ key: m.key, title: m.title })) };
  if (!q) return base;
  return { ...base, size: q.size, zones: q.zones, owner: q.owner, players: q.players, colors: q.colors, round: q.round,
    gset: q.set, endsAt: q.endsAt, readyIds: [...q.ready], eliminated: q.eliminated, winner: q.winner, ranking: q.ranking,
    forts: Object.keys(q.forts).map(Number), ports: Object.keys(q.ports).map(Number), walls: Object.keys(q.walls),
    fields: Object.keys(q.fields).map(Number), villages: Object.keys(q.villages).map(Number), map: q.map, team: q.team, winTeam: q.winTeam ?? null,
    trades: q.trades.map(t => [t.a, t.b]),
    held: Object.fromEntries(q.players.map(p => [p, cqRegionsHeld(q, p).map(r => r.id)])), counts: Object.fromEntries(q.players.map(p => [p, cqZonesOf(q, p).length])),
    history: q.history, scores: Object.fromEntries(q.scores) };
}
// ce que chaque joueur a le droit de voir (brouillard de guerre)
function cqPrivate(room, pid) {
  const q = room.cq;
  if (!q) return null;
  const vis = cqVisible(q, pid);
  const can = z => !vis || vis.has(Number(z));
  const troops = {}, treb = {}, boats = {};
  for (const z of q.zones) if (can(z)) { troops[z] = q.troops[z]; if (q.treb[z]) treb[z] = q.treb[z]; if (q.boats[z]) boats[z] = q.boats[z]; }
  let last = null;
  if (q.last) {
    const seen = e => !vis || [e.z, e.from, e.to, e.a, e.b].some(z => typeof z === 'number' && vis.has(z)) || e.t === 'elim' || e.t === 'tradeEnd' || e.p === pid || e.pa === pid || e.pb === pid || e.def === pid || (e.att || []).some(x => x.p === pid);
    last = { round: q.last.round, ev: q.last.ev.filter(seen), beforeOwner: q.last.before.owner,
      beforeTroops: Object.fromEntries(Object.entries(q.last.before.troops).filter(([z]) => can(z))) };
  }
  const me = q.players.includes(pid) && !q.eliminated.includes(pid);
  return { troops, treb, boats, visible: vis ? [...vis] : null, last, playing: me,
    coins: me ? q.coins[pid] || 0 : 0, income: me ? q.income[pid] || null : null,
    orders: me ? q.orders.get(pid) || null : null, ready: q.ready.has(pid),
    offersIn: q.offers.filter(o => o.to === pid).map(o => o.from), offersOut: q.offers.filter(o => o.from === pid).map(o => o.to),
    hasPort: me && cqHasPort(q, pid),
    spyLeft: me && q.set.fog && q.set.spy ? q.spyLeft[pid] : 0, spied: [...(q.spied[pid] || [])] };
}

// ---------- Roulette (européenne, un seul zéro) ----------
// Pas de manches : la roue tourne en boucle (mises → « rien ne va plus » → résultat) jusqu'à ce que l'hôte arrête.
const RU_RED = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);
const RU_START = 1000;
const RU_SPIN_MS = 9000, RU_RES_MS = 6000;
// toutes les mises autorisées : clé -> { nums, kind, pay (gain net pour 1), max (plafond de la table) }
const RU_BETS = (() => {
  const B = {};
  const add = (nums, kind, pay, max, key) => { const k = key || 'n:' + [...nums].sort((a, b) => a - b).join('-'); B[k] = { nums, kind, pay, max }; };
  for (let n = 0; n <= 36; n++) add([n], 'plein', 35, 100);
  for (let n = 1; n <= 33; n++) add([n, n + 3], 'cheval', 17, 200);
  for (let n = 1; n <= 36; n++) if (n % 3) add([n, n + 1], 'cheval', 17, 200);
  for (const n of [1, 2, 3]) add([0, n], 'cheval', 17, 200);
  for (let k = 0; k < 12; k++) add([3 * k + 1, 3 * k + 2, 3 * k + 3], 'transversale', 11, 300);
  add([0, 1, 2], 'trio', 11, 300); add([0, 2, 3], 'trio', 11, 300);
  for (let n = 1; n <= 32; n++) if (n % 3) add([n, n + 1, n + 3, n + 4], 'carre', 8, 400);
  add([0, 1, 2, 3], 'carre', 8, 400);
  for (let k = 0; k < 11; k++) add([1, 2, 3, 4, 5, 6].map(x => 3 * k + x), 'sixain', 5, 600);
  const R = a => Array.from({ length: 36 }, (_, i) => i + 1).filter(a);
  for (let d = 0; d < 3; d++) add(R(n => n > 12 * d && n <= 12 * (d + 1)), 'douzaine', 2, 2000, 'd' + (d + 1));
  for (let c = 0; c < 3; c++) add(R(n => (n - 1) % 3 === c), 'colonne', 2, 2000, 'c' + (c + 1));
  add(R(n => RU_RED.has(n)), 'simple', 1, 4000, 'rouge'); add(R(n => !RU_RED.has(n)), 'simple', 1, 4000, 'noir');
  add(R(n => n % 2 === 0), 'simple', 1, 4000, 'pair'); add(R(n => n % 2 === 1), 'simple', 1, 4000, 'impair');
  add(R(n => n <= 18), 'simple', 1, 4000, 'manque'); add(R(n => n >= 19), 'simple', 1, 4000, 'passe');
  return B;
})();
function ruClearTimer(room) { const r = room.ru; if (r && r.timer) { clearTimeout(r.timer); r.timer = null; } }
function ruStart(room) {
  ruClearTimer(room);
  const bank = {};
  for (const p of connectedPlayers(room)) bank[p.id] = RU_START;
  room.ru = { bank, bets: {}, lastBets: {}, ready: new Set(), stage: 'bet', endsAt: null, timer: null, spin: null, result: null,
    history: [], spins: 0, best: {}, set: { ...room.ruSet }, scores: new Map(), ranking: null };
  room.phase = 'ruplay';
}
const ruStake = bets => (bets || []).reduce((a, b) => a + b.a, 0);
function ruEnsure(room, pid) { const r = room.ru; if (r && r.bank[pid] === undefined) r.bank[pid] = RU_START; }
// joueurs qui peuvent encore jouer (connectés, avec de l'argent ou des jetons sur la table)
function ruActive(room) {
  const r = room.ru;
  return connectedPlayers(room).filter(p => (r.bank[p.id] || 0) > 0 || (r.bets[p.id] || []).length);
}
function ruCheck(room) {
  const r = room.ru;
  if (!r || room.phase !== 'ruplay' || r.stage !== 'bet') return;
  const any = Object.values(r.bets).some(b => b.length);
  if (!any) { if (r.endsAt) { ruClearTimer(room); r.endsAt = null; } return; }
  const act = ruActive(room);
  if (act.length && act.every(p => r.ready.has(p.id))) return ruSpin(room);
  if (!r.endsAt) {
    r.endsAt = Date.now() + r.set.timer * 1000;
    r.timer = setTimeout(() => { if (room.ru === r && r.stage === 'bet') { ruSpin(room); broadcast(room); } }, r.set.timer * 1000 + 200);
  }
}
function ruSpin(room) {
  const r = room.ru;
  ruClearTimer(room);
  // les mises sont encaissées au moment où la bille est lancée
  for (const [pid, bets] of Object.entries(r.bets)) {
    const s = ruStake(bets);
    if (s > (r.bank[pid] || 0)) { r.bets[pid] = []; continue; } // sécurité
    r.bank[pid] -= s;
  }
  r.stage = 'spin';
  r.spins += 1;
  r.spin = { n: crypto.randomInt(37), at: Date.now(), dur: RU_SPIN_MS, id: r.spins };
  r.endsAt = r.spin.at + RU_SPIN_MS;
  r.timer = setTimeout(() => { if (room.ru === r && r.stage === 'spin') { ruResolve(room); broadcast(room); } }, RU_SPIN_MS + 250);
}
function ruResolve(room) {
  const r = room.ru;
  ruClearTimer(room);
  const n = r.spin.n;
  const wins = {};
  for (const [pid, bets] of Object.entries(r.bets)) {
    if (!bets.length) continue;
    let ret = 0; const lines = [];
    for (const b of bets) {
      const def = RU_BETS[b.k];
      let got = 0;
      if (def.nums.includes(n)) got = b.a * (def.pay + 1);
      else if (n === 0 && def.kind === 'simple') got = Math.floor(b.a / 2); // « la partage » : moitié rendue sur le zéro
      ret += got;
      if (got) lines.push({ k: b.k, a: b.a, ret: got, half: !def.nums.includes(n) });
    }
    const stake = ruStake(bets);
    r.bank[pid] += ret;
    wins[pid] = { stake, ret, net: ret - stake, lines };
    if (ret - stake > (r.best[pid] || 0)) r.best[pid] = ret - stake;
    r.lastBets[pid] = bets;
  }
  r.result = { n, wins, id: r.spin.id };
  r.history.unshift(n); if (r.history.length > 40) r.history.pop();
  r.stage = 'res';
  r.bets = {}; r.ready = new Set();
  r.endsAt = Date.now() + RU_RES_MS;
  // tout le monde est ruiné : fin de partie
  const alive = connectedPlayers(room).filter(p => (r.bank[p.id] || 0) > 0);
  if (!alive.length) return ruEnd(room);
  r.timer = setTimeout(() => { if (room.ru === r && r.stage === 'res') { r.stage = 'bet'; r.endsAt = null; r.timer = null; broadcast(room); } }, RU_RES_MS);
}
function ruEnd(room) {
  const r = room.ru;
  if (!r) return;
  ruClearTimer(room);
  // mises encore sur la table : rendues
  if (r.stage === 'bet') for (const [pid, bets] of Object.entries(r.bets)) r.bets[pid] = [];
  r.stage = 'end'; r.endsAt = null;
  r.ranking = Object.keys(r.bank).filter(id => room.players.has(id)).map(id => ({ id, bank: r.bank[id], best: r.best[id] || 0 }))
    .sort((a, b) => b.bank - a.bank || b.best - a.best);
  r.ranking.slice(0, 3).forEach((x, i) => { if (x.bank > 0 || i === 0) r.scores.set(x.id, [3, 2, 1][i]); });
  room.phase = 'final';
}
function ruState(room) {
  const r = room.ru;
  const base = { set: room.ruSet, start: RU_START, spinMs: RU_SPIN_MS };
  if (!r) return base;
  return { ...base, bank: r.bank, bets: r.bets, readyIds: [...r.ready], stage: r.stage, endsAt: r.endsAt,
    spin: r.stage === 'bet' ? null : r.spin, result: r.stage === 'res' || r.stage === 'end' ? r.result : null,
    history: r.history, spins: r.spins, best: r.best, ranking: r.ranking, scores: Object.fromEntries(r.scores) };
}
// remplace toutes les mises d'un joueur pour ce tour
function ruSetBets(room, pid, list) {
  const r = room.ru;
  if (!Array.isArray(list) || list.length > 200) return 'Mises invalides.';
  const merged = {};
  for (const b of list) {
    const k = String(b && b.k || ''), a = Number(b && b.a);
    const def = RU_BETS[k];
    if (!def || !Number.isInteger(a) || a < 1) return 'Mise invalide.';
    merged[k] = (merged[k] || 0) + a;
    if (merged[k] > def.max) return `Mise maximum sur cette case : ${def.max} €.`;
  }
  const bets = Object.entries(merged).map(([k, a]) => ({ k, a }));
  if (ruStake(bets) > (r.bank[pid] || 0)) return 'Tu n\'as pas assez d\'argent.';
  r.bets[pid] = bets;
  return null;
}

// ---------- Blackjack ----------
// Règles d'un vrai casino : sabot de 6 jeux, la banque tire jusqu'à 16 et reste sur tous les 17,
// blackjack payé 3 pour 2, assurance 2 pour 1, double sur 2 cartes (aussi après séparation),
// séparation jusqu'à 4 mains (as séparés : une seule carte chacun). La banque vérifie son blackjack
// quand elle montre un as ou un 10. Pas de manches : les tours s'enchaînent jusqu'à ce que l'hôte arrête.
const BJ_START = 1000, BJ_MIN = 5, BJ_MAX = 500, BJ_DECKS = 6;
const BJ_TURN_MS = 25000, BJ_INS_MS = 12000, BJ_RES_MS = 6000, BJ_STEP_MS = 900;
const BJ_RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const BJ_SUITS = ['♠', '♥', '♦', '♣'];
const bjVal = c => { const r = c.slice(0, -1); return r === 'A' ? 11 : ['J', 'Q', 'K', '10'].includes(r) ? 10 : Number(r); };
function bjTotal(cards) {
  let t = 0, aces = 0;
  for (const c of cards) { t += bjVal(c); if (c.startsWith('A')) aces++; }
  while (t > 21 && aces) { t -= 10; aces--; }
  return { t, soft: aces > 0 && t <= 21 };
}
const bjIsBJ = (cards, split) => !split && cards.length === 2 && bjTotal(cards).t === 21;
function bjNewShoe(b) {
  const s = [];
  for (let d = 0; d < BJ_DECKS; d++) for (const su of BJ_SUITS) for (const r of BJ_RANKS) s.push(r + su);
  b.shoe = shuffle(s);
  b.cut = s.length - (60 + crypto.randomInt(25)); // carte de coupe : environ 75 % du sabot
  b.pos = 0; b.shuffled = true;
}
const bjDraw = b => b.shoe[b.pos++];
function bjClearTimer(room) { const b = room.bj; if (b && b.timer) { clearTimeout(b.timer); b.timer = null; } }
function bjLater(room, ms, fn) { const b = room.bj; bjClearTimer(room); b.timer = setTimeout(() => { if (room.bj === b) { b.timer = null; fn(); broadcast(room); } }, ms); }
function bjStart(room) {
  bjClearTimer(room);
  const bank = {};
  for (const p of connectedPlayers(room)) bank[p.id] = BJ_START;
  room.bj = { bank, bets: {}, lastBet: {}, ready: new Set(), stage: 'bet', endsAt: null, timer: null, round: 0, seats: [], hands: {},
    dealer: { cards: [], hidden: true }, turn: null, ins: {}, results: null, set: { ...room.bjSet }, best: {}, scores: new Map(), ranking: null, shoe: [], pos: 0, cut: 0, shuffled: false };
  bjNewShoe(room.bj);
  room.phase = 'bjplay';
}
const bjBank = (b, pid) => b.bank[pid] === undefined ? BJ_START : b.bank[pid];
function bjCheck(room) {
  const b = room.bj;
  if (!b || room.phase !== 'bjplay') return;
  if (b.stage === 'bet') {
    const bettors = Object.keys(b.bets).filter(id => b.bets[id] > 0);
    if (!bettors.length) { if (b.endsAt) { bjClearTimer(room); b.endsAt = null; } return; }
    const can = connectedPlayers(room).filter(p => bjBank(b, p.id) >= BJ_MIN || b.bets[p.id]);
    if (can.every(p => b.ready.has(p.id))) return bjDeal(room);
    if (!b.endsAt) { b.endsAt = Date.now() + b.set.timer * 1000; bjLater(room, b.set.timer * 1000 + 200, () => bjDeal(room)); }
  } else if (b.stage === 'insure') {
    const need = b.seats.filter(id => b.ins[id] === undefined && room.players.has(id) && isConnected(room.players.get(id)));
    if (!need.length) bjAfterInsurance(room);
  }
}
function bjDeal(room) {
  const b = room.bj;
  bjClearTimer(room);
  b.shuffled = false;
  if (b.pos >= b.cut) bjNewShoe(b);
  b.round += 1;
  b.seats = Object.keys(b.bets).filter(id => b.bets[id] > 0 && room.players.has(id));
  b.seats.sort((x, y) => [...room.players.keys()].indexOf(x) - [...room.players.keys()].indexOf(y));
  b.hands = {}; b.ins = {}; b.results = null; b.turn = null;
  for (const id of b.seats) { b.bank[id] = bjBank(b, id) - b.bets[id]; b.lastBet[id] = b.bets[id]; b.hands[id] = [{ cards: [], bet: b.bets[id], done: false, split: false, doubled: false }]; }
  b.dealer = { cards: [], hidden: true };
  // distribution dans l'ordre du casino : une carte à chacun, une à la banque, une deuxième à chacun, la carte cachée
  for (const id of b.seats) b.hands[id][0].cards.push(bjDraw(b));
  b.dealer.cards.push(bjDraw(b));
  for (const id of b.seats) b.hands[id][0].cards.push(bjDraw(b));
  b.dealer.cards.push(bjDraw(b));
  b.bets = {}; b.ready = new Set();
  b.stage = 'deal'; b.endsAt = null;
  bjLater(room, 650 * (b.seats.length * 2 + 2) + 400, () => bjAfterDeal(room));
}
function bjAfterDeal(room) {
  const b = room.bj;
  if (b.dealer.cards[0].startsWith('A')) {
    b.stage = 'insure'; b.endsAt = Date.now() + BJ_INS_MS;
    bjLater(room, BJ_INS_MS, () => { for (const id of b.seats) if (b.ins[id] === undefined) b.ins[id] = 0; bjAfterInsurance(room); });
    return;
  }
  bjAfterInsurance(room);
}
function bjAfterInsurance(room) {
  const b = room.bj;
  bjClearTimer(room);
  // la banque regarde sa carte cachée si elle montre un as ou un 10
  if (bjVal(b.dealer.cards[0]) >= 10 && bjIsBJ(b.dealer.cards)) { b.dealer.hidden = false; b.dealerBJ = true; return bjSettle(room); }
  b.dealerBJ = false;
  // l'assurance est perdue
  b.stage = 'play'; b.turn = { i: -1, h: 0 };
  bjNext(room);
}
// passe à la prochaine main à jouer
function bjNext(room) {
  const b = room.bj;
  bjClearTimer(room);
  let { i, h } = b.turn;
  for (;;) {
    if (i >= 0) {
      const hands = b.hands[b.seats[i]];
      h += 1;
      if (h < hands.length) { const hd = hands[h]; if (bjPrepareHand(b, hd)) { b.turn = { i, h }; break; } continue; }
    }
    i += 1; h = -1;
    if (i >= b.seats.length) return bjDealer(room);
  }
  b.endsAt = Date.now() + BJ_TURN_MS;
  bjLater(room, BJ_TURN_MS, () => { const hd = bjCur(b); if (hd) hd.done = true; bjNext(room); });
}
// une main est-elle à jouer ? (complète aussi les mains séparées qui n'ont qu'une carte)
function bjPrepareHand(b, hd) {
  if (hd.cards.length === 1) hd.cards.push(bjDraw(b));
  if (hd.splitAces) hd.done = true;
  const t = bjTotal(hd.cards).t;
  if (bjIsBJ(hd.cards, hd.split) || t >= 21) hd.done = true;
  return !hd.done;
}
const bjCur = b => b.turn && b.turn.i >= 0 && b.seats[b.turn.i] ? b.hands[b.seats[b.turn.i]][b.turn.h] : null;
function bjDealer(room) {
  const b = room.bj;
  b.stage = 'dealer'; b.turn = null; b.endsAt = null;
  const live = b.seats.some(id => b.hands[id].some(hd => bjTotal(hd.cards).t <= 21 && !bjIsBJ(hd.cards, hd.split)));
  const step = () => {
    if (b.dealer.hidden) { b.dealer.hidden = false; return bjLater(room, BJ_STEP_MS, step); }
    const { t, soft } = bjTotal(b.dealer.cards);
    if (live && (t < 17)) { b.dealer.cards.push(bjDraw(b)); return bjLater(room, BJ_STEP_MS, step); }
    bjSettle(room);
  };
  bjLater(room, 700, step);
}
function bjSettle(room) {
  const b = room.bj;
  bjClearTimer(room);
  const d = bjTotal(b.dealer.cards).t, dBJ = bjIsBJ(b.dealer.cards);
  const res = {};
  for (const id of b.seats) {
    let ret = 0, staked = 0; const lines = [];
    for (const hd of b.hands[id]) {
      const t = bjTotal(hd.cards).t, pBJ = bjIsBJ(hd.cards, hd.split);
      let r, out;
      if (t > 21) { r = 'bust'; out = 0; }
      else if (pBJ && !dBJ) { r = 'bj'; out = hd.bet * 2.5; }
      else if (dBJ && !pBJ) { r = 'lose'; out = 0; }
      else if (pBJ && dBJ) { r = 'push'; out = hd.bet; }
      else if (d > 21 || t > d) { r = 'win'; out = hd.bet * 2; }
      else if (t === d) { r = 'push'; out = hd.bet; }
      else { r = 'lose'; out = 0; }
      hd.result = r; hd.out = out; ret += out; staked += hd.bet; lines.push(r);
    }
    const ins = b.ins[id] || 0;
    let insRet = 0;
    if (ins) { staked += ins; if (dBJ) insRet = ins * 3; ret += insRet; }
    b.bank[id] = bjBank(b, id) + ret;
    const net = ret - staked;
    res[id] = { staked, ret, net, ins, insRet };
    if (net > (b.best[id] || 0)) b.best[id] = net;
  }
  b.results = res; b.dealerBJ = dBJ;
  b.stage = 'res'; b.turn = null; b.endsAt = Date.now() + BJ_RES_MS;
  if (!connectedPlayers(room).some(p => bjBank(b, p.id) >= BJ_MIN)) return bjEnd(room);
  bjLater(room, BJ_RES_MS, () => { b.stage = 'bet'; b.endsAt = null; });
}
function bjEnd(room) {
  const b = room.bj;
  if (!b) return;
  bjClearTimer(room);
  // tour pas fini : les mises sont rendues
  if (['deal', 'insure', 'play', 'dealer'].includes(b.stage)) for (const id of b.seats) { b.bank[id] = bjBank(b, id) + b.hands[id].reduce((a, hd) => a + hd.bet, 0) + (b.ins[id] || 0); }
  b.stage = 'end'; b.endsAt = null;
  b.ranking = Object.keys(b.bank).filter(id => room.players.has(id)).map(id => ({ id, bank: b.bank[id], best: b.best[id] || 0 }))
    .sort((x, y) => y.bank - x.bank || y.best - x.best);
  b.ranking.slice(0, 3).forEach((x, i) => { if (x.bank > 0 || i === 0) b.scores.set(x.id, [3, 2, 1][i]); });
  room.phase = 'final';
}
function bjState(room) {
  const b = room.bj;
  const base = { set: room.bjSet, start: BJ_START, min: BJ_MIN, max: BJ_MAX, decks: BJ_DECKS };
  if (!b) return base;
  const hand = hd => { const tt = bjTotal(hd.cards); return { cards: hd.cards, bet: hd.bet, done: hd.done, split: hd.split, doubled: hd.doubled, t: tt.t, soft: tt.soft, bj: bjIsBJ(hd.cards, hd.split), result: hd.result || null, out: hd.out || 0 }; };
  const dc = b.dealer.hidden ? [b.dealer.cards[0], '??'].slice(0, b.dealer.cards.length) : b.dealer.cards;
  const dt = bjTotal(b.dealer.hidden ? b.dealer.cards.slice(0, 1) : b.dealer.cards);
  return { ...base, bank: b.bank, bets: b.bets, readyIds: [...b.ready], stage: b.stage, endsAt: b.endsAt, round: b.round, seats: b.seats,
    hands: Object.fromEntries(Object.entries(b.hands).map(([id, hs]) => [id, hs.map(hand)])),
    dealer: { cards: dc, hidden: b.dealer.hidden, t: dt.t, soft: dt.soft, bj: !b.dealer.hidden && bjIsBJ(b.dealer.cards) },
    turn: b.turn && b.turn.i >= 0 ? { pid: b.seats[b.turn.i], h: b.turn.h } : null, ins: b.ins, results: b.results,
    shoe: { left: b.shoe.length - b.pos, total: b.shoe.length, cut: b.shoe.length - b.cut, shuffled: b.shuffled },
    lastBet: b.lastBet, best: b.best, ranking: b.ranking, scores: Object.fromEntries(b.scores), dealerBJ: !!b.dealerBJ && !b.dealer.hidden };
}
// une action du joueur sur sa main en cours ; renvoie une erreur ou null
function bjAct(room, pid, move) {
  const b = room.bj;
  if (b.stage !== 'play' || !b.turn || b.seats[b.turn.i] !== pid) return 'Ce n\'est pas ton tour.';
  const hands = b.hands[pid], hd = hands[b.turn.h];
  const two = hd.cards.length === 2;
  if (move === 'hit') {
    hd.cards.push(bjDraw(b));
    if (bjTotal(hd.cards).t >= 21) hd.done = true;
  } else if (move === 'stand') hd.done = true;
  else if (move === 'double') {
    if (!two) return 'On ne peut doubler que sur les deux premières cartes.';
    if (bjBank(b, pid) < hd.bet) return 'Pas assez d\'argent pour doubler.';
    b.bank[pid] -= hd.bet; hd.bet *= 2; hd.doubled = true;
    hd.cards.push(bjDraw(b)); hd.done = true;
  } else if (move === 'split') {
    if (!two || bjVal(hd.cards[0]) !== bjVal(hd.cards[1])) return 'On ne sépare que deux cartes de même valeur.';
    if (hands.length >= 4) return '4 mains maximum.';
    if (hd.splitAces) return 'On ne resépare pas les as.';
    if (bjBank(b, pid) < hd.bet) return 'Pas assez d\'argent pour séparer.';
    b.bank[pid] -= hd.bet;
    const aces = hd.cards[0].startsWith('A');
    const nh = { cards: [hd.cards.pop()], bet: hd.bet, done: false, split: true, doubled: false, splitAces: aces };
    hd.split = true; hd.splitAces = aces;
    hands.splice(b.turn.h + 1, 0, nh);
    hd.cards.push(bjDraw(b));
    if (aces || bjTotal(hd.cards).t >= 21) hd.done = true;
  } else return 'Action inconnue.';
  if (hd.done) bjNext(room);
  else { b.endsAt = Date.now() + BJ_TURN_MS; bjLater(room, BJ_TURN_MS, () => { const c = bjCur(b); if (c) c.done = true; bjNext(room); }); }
  return null;
}

// ---------- Agents Secrets ----------
// Modes : 'equipes' (rouge contre bleu), 'fantome' (une équipe contre le site), 'duo' (2 joueurs, deux cartes croisées)
const CN_TEAM = { r: 'rouge', b: 'bleue' };
const CN_DUO_TOKENS = 9;
function cnMode(room, n) {
  const m = room.cnSet.mode;
  if (m !== 'auto') return m;
  return n <= 2 ? 'duo' : n === 3 ? 'fantome' : 'equipes';
}
function cnNeed(n) { return Math.floor(n / 2) + 1; } // majorité stricte
function cnStart(room) {
  const online = connectedPlayers(room);
  const mode = cnMode(room, online.length);
  if (mode === 'duo' && online.length !== 2) return 'Le mode duo se joue à exactement 2.';
  if (mode === 'fantome' && online.length < 2) return 'Il faut au moins 2 joueurs.';
  if (mode === 'equipes' && online.length < 4) return 'Il faut au moins 4 joueurs pour jouer en équipes (sinon : mode fantôme ou duo).';
  const words = shuffle(CN_WORDS).slice(0, 25);
  const cn = { mode, words, log: [], winner: null, reason: null, votes: new Map(), clue: null, scores: new Map(), turns: 0 };
  if (mode === 'duo') {
    const [a, b] = shuffle(online.map(p => p.id));
    const idx = shuffle([...Array(25).keys()]);
    const shared = idx.slice(0, 3), onlyA = idx.slice(3, 9), onlyB = idx.slice(9, 15), xx = idx[15], xA = idx[16], xB = idx[17];
    const kA = Array(25).fill('n'), kB = Array(25).fill('n');
    for (const i of [...shared, ...onlyA]) kA[i] = 'g';
    for (const i of [...shared, ...onlyB]) kB[i] = 'g';
    kA[xx] = 'x'; kB[xx] = 'x';
    kA[onlyB[0]] = 'x';      // un assassin de A est un mot à trouver pour B
    kB[onlyA[0]] = 'x';      // et inversement
    kA[xA] = 'x';            // un assassin de A, neutre pour B
    kB[xB] = 'x';            // un assassin de B, neutre pour A
    Object.assign(cn, { sides: { A: a, B: b }, keys: { A: kA, B: kB }, found: Array(25).fill(false), neutral: { A: [], B: [] },
      tokens: CN_DUO_TOKENS, giver: 'A', step: 'clue', total: new Set([...shared, ...onlyA, ...onlyB]).size });
  } else {
    const teams = {};
    if (mode === 'fantome') for (const p of online) teams[p.id] = 'r';
    else {
      for (const p of online) if (room.cnTeams[p.id]) teams[p.id] = room.cnTeams[p.id];
      for (const p of shuffle(online.filter(p => !teams[p.id]))) {
        const nr = Object.values(teams).filter(t => t === 'r').length, nb = Object.values(teams).filter(t => t === 'b').length;
        teams[p.id] = nr <= nb ? 'r' : 'b';
      }
      // au moins 2 par équipe
      for (const [from, to] of [['r', 'b'], ['b', 'r']]) {
        while (Object.values(teams).filter(t => t === to).length < 2 && Object.values(teams).filter(t => t === from).length > 2) {
          const mv = Object.keys(teams).find(id => teams[id] === from && id !== room.cnCaps[from]);
          teams[mv] = to;
        }
      }
      if (['r', 'b'].some(t => Object.values(teams).filter(x => x === t).length < 2)) return 'Il faut au moins 2 joueurs par équipe.';
    }
    room.cnTeams = { ...room.cnTeams, ...teams };
    const caps = {};
    for (const t of mode === 'fantome' ? ['r'] : ['r', 'b']) {
      const members = Object.keys(teams).filter(id => teams[id] === t);
      caps[t] = members.includes(room.cnCaps[t]) ? room.cnCaps[t] : members[crypto.randomInt(members.length)];
    }
    room.cnCaps = { ...room.cnCaps, ...caps };
    const first = mode === 'fantome' ? 'r' : (crypto.randomInt(2) ? 'r' : 'b');
    const second = first === 'r' ? 'b' : 'r';
    const key = shuffle([...Array(9).fill(first), ...Array(8).fill(second), ...Array(7).fill('n'), 'x']);
    Object.assign(cn, { teams, caps, key, revealed: Array(25).fill(null), turn: first, step: 'clue' });
  }
  room.cn = cn;
  room.round = 1;
  room.phase = 'cnplay';
  return null;
}
const cnLeft = (cn, t) => cn.key.filter((c, i) => c === t && !cn.revealed[i]).length;
// qui devine en ce moment (joueurs en ligne)
function cnGuessers(room) {
  const cn = room.cn;
  if (cn.mode === 'duo') return [cn.giver === 'A' ? cn.sides.B : cn.sides.A].filter(id => room.players.has(id));
  return Object.keys(cn.teams).filter(id => cn.teams[id] === cn.turn && id !== cn.caps[cn.turn] && room.players.has(id) && isConnected(room.players.get(id)));
}
function cnGiver(room) { const cn = room.cn; return cn.mode === 'duo' ? cn.sides[cn.giver] : cn.caps[cn.turn]; }
function cnCanPick(cn, i) {
  if (cn.mode === 'duo') return !cn.found[i] && !cn.neutral[cn.giver].includes(i);
  return !cn.revealed[i];
}
function cnEnd(room, winner, reason) {
  const cn = room.cn;
  cn.winner = winner; cn.reason = reason; cn.clue = null; cn.votes = new Map();
  const winners = cn.mode === 'duo' ? (winner === 'coop' ? Object.values(cn.sides) : [])
    : cn.mode === 'fantome' ? (winner === 'r' ? Object.keys(cn.teams) : [])
    : Object.keys(cn.teams).filter(id => cn.teams[id] === winner);
  for (const id of winners) cn.scores.set(id, (cn.scores.get(id) || 0) + 1);
  room.phase = 'final';
}
function cnEndTurn(room) {
  const cn = room.cn;
  cn.clue = null; cn.votes = new Map(); cn.step = 'clue'; cn.turns += 1;
  if (cn.mode === 'duo') {
    cn.tokens -= 1;
    if (cn.tokens <= 0) return cnEnd(room, 'lose', 'Plus de tours : la mission a échoué.');
    cn.giver = cn.giver === 'A' ? 'B' : 'A';
    // si l'un n'a plus de mots à faire deviner, l'autre donne tous les indices
    const remains = s => cn.keys[s].some((c, i) => c === 'g' && !cn.found[i]);
    if (!remains(cn.giver)) cn.giver = cn.giver === 'A' ? 'B' : 'A';
    return;
  }
  if (cn.mode === 'fantome') {
    // l'adversaire fantôme démasque un de ses agents à chaque tour
    const ghost = cn.key.map((c, i) => c === 'b' && !cn.revealed[i] ? i : -1).filter(i => i >= 0);
    if (ghost.length) {
      const g = ghost[crypto.randomInt(ghost.length)];
      cn.revealed[g] = 'b';
      cn.log.push({ ghost: true, word: cn.words[g] });
      if (cnLeft(cn, 'b') === 0) return cnEnd(room, 'b', 'Le fantôme a retrouvé tous ses agents avant vous.');
    }
    return;
  }
  cn.turn = cn.turn === 'r' ? 'b' : 'r';
}
function cnReveal(room, i) {
  const cn = room.cn;
  const entry = cn.log[cn.log.length - 1];
  if (cn.mode === 'duo') {
    const col = cn.keys[cn.giver][i];
    entry.picks.push({ word: cn.words[i], col });
    if (col === 'x') return cnEnd(room, 'lose', `« ${cn.words[i]} » était un assassin.`);
    if (col === 'g') {
      cn.found[i] = true;
      if (cn.found.filter(Boolean).length >= cn.total) return cnEnd(room, 'coop', 'Tous les agents ont été retrouvés !');
      cn.votes = new Map();
      return;
    }
    cn.neutral[cn.giver].push(i);
    return cnEndTurn(room);
  }
  const col = cn.key[i];
  cn.revealed[i] = col;
  entry.picks.push({ word: cn.words[i], col });
  cn.votes = new Map();
  if (col === 'x') return cnEnd(room, cn.mode === 'fantome' ? 'b' : (cn.turn === 'r' ? 'b' : 'r'),
    cn.mode === 'fantome' ? `Vous avez touché l'assassin (« ${cn.words[i]} »).` : `L'équipe ${CN_TEAM[cn.turn]} a touché l'assassin (« ${cn.words[i]} »).`);
  if (col === 'r' && cnLeft(cn, 'r') === 0) return cnEnd(room, 'r', cn.mode === 'fantome' ? 'Tous vos agents sont retrouvés !' : "L'équipe rouge a retrouvé tous ses agents.");
  if (col === 'b' && cnLeft(cn, 'b') === 0) return cnEnd(room, 'b', cn.mode === 'fantome' ? 'Le fantôme a retrouvé tous ses agents avant vous.' : "L'équipe bleue a retrouvé tous ses agents.");
  if (col !== cn.turn) return cnEndTurn(room);
  cn.clue.left -= 1;
  if (cn.clue.left <= 0) return cnEndTurn(room);
}
function cnCheck(room) {
  const cn = room.cn;
  if (!cn || room.phase !== 'cnplay' || cn.step !== 'guess') return;
  const g = cnGuessers(room);
  if (!g.length) return;
  const need = cnNeed(g.length);
  const tally = {};
  for (const id of g) { const v = cn.votes.get(id); if (v !== undefined) tally[v] = (tally[v] || 0) + 1; }
  const win = Object.entries(tally).find(([, n]) => n >= need);
  if (!win) return;
  if (win[0] === 'pass') { cn.log[cn.log.length - 1].stopped = true; return cnEndTurn(room); }
  cnReveal(room, Number(win[0]));
}
function cnClueOk(cn, word) {
  const w = norm(word);
  if (!w) return 'Indice vide.';
  if (/\s/.test(String(word).trim())) return 'Un seul mot pour l\'indice.';
  for (let i = 0; i < 25; i++) {
    const done = cn.mode === 'duo' ? cn.found[i] : cn.revealed[i];
    if (done) continue;
    const x = norm(cn.words[i]);
    if (w === x || (w.length >= 4 && x.includes(w)) || (x.length >= 4 && w.includes(x))) return `Interdit : l'indice ressemble à « ${cn.words[i]} », qui est sur la grille.`;
  }
  return null;
}
function cnState(room) {
  const cn = room.cn;
  const base = { set: room.cnSet, teams: room.cnTeams, caps: room.cnCaps };
  if (!cn) return base;
  const fin = room.phase === 'final';
  const votes = {};
  for (const [id, v] of cn.votes) (votes[v] = votes[v] || []).push(id);
  const g = room.phase === 'cnplay' ? cnGuessers(room) : [];
  const st = { ...base, mode: cn.mode, words: cn.words, log: cn.log, step: cn.step, clue: cn.clue, votes, need: g.length ? cnNeed(g.length) : 0,
    guessers: g, giver: room.phase === 'cnplay' ? cnGiver(room) : null, winner: cn.winner, reason: cn.reason, scores: Object.fromEntries(cn.scores) };
  if (cn.mode === 'duo') {
    Object.assign(st, { sides: cn.sides, found: cn.found, neutral: cn.neutral, tokens: cn.tokens, giverSide: cn.giver, total: cn.total, foundCount: cn.found.filter(Boolean).length });
    if (fin) st.keys = cn.keys;
  } else {
    Object.assign(st, { gteams: cn.teams, gcaps: cn.caps, turn: cn.turn, revealed: cn.revealed, left: { r: cnLeft(cn, 'r'), b: cnLeft(cn, 'b') } });
    if (fin) st.key = cn.key;
  }
  return st;
}
// carte secrète : seulement pour les capitaines (et chacun la sienne en duo)
function cnPrivate(room, pid) {
  const cn = room.cn;
  if (!cn) return null;
  if (cn.mode === 'duo') {
    const side = cn.sides.A === pid ? 'A' : cn.sides.B === pid ? 'B' : null;
    return side ? { side, key: cn.keys[side] } : null;
  }
  const team = cn.teams[pid] || null;
  const captain = !!team && cn.caps[team] === pid;
  return { team, captain, key: captain ? cn.key : null };
}

// ---------- Révisions en groupe (Fini les bêtises) ----------
function rvClearTimer(room) { const r = room.rv; if (r && r.timer) { clearTimeout(r.timer); r.timer = null; } }
function rvStart(room) {
  rvClearTimer(room);
  if (!room.rvSeen) room.rvSeen = {};
  const subjSeen = room.rvSeen[room.rvSet.subject] || [];
  const quiz = RevEngine.buildQuiz(REV_SUBJECTS, { ...room.rvSet, seen: subjSeen });
  room.rvSeen[room.rvSet.subject] = RevEngine.markSeen(subjSeen, quiz);
  room.rv = { quiz, i: -1, answers: new Map(), drafts: new Map(), scores: new Map(), stats: new Map(), endsAt: null, timer: null, picks: null };
  room.round = 0;
  rvNext(room);
}
function rvNext(room) {
  const r = room.rv;
  rvClearTimer(room);
  r.i += 1;
  if (r.i >= r.quiz.length) { room.phase = 'final'; r.endsAt = null; return; }
  r.answers = new Map(); r.drafts = new Map(); r.picks = null; r.go = new Set();
  room.round = r.i + 1;
  room.phase = 'rvq';
  if (room.rvSet.timer) {
    r.endsAt = Date.now() + room.rvSet.timer * 1000;
    r.timer = setTimeout(() => { if (room.rv === r && room.phase === 'rvq') { rvReveal(room); broadcast(room); } }, room.rvSet.timer * 1000 + 300);
  } else r.endsAt = null;
}
function rvCheck(room) {
  if (!room.rv) return;
  const online = connectedPlayers(room);
  if (room.phase === 'rvq' && online.length && online.every(p => room.rv.answers.has(p.id))) rvReveal(room);
  // après la correction : on passe à la suite quand tout le monde a validé
  else if (room.phase === 'rvr' && online.length && online.every(p => room.rv.go && room.rv.go.has(p.id))) rvNext(room);
}
function rvReveal(room) {
  const r = room.rv, q = r.quiz[r.i];
  rvClearTimer(room);
  r.endsAt = null;
  // une réponse cochée mais pas encore validée compte quand même
  for (const [pid, k] of r.drafts || []) if (!r.answers.has(pid)) r.answers.set(pid, k);
  // tous les joueurs présents comptent : pas de réponse = faux
  for (const p of connectedPlayers(room)) if (!r.stats.has(p.id)) r.stats.set(p.id, { ok: 0, n: 0 });
  for (const [pid, st] of r.stats) {
    if (!room.players.has(pid) || (!isConnected(room.players.get(pid)) && !r.answers.has(pid))) continue;
    st.n += 1;
    if (r.answers.get(pid) === q.answer) { st.ok += 1; r.scores.set(pid, (r.scores.get(pid) || 0) + 1); }
  }
  r.picks = Object.fromEntries(r.answers);
  (r.hist || (r.hist = [])).push({ q: r.quiz[r.i], picks: r.picks }); // pour le récap de fin
  room.phase = 'rvr';
  r.go = new Set();
}
function rvPublicQ(q) { if (!q) return null; const { answer, explain, fiche, ...rest } = q; return rest; }
function rvState(room) {
  const r = room.rv;
  const base = { catalog: REV_CATALOG, set: room.rvSet };
  if (!r) return base;
  const q = r.quiz[r.i];
  return { ...base, total: r.quiz.length, n: r.i + 1, endsAt: r.endsAt,
    q: room.phase === 'rvq' || room.phase === 'rvr' ? rvPublicQ(q) : null,
    answeredIds: room.phase === 'rvq' ? [...r.answers.keys()] : [],
    reveal: room.phase === 'rvr' ? { answer: q.answer, explain: q.explain, fiche: q.fiche || null, picks: r.picks } : null,
    goIds: room.phase === 'rvr' && r.go ? [...r.go] : [],
    scores: Object.fromEntries(r.scores),
    stats: Object.fromEntries(r.stats) };
}
function rvResults(room) {
  const r = room.rv;
  if (!r) return { rows: [] };
  const rows = [...r.stats.entries()].map(([pid, st]) => ({ id: pid, name: room.players.get(pid)?.name || room.names.get(pid) || '???',
    pts: r.scores.get(pid) || 0, ok: st.ok, n: st.n, pct: st.n ? Math.round((st.ok / st.n) * 100) : 0 }))
    .sort((a, b) => b.pts - a.pts || b.pct - a.pct);
  return { rows, total: r.quiz.length, asked: Math.min(r.quiz.length, r.i + (room.phase === 'rvq' ? 0 : 1)), set: room.rvSet,
    recap: room.phase === 'final' ? (r.hist || []) : [] };
}

// ---------- Test d'orientation politique ----------
// Réponses : 2 = tout à fait d'accord … -2 = pas du tout d'accord ; score de -100 (gauche) à +100 (droite)
function poLevel(sc) {
  const i = sc <= -60 ? 0 : sc <= -30 ? 1 : sc < -10 ? 2 : sc <= 10 ? 3 : sc < 30 ? 4 : sc < 60 ? 5 : 6;
  return POLITIQUE.levels[i].label;
}
function poStart(room) {
  const qs = POLITIQUE.themes.flatMap(th => th.items.map(it => ({ theme: th.key, t: it.t, side: it.side })));
  room.po = { qs, answers: new Map() };
  room.round = 1;
  room.phase = 'polq';
}
const poCount = (room, pid) => { const a = room.po.answers.get(pid); return a ? a.filter(x => x !== null).length : 0; };
const poDone = (room, pid) => poCount(room, pid) === room.po.qs.length;
function poCheck(room) {
  if (room.phase !== 'polq' || !room.po) return;
  const online = connectedPlayers(room);
  if (online.length && online.every(p => poDone(room, p.id))) room.phase = 'final';
}
function poResults(room) {
  const P = room.po;
  const themes = POLITIQUE.themes.map(th => ({ key: th.key, label: th.label, emoji: th.emoji }));
  const rows = [];
  for (const [pid, ans] of P.answers) {
    if (!ans.some(x => x !== null)) continue;
    const per = {};
    for (const th of themes) {
      let sum = 0, n = 0;
      P.qs.forEach((q, i) => { if (q.theme === th.key && ans[i] !== null) { sum += ans[i] * (q.side === 'D' ? 1 : -1); n++; } });
      per[th.key] = n ? Math.round((sum / (2 * n)) * 100) : null;
    }
    const vals = Object.values(per).filter(v => v !== null);
    const score = Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
    rows.push({ id: pid, name: room.players.get(pid)?.name || room.names.get(pid) || '???', per, score, level: poLevel(score),
      levels: Object.fromEntries(Object.entries(per).map(([k, v]) => [k, v === null ? null : poLevel(v)])), complete: poCount(room, pid) === P.qs.length });
  }
  rows.sort((a, b) => a.score - b.score);
  // duos : le plus proche et le plus éloigné (distance sur les scores par thème)
  let close = null, far = null;
  for (let i = 0; i < rows.length; i++) for (let j = i + 1; j < rows.length; j++) {
    const ks = themes.map(t => t.key).filter(k => rows[i].per[k] !== null && rows[j].per[k] !== null);
    if (!ks.length) continue;
    const d = Math.sqrt(ks.reduce((a, k) => a + (rows[i].per[k] - rows[j].per[k]) ** 2, 0) / ks.length);
    const pair = { a: rows[i].id, b: rows[j].id, d: Math.round(d) };
    if (!close || d < close.d) close = pair;
    if (!far || d > far.d) far = pair;
  }
  return { themes, rows, levels: POLITIQUE.levels.map(l => l.label), total: P.qs.length, close: rows.length >= 3 ? close : null, far: rows.length >= 3 ? far : null };
}

// ---------- Test de pureté ----------
// « trompé ton ou ta partenaire » → « trompé son ou sa partenaire » / « trompé leur partenaire »
function puThird(t, plural) {
  const r = [
    [/que tu as regretté/g, "qu'on a regretté"], [/comment tu étais arrivé·e/g, 'comment on était arrivé'], [/dont tu ne connaissais/g, "dont on ne connaissait"],
    [/plus âgé que toi/g, plural ? "plus âgé qu'eux" : 'plus âgé que soi'], [/\bt'(?=[aeéiouyh])/g, "s'"], [/que tu savais/g, "qu'on savait"], [/ce que tu voulais/g, "ce qu'on voulait"],
    [/qu'on t'avait/g, plural ? "qu'on leur avait" : "qu'on lui avait"],
    [/\bton ou ta\b/g, plural ? 'leur' : 'son ou sa'],
    [/\btoi-même\b/g, plural ? 'eux-mêmes' : 'soi-même'], [/\bchez toi\b/g, plural ? 'chez eux' : 'chez soi'], [/\btoi\b/g, plural ? 'eux' : 'soi'],
    [/\bton\b/g, plural ? 'leur' : 'son'], [/\bta\b/g, plural ? 'leur' : 'sa'], [/\btes\b/g, plural ? 'leurs' : 'ses'],
    [/\bte (?=\w)/g, 'se '],
  ];
  return r.reduce((x, [re, by]) => x.replace(re, by), t);
}
function puStart(room) {
  const cats = PURETE.filter(c => !c.adult || room.puAdult);
  const qs = cats.flatMap(c => c.questions.map(q => ({ cat: c.key, t: q.t, w: q.w }))); // groupées par catégorie, dans l'ordre
  room.pu = { cats: cats.map(c => c.key), qs, answers: new Map() };
  room.round = 1;
  room.phase = 'pq';
}
const puCount = (room, pid) => { const a = room.pu.answers.get(pid); return a ? a.filter(x => x !== null).length : 0; };
const puDone = (room, pid) => puCount(room, pid) === room.pu.qs.length;
function puCheck(room) {
  if (room.phase !== 'pq' || !room.pu) return;
  const online = connectedPlayers(room);
  if (online.length && online.every(p => puDone(room, p.id))) room.phase = 'final';
}
function puResults(room) {
  const P = room.pu;
  const cats = P.cats.map(k => { const c = PURETE.find(x => x.key === k); return { key: k, label: c.label, emoji: c.emoji }; });
  const rows = [];
  for (const [pid, ans] of P.answers) {
    if (!ans.some(x => x !== null)) continue;
    const per = {};
    for (const k of P.cats) {
      let tot = 0, yes = 0;
      P.qs.forEach((q, i) => { if (q.cat === k && ans[i] !== null) { tot += q.w; if (ans[i]) yes += q.w; } });
      per[k] = tot ? Math.round(100 * (1 - yes / tot)) : null;
    }
    const vals = Object.values(per).filter(v => v !== null);
    rows.push({ id: pid, name: room.players.get(pid)?.name || room.names.get(pid) || '???', per,
      score: Math.round(vals.reduce((a, b) => a + b, 0) / vals.length), complete: puCount(room, pid) === P.qs.length });
  }
  rows.sort((a, b) => b.score - a.score);
  // stats anonymes : « X sur N ont déjà… »
  const stats = shuffle(P.qs.map((q, i) => {
    const r = [...P.answers.values()].filter(a => a[i] !== null && a[i] !== undefined);
    const yes = r.filter(a => a[i]).length;
    return { t: puThird(q.t, yes > 1), cat: q.cat, yes, n: r.length };
  }).filter(x => x.n >= 3 && x.yes > 0)).slice(0, 8).sort((a, b) => b.yes / b.n - a.yes / a.n);
  return { cats, rows, stats, total: P.qs.length };
}

// ---------- Le Mème ----------
const MM_CAPTION_S = 90;
const MM_VOTE_S = 45;
const MM_POINTS = [5, 3, 1];          // 1er, 2e, 3e
const MM_MAX_UPLOADS = 3;             // par joueur
const MM_MAX_BYTES = 900 * 1024;      // par photo (le navigateur la réduit avant l'envoi)
let mmSeq = 0;

// Mèmes connus : liste publique d'Imgflip (modèles de mèmes populaires), rechargée toutes les 12 h
let famousMemes = [];
let famousLoading = null;
function loadFamous() {
  if (famousLoading) return famousLoading;
  famousLoading = new Promise(resolve => {
    const req = https.get('https://api.imgflip.com/get_memes', { headers: { 'User-Agent': 'le-cours-est-boring' }, timeout: 8000 }, res => {
      let s = ''; res.setEncoding('utf8');
      res.on('data', c => (s += c));
      res.on('end', () => {
        try {
          const list = JSON.parse(s)?.data?.memes || [];
          const ok = list.filter(m => /^https:\/\/i\.imgflip\.com\//.test(m.url)).map(m => ({ url: m.url, name: String(m.name || '').slice(0, 80), w: m.width, h: m.height }));
          if (ok.length) famousMemes = ok;
        } catch {}
        resolve();
      });
    });
    req.on('timeout', () => req.destroy());
    req.on('error', () => resolve());
  }).finally(() => { famousLoading = null; });
  return famousLoading;
}
loadFamous();
setInterval(loadFamous, 12 * 3600 * 1000).unref();

function mmClearTimer(room) { const m = room.mm; if (m && m.timer) { clearTimeout(m.timer); m.timer = null; } }
function mmTimer(room, seconds, fn) {
  const m = room.mm;
  mmClearTimer(room);
  m.endsAt = Date.now() + seconds * 1000;
  m.timer = setTimeout(() => { if (room.mm === m) { fn(); broadcast(room); } }, seconds * 1000 + 300);
}

function mmStart(room) {
  mmClearTimer(room);
  room.mm = { uploads: [], ready: new Set(), deck: [], current: null, caps: new Map(), list: [], votes: new Map(), scores: new Map(), history: [], total: 0, endsAt: null, timer: null, result: null, error: null };
  room.round = 0;
  room.phase = 'mmup';
  if (!famousMemes.length) loadFamous().then(() => broadcast(room));
}

function mmBegin(room) {
  const m = room.mm;
  const mine = shuffle(m.uploads.map(u => ({ kind: 'up', id: u.id, pid: u.pid })));
  let deck = mine;
  if (room.mmFamous || !mine.length) {
    const want = Math.max(0, room.mmRounds - mine.length);
    const famous = shuffle(famousMemes).slice(0, want).map(f => ({ kind: 'web', url: f.url, name: f.name }));
    deck = shuffle([...mine, ...famous]);
  }
  if (!deck.length) { m.error = "Impossible de charger les mèmes connus pour l'instant. Ajoutez vos propres photos pour jouer."; return; }
  m.error = null;
  m.deck = deck; m.total = deck.length; room.round = 0;
  mmNext(room);
}

function mmNext(room) {
  const m = room.mm;
  mmClearTimer(room);
  if (!m.deck.length) { room.phase = 'final'; m.current = null; m.endsAt = null; return; }
  m.current = m.deck.pop();
  m.caps = new Map(); m.list = []; m.votes = new Map(); m.result = null;
  room.round += 1;
  room.phase = 'mmcap';
  mmTimer(room, MM_CAPTION_S, () => mmToVote(room));
}

function mmToVote(room) {
  const m = room.mm;
  if (room.phase !== 'mmcap') return;
  m.list = shuffle([...m.caps.entries()].map(([pid, text]) => ({ id: ++mmSeq, pid, text })));
  if (m.list.length < 2) return mmReveal(room);
  room.phase = 'mmvote';
  mmTimer(room, MM_VOTE_S, () => mmReveal(room));
}

const mmVoters = room => connectedPlayers(room).filter(p => room.mm.list.some(a => a.pid !== p.id));

function mmCheck(room) {
  const m = room.mm; if (!m) return;
  const online = connectedPlayers(room);
  if (room.phase === 'mmup') {
    if (online.length >= 3 && online.every(p => m.ready.has(p.id))) mmBegin(room);
  } else if (room.phase === 'mmcap') {
    if (online.length && online.every(p => m.caps.has(p.id))) mmToVote(room);
  } else if (room.phase === 'mmvote') {
    const v = mmVoters(room);
    if (!v.length || v.every(p => m.votes.has(p.id))) mmReveal(room);
  }
}

// Classement de la manche : 5 / 3 / 1 points pour le podium (ex æquo = même place), il faut au moins 1 vote
function mmReveal(room) {
  const m = room.mm;
  if (room.phase === 'mmres') return;
  mmClearTimer(room);
  m.endsAt = null;
  const counts = {};
  for (const id of m.votes.values()) counts[id] = (counts[id] || 0) + 1;
  const ranked = m.list.filter(a => counts[a.id]).sort((a, b) => counts[b.id] - counts[a.id]);
  const places = {}, gains = {};
  ranked.forEach((a, i) => {
    const place = i && counts[ranked[i - 1].id] === counts[a.id] ? places[ranked[i - 1].id] : i + 1;
    places[a.id] = place;
    const pts = MM_POINTS[place - 1] || 0;
    if (pts) { gains[a.pid] = (gains[a.pid] || 0) + pts; m.scores.set(a.pid, (m.scores.get(a.pid) || 0) + pts); }
  });
  m.result = { counts, places, gains };
  const best = ranked.filter(a => places[a.id] === 1);
  m.history.push({ image: mmImage(room, m.current), best: best.map(a => ({ pid: a.pid, text: a.text, votes: counts[a.id] })) });
  room.phase = 'mmres';
}

function mmImage(room, c) {
  if (!c) return null;
  if (c.kind === 'up') return { src: `/api/rooms/${room.code}/img/${c.id}`, by: c.pid };
  return { src: c.url, name: c.name };
}

function mmState(room) {
  const m = room.mm;
  if (!m) return { rounds: room.mmRounds, famous: room.mmFamous, famousCount: famousMemes.length };
  const reveal = room.phase === 'mmres';
  return {
    rounds: room.mmRounds, famous: room.mmFamous, famousCount: famousMemes.length,
    error: m.error,
    uploadCount: m.uploads.length,
    uploaders: [...new Set(m.uploads.map(u => u.pid))],
    readyIds: [...m.ready],
    image: room.phase === 'mmup' ? null : (() => { const i = mmImage(room, m.current); if (i && !reveal) delete i.by; return i; })(),
    capIds: room.phase === 'mmcap' ? [...m.caps.keys()] : [],
    capCount: m.caps.size,
    list: room.phase === 'mmvote' || reveal ? m.list.map(a => ({ id: a.id, text: a.text, pid: reveal ? a.pid : null })) : null,
    votedIds: room.phase === 'mmvote' ? [...m.votes.keys()] : [],
    voterCount: room.phase === 'mmvote' ? mmVoters(room).length : 0,
    votes: reveal ? Object.fromEntries(m.votes) : null,
    result: reveal ? m.result : null,
    endsAt: m.endsAt,
    scores: Object.fromEntries(m.scores),
    remaining: m.deck.length,
    total: m.total,
    points: MM_POINTS,
  };
}

function mmPrivate(room, pid) {
  const m = room.mm;
  if (!m) return null;
  const mine = m.list.find(a => a.pid === pid);
  return {
    myUploads: room.phase === 'mmup' ? m.uploads.filter(u => u.pid === pid).map(u => ({ id: u.id, src: `/api/rooms/${room.code}/img/${u.id}` })) : null,
    myCap: m.caps.get(pid) || null,
    myCapId: mine ? mine.id : null,
    myVote: m.votes.get(pid) || null,
  };
}

// ---------- Mission Secrète ----------
const MS_DRAW_S = 4;
const MS_POINTS = [10, 8, 6, 5, 4];
const MS_MIN_POINTS = 3;
const MS_FIRE = 2;

function msClearTimer(room) { const m = room.ms; if (m && m.timer) { clearTimeout(m.timer); m.timer = null; } }

function msStart(room) {
  msClearTimer(room);
  room.ms = { defis: new Map(), missions: [], drawn: 0, startAt: null, timer: null, nextDrawAt: null };
  room.round = 1;
  room.phase = 'mwrite';
}

function msCheckWrite(room) {
  const m = room.ms;
  if (room.phase !== 'mwrite') return;
  const online = connectedPlayers(room);
  if (online.length >= 3 && online.every(p => m.defis.has(p.id))) msAssign(room);
}

// Attribution : personne ne reçoit son propre défi
function msAssign(room) {
  const m = room.ms;
  const players = shuffle(connectedPlayers(room).map(p => p.id));
  const pool = players.map(id => m.defis.has(id) ? { text: m.defis.get(id), authorId: id } : null);
  const spare = shuffle(DEFIS);
  for (let i = 0; i < pool.length; i++) if (!pool[i]) pool[i] = { text: spare.pop(), authorId: null };
  let order = players.map((_, i) => i), tries = 0;
  do { order = shuffle(order); tries++; }
  while (tries < 200 && order.some((d, i) => pool[d].authorId === players[i]));
  m.missions = players.map((pid, i) => ({
    pid, text: pool[order[i]].text, authorId: pool[order[i]].authorId,
    status: 'en-cours', claimAt: null, yes: new Set(), no: new Set(), fire: new Set(), doneAt: null, rank: null, fails: 0,
  }));
  m.drawn = 0;
  room.phase = 'mdraw';
  msDrawTick(room);
}

function msDrawTick(room) {
  const m = room.ms;
  msClearTimer(room);
  if (m.drawn >= m.missions.length) { m.nextDrawAt = null; return; }
  m.nextDrawAt = Date.now() + MS_DRAW_S * 1000;
  m.timer = setTimeout(() => {
    if (room.ms !== m || room.phase !== 'mdraw') return;
    m.drawn += 1;
    msDrawTick(room);
    broadcast(room);
  }, MS_DRAW_S * 1000);
}

function msStartPlay(room) {
  const m = room.ms;
  msClearTimer(room);
  m.drawn = m.missions.length;
  m.startAt = Date.now();
  room.phase = 'mplay';
}

function msNeeded(room, mission) {
  const others = connectedPlayers(room).filter(p => p.id !== mission.pid).length;
  return Math.max(1, Math.ceil(others / 2));
}

function msEvaluate(room) {
  const m = room.ms;
  if (!m || room.phase !== 'mplay') return;
  for (const x of m.missions) {
    if (x.status !== 'pending') continue;
    const others = connectedPlayers(room).filter(p => p.id !== x.pid).length;
    const need = msNeeded(room, x);
    const yes = [...x.yes].filter(id => room.players.has(id)).length;
    const no = [...x.no].filter(id => room.players.has(id)).length;
    if (yes >= need) {
      x.status = 'done';
      x.doneAt = x.claimAt;
      x.rank = m.missions.filter(y => y.status === 'done').length;
    } else if (no > others - need) {
      x.status = 'en-cours'; x.fails += 1; x.claimAt = null; x.yes.clear(); x.no.clear(); x.fire.clear();
    }
  }
}

function msPoints(x) {
  if (x.status !== 'done') return { speed: 0, fire: 0, total: 0 };
  const speed = MS_POINTS[x.rank - 1] ?? MS_MIN_POINTS;
  const fire = x.fire.size * MS_FIRE;
  return { speed, fire, total: speed + fire };
}

function msScores(room) {
  const s = {};
  for (const x of room.ms.missions) s[x.pid] = (s[x.pid] || 0) + msPoints(x).total;
  return s;
}

function msState(room) {
  const m = room.ms;
  if (!m) return null;
  const end = room.phase === 'final';
  const visible = room.phase === 'mdraw' ? m.missions.slice(0, m.drawn) : room.phase === 'mwrite' ? [] : m.missions;
  return {
    writtenIds: [...m.defis.keys()],
    total: m.missions.length,
    drawn: m.drawn,
    order: room.phase === 'mwrite' ? [] : m.missions.map(x => x.pid), // qui sera tiré, dans l'ordre (sans les défis)
    nextDrawAt: m.nextDrawAt,
    startAt: m.startAt,
    missions: visible.map(x => ({
      pid: x.pid, text: x.text, status: x.status, claimAt: x.claimAt, doneAt: x.doneAt, rank: x.rank, fails: x.fails,
      yesIds: [...x.yes], noIds: [...x.no], fireIds: [...x.fire],
      need: x.status === 'pending' ? msNeeded(room, x) : null,
      points: msPoints(x),
      authorId: end ? x.authorId : null,
      surprise: end ? !x.authorId : null,
    })),
    scores: msScores(room),
    points: { order: MS_POINTS, min: MS_MIN_POINTS, fire: MS_FIRE },
  };
}

function msPrivate(room, pid) {
  const m = room.ms;
  if (!m) return null;
  return { myDefi: m.defis.get(pid) || null };
}

// ---------- Mode test (code DEBUG) : des bots jouent avec toi ----------
const BOT_NAMES = ['Kévin 🤖', 'Jessica 🤖', 'Gérard 🤖'];
let chatSeq = 0;
const pick = arr => arr[crypto.randomInt(arr.length)];
const BOT_TXT = {
  prop: ['finira en prison', 'pleure devant un film Pixar', 'a déjà mangé un truc tombé par terre', 'se fera virer en premier', 'répond « ok » à tout'],
  answer: ['Ma mère, clairement', 'Aucune idée mais ça sent mauvais', 'Le prof de maths', 'Un pigeon avec un couteau', 'Je préfère ne pas répondre', 'Trois fois, et j\'assume'],
  question: ['Ton pire souvenir de soirée ?', 'Le truc le plus gênant dans ton historique ?', 'Qui ici a la pire hygiène ?'],
  clue: ['bizarre', 'classique', 'gênant', 'souvent', 'dangereux', 'célèbre', 'interdit', 'flou', 'ancien', 'louche'],
  guess: ['Hitler', 'Gueule de bois', 'Crématorium', 'Prison'],
  defi: ['Dire « absolument » trois fois en cours', 'Faire tomber sa trousse exprès', 'Lever la main et demander l\'heure', 'Bâiller très fort sans se cacher'],
  caption: ['Moi quand le prof dit « petite interro »', 'Le cerveau à 8 h du matin', 'Quand t\'as pas fait les devoirs', 'POV : t\'as oublié ton chargeur', 'Le groupe WhatsApp à 3 h du matin'],
  dmReply: ['chut, c\'est entre nous 🤫', 'ok deal', 'je te fais confiance… ou pas', 'on s\'allie contre les autres ?', 'pourquoi tu m\'écris en privé 👀', 'je dirai rien'],
  chatReply: ['mdr', 'grave', 'nan mais t\'es sérieux ?', 'je suis un bot, je comprends rien 🤖', 'on joue ou quoi', 'ptdr', 'ok mais qui a voté pour moi ??', 'chut le prof regarde'],
  proc: ['Coupable, ça se voit dans ses yeux.', 'Tout le monde l\'a vu, votre honneur.', 'Je demande la peine maximale.'],
  avocat: ['Objection ! Mon client est innocent.', 'Regardez ce visage, il est incapable de ça.', 'Aucune preuve, votre honneur.'],
  accuse: ['Je n\'ai rien fait, c\'est un complot.', 'C\'est de la diffamation !', 'Je veux parler à mon avocat.'],
};

function addBots(room) {
  room.debug = true;
  for (const name of BOT_NAMES) {
    const b = addPlayer(room, name);
    b.bot = true;
    b.plans = new Set();
    b.chatted = new WeakSet();
    b.conns.add({ write() {}, end() {} }); // toujours « en ligne »
  }
}

// un bot appelle la même API qu'un vrai joueur (mêmes règles et vérifications)
function botPost(room, bot, action, body = {}) {
  return new Promise(resolve => {
    const d = JSON.stringify({ token: bot.token, ...body });
    const r = http.request({ host: '127.0.0.1', port: PORT, path: `/api/rooms/${room.code}/${action}`, method: 'POST',
      headers: { 'content-type': 'application/json', 'content-length': Buffer.byteLength(d) } }, res => {
      let s = ''; res.on('data', c => (s += c)); res.on('end', () => { let j = {}; try { j = JSON.parse(s); } catch {} resolve({ status: res.statusCode, ...j }); });
    });
    r.on('error', () => resolve({ status: 0 }));
    r.end(d);
  });
}

function scheduleBots(room) {
  clearTimeout(room.botTimer);
  room.botTimer = setTimeout(() => runBots(room), 500);
}

function runBots(room) {
  if (!rooms.has(room.code)) return;
  for (const b of room.players.values()) {
    if (!b.bot) continue;
    for (const [key, delay, fn] of botTodo(room, b)) {
      if (b.plans.has(key)) continue;
      b.plans.add(key);
      setTimeout(async () => { try { await fn(); } finally { b.plans.delete(key); } }, delay);
    }
  }
}

// ce que le bot doit faire maintenant : [clé, délai, action]
function botTodo(room, b) {
  const t = [];
  const soon = () => 700 + crypto.randomInt(2300);
  const post = (action, body) => () => botPost(room, b, action, body);
  const others = () => [...room.players.values()].filter(p => p.id !== b.id && isConnected(p));
  const ph = room.phase;
  if (room.game === 'tu-preferes' && ph === 'question' && !room.votes.has(b.id)) t.push(['tp', soon(), post('vote', { choice: pick(['a', 'b']) })]);
  const q = room.q;
  if (room.game === 'qui-de-nous' && q) {
    if (ph === 'prompts' && !q.ready.has(b.id)) t.push(['qp', soon(), async () => { await botPost(room, b, 'prop-add', { text: pick(BOT_TXT.prop) }); await botPost(room, b, 'ready', { ready: true }); }]);
    if (ph === 'qvote' && !q.votes.has(b.id)) {
      const c = [...room.players.values()].filter(p => p.id !== q.excludedId && isConnected(p));
      if (c.length) t.push(['qv', soon(), post('qvote', { target: pick(c).id })]);
    }
    const c = q.court;
    if (ph === 'qcourt' && c) {
      const role = [c.accusedId, c.procId, c.avocatId].includes(b.id);
      if (c.stage === 'debat' && role && !b.chatted.has(c)) t.push(['cc', soon() + 1500, async () => { b.chatted.add(c); await botPost(room, b, 'court-chat', { text: pick(BOT_TXT[b.id === c.procId ? 'proc' : b.id === c.avocatId ? 'avocat' : 'accuse']) }); }]);
      if (c.stage === 'debat' && c.judgeId === b.id) t.push(['cn', 15000, post('court-next')]);
      if (c.stage === 'vote' && !role && !c.votes.has(b.id)) t.push(['cb', soon(), post('court-ballot', { choice: pick(['coupable', 'innocent']) })]);
    }
  }
  const j = room.j;
  if (room.game === 'meilleure-reponse' && j) {
    if (ph === 'jask' && j.askerId === b.id) t.push(['ja', soon(), post('jquestion', { random: true })]);
    if (ph === 'janswer' && j.askerId !== b.id && !j.answers.has(b.id)) t.push(['jn', soon(), post('janswer', { text: pick(BOT_TXT.answer) })]);
    if (ph === 'jpick' && j.askerId === b.id && j.list.length) t.push(['jp', soon() + 1000, post('jpick', { id: pick(j.list).id })]);
  }
  const im = room.im;
  if (room.game === 'imposteur' && im) {
    if (ph === 'iclue' && imTurnPid(room) === b.id) t.push([`ic${im.clues.length}`, soon(), async () => {
      for (const w of [...BOT_TXT.clue].sort(() => crypto.randomInt(3) - 1).slice(0, 4)) { const r = await botPost(room, b, 'iclue', { text: w }); if (r.ok || r.status !== 400) break; }
    }]);
    if (ph === 'ivote' && !im.votes.has(b.id) && others().length) t.push(['iv', soon(), post('ivote', { target: pick(others()).id })]);
    if (ph === 'iguess' && im.impostorId === b.id) t.push(['ig', soon(), post('iguess', { text: pick(BOT_TXT.guess) })]);
  }
  const ra = room.ra;
  if (room.game === 'reponses' && ra) {
    if (ph === 'aw' && !ra.ready.has(b.id)) t.push(['rw', soon(), async () => { await botPost(room, b, 'ra-add', { text: pick(BOT_TXT.question) }); await botPost(room, b, 'ra-ready', { ready: true }); }]);
    if (ph === 'aa' && !ra.answers.has(b.id)) t.push(['ra', soon(), post('ra-answer', { text: pick(BOT_TXT.answer) })]);
    if (ph === 'av' && !ra.votes.has(b.id)) { const l = ra.list.filter(a => a.pid !== b.id); if (l.length) t.push(['rv', soon(), post('ra-vote', { id: pick(l).id })]); }
  }
  const ms = room.ms;
  if (room.game === 'mission' && ms) {
    if (ph === 'mwrite' && !ms.defis.has(b.id)) t.push(['mw', soon(), post('ms-write', { text: pick(BOT_TXT.defi) })]);
    if (ph === 'mplay') {
      const mine = ms.missions.find(x => x.pid === b.id);
      if (mine && mine.status === 'en-cours') t.push(['mc', 15000 + crypto.randomInt(30000), post('ms-claim')]);
      for (const x of ms.missions) if (x.pid !== b.id && x.status === 'pending' && !x.yes.has(b.id) && !x.no.has(b.id))
        t.push([`mj${x.pid}:${x.claimAt}`, soon(), post('ms-judge', { pid: x.pid, vote: crypto.randomInt(4) ? 'yes' : 'fire' })]);
    }
  }
  const cq = room.cq;
  const bj = room.bj;
  if (room.game === 'blackjack' && bj && ph === 'bjplay') {
    const bank = bj.bank[b.id] === undefined ? BJ_START : bj.bank[b.id];
    if (bj.stage === 'bet' && !bj.bets[b.id] && bank >= BJ_MIN)
      t.push([`bjb${bj.round}`, 2000 + crypto.randomInt(4000), () => { if (room.bj !== bj || bj.stage !== 'bet') return; const a = Math.min(bank, BJ_MAX, pick([5, 10, 10, 25, 25, 50, 100])); return botPost(room, b, 'bj-bet', { amount: a, ready: true }); }]);
    if (bj.stage === 'insure' && bj.seats.includes(b.id) && bj.ins[b.id] === undefined)
      t.push([`bji${bj.round}`, 1500 + crypto.randomInt(2000), () => botPost(room, b, 'bj-ins', { take: false })]);
    if (bj.stage === 'play' && bj.turn && bj.seats[bj.turn.i] === b.id) {
      const hd = bj.hands[b.id][bj.turn.h];
      t.push([`bjp${bj.round}:${bj.turn.h}:${hd.cards.length}`, 1300 + crypto.randomInt(1500), () => {
        if (room.bj !== bj || bj.stage !== 'play' || !bj.turn || bj.seats[bj.turn.i] !== b.id) return;
        const h2 = bj.hands[b.id][bj.turn.h], { t: tot, soft } = bjTotal(h2.cards), up = bjVal(bj.dealer.cards[0]);
        const two = h2.cards.length === 2, money = bj.bank[b.id] >= h2.bet;
        // stratégie de base simplifiée
        let move = 'stand';
        if (two && money && bjVal(h2.cards[0]) === bjVal(h2.cards[1]) && [11, 8].includes(bjVal(h2.cards[0])) && bj.hands[b.id].length < 4 && !h2.splitAces) move = 'split';
        else if (two && money && !soft && (tot === 11 || (tot === 10 && up < 10))) move = 'double';
        else if (soft) move = tot <= 17 ? 'hit' : 'stand';
        else if (tot <= 11) move = 'hit';
        else if (tot <= 16) move = up >= 7 ? 'hit' : 'stand';
        return botPost(room, b, 'bj-act', { move });
      }]);
    }
  }
  const ru = room.ru;
  if (room.game === 'roulette' && ru && ph === 'ruplay' && ru.stage === 'bet' && !(ru.bets[b.id] || []).length && (ru.bank[b.id] ?? RU_START) > 0) {
    t.push([`ru${ru.spins}`, 2500 + crypto.randomInt(5000), () => {
      if (room.ru !== ru || ru.stage !== 'bet') return;
      let money = ru.bank[b.id] ?? RU_START;
      const keys = Object.keys(RU_BETS), simple = ['rouge', 'noir', 'pair', 'impair', 'manque', 'passe', 'd1', 'd2', 'd3', 'c1', 'c2', 'c3'];
      const bets = [];
      for (let i = 0, n = 1 + crypto.randomInt(3); i < n && money > 0; i++) {
        const k = crypto.randomInt(2) ? pick(simple) : pick(keys);
        const a = Math.min(money, RU_BETS[k].max, pick([1, 5, 5, 10, 10, 25, 25, 50, 100]));
        bets.push({ k, a }); money -= a;
      }
      return botPost(room, b, 'ru-bet', { bets, ready: true });
    }]);
  }
  if (room.game === 'conquete' && cq && ph === 'cqplay' && cqAlive(cq).includes(b.id)) {
    for (const from of cq.offers.filter(o => o.to === b.id).map(o => o.from))
      t.push([`cqt${from}:${cq.round}`, 2000 + crypto.randomInt(3000), () => botPost(room, b, 'cq-trade', { to: from, op: crypto.randomInt(10) < 7 ? 'accept' : 'refuse' })]);
  }
  if (room.game === 'conquete' && cq && ph === 'cqplay' && cqAlive(cq).includes(b.id) && !cq.ready.has(b.id)) {
    t.push([`cq${cq.round}`, 2500 + crypto.randomInt(4000), () => {
      if (room.cq !== cq || room.phase !== 'cqplay') return;
      const mine = cqZonesOf(cq, b.id), BZ = cqM(cq).zones;
      const foes = z => BZ[z].nb.filter(n => cq.zones.includes(n) && !cqAlly(cq, cq.owner[n], b.id));
      const border = mine.filter(z => foes(z).length);
      const buy = { soldat: {}, port: [], bateau: {}, fort: [], champ: [], village: [] };
      let coins = cq.coins[b.id] || 0;
      const tr = Object.fromEntries(mine.map(z => [z, cq.troops[z]]));
      const P = CQ_PRICE;
      // de temps en temps : un port (et un bateau) ou un fort
      const coast = mine.filter(z => BZ[z].coast && BZ[z].sea.some(n => cq.zones.includes(n)));
      let port = mine.find(z => cq.ports[z]);
      if (!port && coast.length && coins >= P.port + P.bateau + 4 && crypto.randomInt(3) === 0) { port = pick(coast); buy.port.push(port); buy.bateau[port] = 1; coins -= P.port + P.bateau; }
      const hot = border.filter(z => !cq.forts[z]).sort((x, y) => tr[x] - tr[y]);
      if (hot.length && coins >= P.fort + 6 && crypto.randomInt(5) === 0) { buy.fort.push(hot[0]); coins -= P.fort; }
      // économie : un champ à l'arrière, parfois un village
      const back = mine.filter(z => !border.includes(z));
      const noF = (back.length ? back : mine).filter(z => !cq.fields[z]);
      if (noF.length && coins >= P.champ + 6 && crypto.randomInt(3) === 0) { buy.champ.push(pick(noF)); coins -= P.champ; }
      const noV = mine.filter(z => !cq.villages[z]);
      if (noV.length && coins >= P.village + 8 && crypto.randomInt(4) === 0) { buy.village.push(pick(noV)); coins -= P.village; }
      while (coins >= P.soldat) { const z = pick(border.length ? border : mine); buy.soldat[z] = (buy.soldat[z] || 0) + 1; tr[z] += 1; coins -= P.soldat; }
      const moves = [];
      for (const z of mine) {
        const free = tr[z] - 1;
        if (free < 1) continue;
        const targets = foes(z).sort((x, y) => cq.troops[x] - cq.troops[y]);
        if (targets.length && free >= Math.ceil(cq.troops[targets[0]] * (cq.forts[targets[0]] ? 2.6 : 1.4)) + 1) moves.push({ from: z, to: targets[0], n: free });
        else if (!targets.length) {
          const nb = BZ[z].nb.filter(n => border.includes(n));
          if (nb.length) moves.push({ from: z, to: pick(nb), n: free });
          else if (z === port || (cq.ports[z] && cq.boats[z])) {
            const land = BZ[z].sea.filter(n => cq.zones.includes(n) && !cqAlly(cq, cq.owner[n], b.id) && free >= cq.troops[n] * 1.5 + 1);
            if (land.length && (cq.boats[z] || buy.bateau[z])) moves.push({ from: z, to: land[0], n: Math.min(free, CQ_BOAT * ((cq.boats[z] || 0) + (buy.bateau[z] || 0))), sea: true });
          }
        }
      }
      return botPost(room, b, 'cq-orders', { buy, moves, ready: true });
    }]);
  }
  const cn = room.cn;
  if (room.game === 'codes' && cn && ph === 'cnplay') {
    if (cn.step === 'clue' && cnGiver(room) === b.id) {
      const clues = ['Truc', 'Machin', 'Bidule', 'Chose', 'Robotique', 'Hasard', 'Pixel', 'Algorithme'].filter(w => !cnClueOk(cn, w));
      t.push([`cc${cn.turns}`, 2500 + crypto.randomInt(2500), post('cn-clue', { word: pick(clues), n: 1 + crypto.randomInt(2) })]);
    }
    if (cn.step === 'guess' && cnGuessers(room).includes(b.id) && !cn.votes.has(b.id)) {
      const open = [...Array(25).keys()].filter(i => cnCanPick(cn, i));
      const good = open.filter(i => cn.mode === 'duo' ? cn.keys[cn.giver][i] === 'g' : cn.key[i] === cn.turn);
      const mates = [...cn.votes.values()].filter(v => v !== 'pass');
      let choice;
      if (cn.clue && cn.clue.left === 1 && cn.mode !== 'duo') choice = 'pass';
      else if (mates.length && crypto.randomInt(10) < 7) choice = pick(mates);
      else choice = good.length && crypto.randomInt(10) < 6 ? pick(good) : pick(open);
      t.push([`cv${cn.turns}:${cn.log.length}:${cn.log.length ? cn.log[cn.log.length - 1].picks.length : 0}`, 1800 + crypto.randomInt(3000), post('cn-vote', choice === 'pass' ? { pass: true } : { idx: choice })]);
    }
  }
  if (room.game === 'revision' && room.rv && ph === 'rvq' && !room.rv.answers.has(b.id)) {
    const q = room.rv.quiz[room.rv.i];
    const choice = crypto.randomInt(100) < 65 ? q.answer : crypto.randomInt(q.options.length);
    t.push([`rv${room.rv.i}`, 2000 + crypto.randomInt(5000), post('rv-answer', { choice })]);
  }
  if (room.game === 'revision' && room.rv && ph === 'rvr' && !(room.rv.go && room.rv.go.has(b.id))) t.push([`rvgo${room.rv.i}`, 3000 + crypto.randomInt(5000), post('rv-go', {})]);
  if (room.game === 'politique' && room.po && ph === 'polq' && !poDone(room, b.id)) {
    const lean = [-1, 0, 1][[...room.players.values()].filter(x => x.bot).indexOf(b) % 3];
    t.push(['po', 3000 + crypto.randomInt(5000), post('po-answer', { all: room.po.qs.map(q => Math.max(-2, Math.min(2, Math.round(lean * (q.side === 'D' ? 1.4 : -1.4) + (crypto.randomInt(5) - 2) * 0.8)))) })]);
  }
  if (room.game === 'purete' && room.pu && ph === 'pq' && !puDone(room, b.id))
    t.push(['pu', 3000 + crypto.randomInt(5000), post('pu-answer', { all: room.pu.qs.map(() => crypto.randomInt(100) < 35) })]);
  const mm = room.mm;
  if (room.game === 'meme' && mm) {
    if (ph === 'mmup' && !mm.ready.has(b.id)) t.push(['mu', soon(), post('mm-ready', { ready: true })]);
    if (ph === 'mmcap' && !mm.caps.has(b.id)) t.push(['mc', soon() + 2000, post('mm-cap', { text: pick(BOT_TXT.caption) })]);
    if (ph === 'mmvote' && !mm.votes.has(b.id)) { const l = mm.list.filter(a => a.pid !== b.id); if (l.length) t.push(['mv', soon(), post('mm-vote', { id: pick(l).id })]); }
  }
  return t;
}

// ---------- Classement du groupe (toute la session) ----------
function gameScores(room) {
  switch (room.game) {
    case 'qui-de-nous': return room.q ? Object.fromEntries(room.q.scores) : {};
    case 'mission': return room.ms ? msScores(room) : {};
    case 'meme': return room.mm ? Object.fromEntries(room.mm.scores) : {};
    case 'revision': return room.rv ? Object.fromEntries(room.rv.scores) : {};
    case 'codes': return room.cn ? Object.fromEntries(room.cn.scores) : {};
    case 'conquete': return room.cq ? Object.fromEntries(room.cq.scores) : {};
    case 'roulette': return room.ru ? Object.fromEntries(room.ru.scores) : {};
    case 'blackjack': return room.bj ? Object.fromEntries(room.bj.scores) : {};
    case 'reponses': return room.ra ? Object.fromEntries(room.ra.scores) : {};
    case 'imposteur': return room.im ? Object.fromEntries(room.im.scores) : {};
    case 'meilleure-reponse': return room.j ? Object.fromEntries(room.j.scores) : {};
  }
  return {};
}

// ajoute les points du jeu en cours au classement du groupe (une seule fois par partie)
function bankScores(room) {
  if (room.banked) return;
  room.banked = true;
  const s = gameScores(room);
  const best = Math.max(0, ...Object.values(s));
  if (best <= 0) return;
  room.boardGames += 1;
  for (const [pid, pts] of Object.entries(s)) {
    if (pts <= 0) continue;
    const e = room.board.get(pid) || { pts: 0, wins: 0 };
    e.pts += pts;
    if (pts === best) e.wins += 1;
    room.board.set(pid, e);
  }
}

function boardState(room) {
  const live = room.banked ? {} : gameScores(room);
  const ids = new Set([...room.board.keys(), ...room.players.keys(), ...Object.keys(live).filter(k => live[k] > 0)]);
  const rows = [...ids].map(id => {
    const e = room.board.get(id) || { pts: 0, wins: 0 };
    const l = Math.max(0, live[id] || 0);
    return { id, name: room.players.get(id)?.name || room.names.get(id) || '???', pts: e.pts + l, live: l, wins: e.wins, here: room.players.has(id) };
  }).filter(r => r.here || r.pts > 0).sort((a, b) => b.pts - a.pts || b.wins - a.wins);
  return { games: room.boardGames, rows };
}

// ---------- Résultats finaux ----------
function finalState(room) {
  switch (room.game) {
    case 'tu-preferes': return { rounds: room.history };
    case 'qui-de-nous': return room.q ? { scores: Object.fromEntries(room.q.scores), history: room.q.history || [] } : { scores: {}, history: [] };
    case 'mission': return room.ms ? msState(room) : null;
    case 'meme': return room.mm ? { scores: Object.fromEntries(room.mm.scores), history: room.mm.history } : { scores: {}, history: [] };
    case 'purete': return room.pu ? puResults(room) : { cats: [], rows: [], stats: [], total: 0 };
    case 'politique': return room.po ? poResults(room) : { themes: [], rows: [], levels: [], total: 0 };
    case 'revision': return rvResults(room);
    case 'codes': return room.cn ? cnState(room) : null;
    case 'conquete': return room.cq ? cqState(room) : null;
    case 'roulette': return room.ru ? ruState(room) : null;
    case 'blackjack': return room.bj ? bjState(room) : null;
    case 'reponses': return room.ra ? { scores: Object.fromEntries(room.ra.scores), history: room.ra.history } : { scores: {}, history: [] };
    case 'imposteur': return room.im ? { scores: Object.fromEntries(room.im.scores), history: room.im.history } : { scores: {}, history: [] };
    case 'meilleure-reponse': return room.j ? { scores: Object.fromEntries(room.j.scores), history: room.j.history } : { scores: {}, history: [] };
  }
  return null;
}

function publicState(room) {
  const revealed = room.phase === 'reveal' || room.phase === 'verdict';
  const qdn = room.game === 'qui-de-nous' && room.q;
  let voteMap = room.votes;
  if (qdn) voteMap = room.phase === 'prompts' ? new Map([...room.q.ready].map(id => [id, true])) : room.q.votes;
  if (room.game === 'meilleure-reponse' && room.j) voteMap = room.phase === 'janswer' ? room.j.answers : new Map();
  if (room.game === 'imposteur') voteMap = room.im && room.phase === 'ivote' ? room.im.votes : new Map();
  if (room.game === 'conquete') voteMap = room.cq && room.phase === 'cqplay' ? new Map([...room.cq.ready].map(id => [id, true])) : new Map();
  if (room.game === 'blackjack') voteMap = room.bj && room.phase === 'bjplay' ? new Map([...room.bj.ready].map(id => [id, true])) : new Map();
  if (room.game === 'roulette') voteMap = room.ru && room.phase === 'ruplay' ? new Map([...room.ru.ready].map(id => [id, true])) : new Map();
  if (room.game === 'codes') voteMap = room.cn && room.phase === 'cnplay' && room.cn.step === 'guess' ? room.cn.votes : new Map();
  if (room.game === 'revision') voteMap = room.rv && room.phase === 'rvq' ? room.rv.answers : new Map();
  if (room.game === 'politique') voteMap = room.po && room.phase === 'polq' ? new Map([...room.po.answers.keys()].filter(id => poDone(room, id)).map(id => [id, true])) : new Map();
  if (room.game === 'purete') voteMap = room.pu && room.phase === 'pq' ? new Map([...room.pu.answers.keys()].filter(id => puDone(room, id)).map(id => [id, true])) : new Map();
  if (room.game === 'meme') voteMap = !room.mm ? new Map() : room.phase === 'mmup' ? new Map([...room.mm.ready].map(id => [id, true])) : room.phase === 'mmcap' ? room.mm.caps : room.phase === 'mmvote' ? room.mm.votes : new Map();
  if (room.game === 'mission' && room.ms) voteMap = room.phase === 'mwrite' ? room.ms.defis : new Map();
  if (room.game === 'reponses' && room.ra) voteMap = room.phase === 'aw' ? new Map([...room.ra.ready].map(id => [id, true])) : room.phase === 'aa' ? room.ra.answers : room.phase === 'av' ? room.ra.votes : new Map();
  const revealedQ = room.phase === 'qresult';
  const players = [...room.players.values()]
    .sort((x, y) => x.joinedAt - y.joinedAt)
    .map(p => ({
      id: p.id,
      name: p.name,
      connected: isConnected(p),
      bot: !!p.bot,
      isHost: p.id === room.hostId,
      hasVoted: voteMap.has(p.id),
      vote: revealed || revealedQ ? (voteMap.get(p.id) || null) : null, // votes cachés avant la révélation
    }));
  let totals = null;
  if (room.phase === 'reveal') {
    totals = { a: 0, b: 0 };
    for (const v of room.votes.values()) totals[v] += 1;
  }
  return {
    code: room.code,
    game: room.game,
    phase: room.phase,
    round: room.round,
    hostId: room.hostId,
    question: room.question,
    players,
    totals,
    tpPacks: Object.fromEntries(Object.entries(TP_PACKS).map(([k, v]) => [k, { label: v.label, count: v.gen ? 180 : v.list.length, on: !!room.tpPacks[k] }])),
    customCount: room.custom.length,
    qdn: room.game === 'qui-de-nous' ? qdnState(room) : null,
    juge: room.game === 'meilleure-reponse' ? jugeState(room) : null,
    im: room.game === 'imposteur' ? imState(room) : null,
    ra: room.game === 'reponses' ? raState(room) : null,
    ms: room.game === 'mission' ? msState(room) : null,
    mm: room.game === 'meme' ? mmState(room) : null,
    rv: room.game === 'revision' ? rvState(room) : null,
    cn: room.game === 'codes' ? cnState(room) : null,
    cq: room.game === 'conquete' ? cqState(room) : null,
    ru: room.game === 'roulette' ? ruState(room) : null,
    bj: room.game === 'blackjack' ? bjState(room) : null,
    site: SITE_MODE,
    po: room.game === 'politique' ? { total: room.po ? room.po.qs.length : POLITIQUE.themes.reduce((a, t) => a + t.items.length, 0),
      qs: room.po && room.phase === 'polq' ? room.po.qs.map(q => ({ theme: q.theme, t: q.t })) : null,
      themes: POLITIQUE.themes.map(t => ({ key: t.key, label: t.label, emoji: t.emoji, n: t.items.length })),
      levels: POLITIQUE.levels.map(l => l.label),
      progress: room.po ? Object.fromEntries([...room.po.answers.keys()].map(id => [id, poCount(room, id)])) : {} } : null,
    pu: room.game === 'purete' ? { adult: room.puAdult, total: room.pu ? room.pu.qs.length : 0,
      qs: room.pu && room.phase === 'pq' ? room.pu.qs.map(q => ({ cat: q.cat, t: q.t })) : null,
      cats: (room.pu ? room.pu.cats : PURETE.filter(c => !c.adult || room.puAdult).map(c => c.key)).map(k => { const c = PURETE.find(x => x.key === k); return { key: k, label: c.label, emoji: c.emoji, n: c.questions.length }; }),
      progress: room.pu ? Object.fromEntries([...room.pu.answers.keys()].map(id => [id, puCount(room, id)])) : {} } : null,
    final: room.phase === 'final' ? finalState(room) : null,
    board: boardState(room),
    chat: room.chat.slice(-80),
    debug: !!room.debug,
    tpUserCount: room.tpUser.length,
    qBase: room.qBase,
    serverNow: Date.now(),
  };
}

function broadcast(room) {
  if (room.debug) scheduleBots(room);
  room.lastActivity = Date.now();
  if (room.phase === 'final') bankScores(room);   // fin de partie (même automatique) : les points vont au classement du groupe
  const state = publicState(room);
  for (const p of room.players.values()) {
    let myVote = room.votes.get(p.id) || null;
    let myAnswer = null, myAnswerId = null;
    if (room.game === 'meilleure-reponse' && room.j) {
      myAnswer = room.j.answers.get(p.id) || null;
      const mine = room.j.list.find(x => x.pid === p.id);
      myAnswerId = mine ? mine.id : null;
    }
    let myProps = null, myCourtVote = null;
    if (room.game === 'qui-de-nous' && room.q) {
      myVote = room.q.votes.get(p.id) || null;
      if (room.q.court) myCourtVote = room.q.court.votes.get(p.id) || null;
      myProps = room.q.props.filter(x => x.pid === p.id).map(x => ({ id: x.id, text: x.text }));
    }
    const payload = `event: state\ndata: ${JSON.stringify({ ...state, you: p.id, dm: room.dms.filter(m => m.pid === p.id || m.to === p.id).slice(-150), myVote, myProps, myAnswer, myAnswerId, myCourtVote, imMe: room.game === 'imposteur' ? imPrivate(room, p.id) : null, raMe: room.game === 'reponses' ? raPrivate(room, p.id) : null, msMe: room.game === 'mission' ? msPrivate(room, p.id) : null, mmMe: room.game === 'meme' ? mmPrivate(room, p.id) : null, puMe: room.game === 'purete' && room.pu && room.phase === 'pq' ? { answers: room.pu.answers.get(p.id) || null } : null, poMe: room.game === 'politique' && room.po && room.phase === 'polq' ? { answers: room.po.answers.get(p.id) || null } : null, cnMe: room.game === 'codes' ? cnPrivate(room, p.id) : null, cqMe: room.game === 'conquete' ? cqPrivate(room, p.id) : null, rvMe: room.game === 'revision' && room.rv ? { answer: room.rv.answers.has(p.id) ? room.rv.answers.get(p.id) : null, draft: room.rv.drafts && room.rv.drafts.has(p.id) ? room.rv.drafts.get(p.id) : null } : null })}\n\n`;
    for (const res of p.conns) res.write(payload);
  }
}

function ensureHost(room) {
  const host = room.players.get(room.hostId);
  if (host && isConnected(host)) return false;
  const candidate = connectedPlayers(room).sort((x, y) => (!!x.bot - !!y.bot) || x.joinedAt - y.joinedAt)[0];
  if (candidate && candidate.id !== room.hostId) { room.hostId = candidate.id; return true; }
  return false;
}

// Ménage périodique : joueurs partis, hôte absent, groupes abandonnés
setInterval(() => {
  const now = Date.now();
  for (const room of rooms.values()) {
    let changed = false;
    for (const p of room.players.values()) {
      if (!isConnected(p) && now - p.lastSeen > PLAYER_GONE_MS) {
        room.players.delete(p.id); room.votes.delete(p.id); changed = true;
      }
    }
    const host = room.players.get(room.hostId);
    if (!host || (!isConnected(host) && now - host.lastSeen > HOST_HANDOVER_MS)) {
      if (ensureHost(room)) changed = true;
      else if (!host && room.players.size === 0) room.hostId = null;
    }
    if (changed) { checkProgress(room); broadcast(room); }
    if (connectedPlayers(room).filter(p => !p.bot).length === 0 && now - room.lastActivity > (room.debug ? 5 * 60 * 1000 : ROOM_IDLE_MS)) { clearCourtTimer(room); imClearTimer(room); raClearTimer(room); msClearTimer(room); mmClearTimer(room); rvClearTimer(room); cqClearTimer(room); ruClearTimer(room); bjClearTimer(room); rooms.delete(room.code); }
  }
}, 5000);

// Ping SSE pour garder les connexions ouvertes (proxys, mobiles)
setInterval(() => {
  for (const room of rooms.values())
    for (const p of room.players.values())
      for (const res of p.conns) res.write(': ping\n\n');
}, 20000);

// ---------- API ----------
function auth(room, token) {
  if (!room || !token) return null;
  for (const p of room.players.values()) if (p.token === token) return p;
  return null;
}

async function handleApi(req, res, url) {
  const parts = url.pathname.split('/').filter(Boolean); // ['api', 'rooms', CODE?, action?]
  if (parts[1] === 'config') return json(res, 200, { publicUrl, site: SITE_MODE });
  if (parts[1] !== 'rooms') return json(res, 404, { error: 'Introuvable' });

  // Créer un groupe
  if (req.method === 'POST' && parts.length === 2) {
    const body = await readBody(req);
    const name = cleanName(body.name);
    if (!name) return json(res, 400, { error: 'Choisis un pseudo.' });
    const room = createRoom(body.game);
    const p = addPlayer(room, name);
    if (body.debug === true) addBots(room);
    return json(res, 200, { code: room.code, playerId: p.id, token: p.token });
  }

  const code = String(parts[2] || '').toUpperCase();
  const room = rooms.get(code);
  const action = parts[3];
  if (!room) return json(res, 404, { error: "Ce groupe n'existe pas (ou plus)." });

  // Infos publiques (avant de rejoindre)
  if (req.method === 'GET' && !action) {
    const token = url.searchParams.get('token');
    return json(res, 200, {
      code: room.code, game: room.game, players: room.players.size,
      host: room.players.get(room.hostId)?.name || null,
      valid: !!auth(room, token),
    });
  }

  // Photos envoyées par les joueurs (Le Mème)
  if (req.method === 'GET' && action === 'img') {
    const id = Number(parts[4]);
    const u = room.mm && room.mm.uploads.find(x => x.id === id);
    if (!u) return json(res, 404, { error: 'Photo introuvable' });
    res.writeHead(200, { 'Content-Type': u.type, 'Content-Length': u.data.length, 'Cache-Control': 'private, max-age=86400', 'X-Content-Type-Options': 'nosniff' });
    return res.end(u.data);
  }

  // Flux temps réel
  if (req.method === 'GET' && action === 'events') {
    const p = auth(room, url.searchParams.get('token'));
    if (!p) return json(res, 403, { error: 'Session invalide' });
    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    });
    res.write('retry: 2000\n\n');
    p.conns.add(res);
    p.lastSeen = Date.now();
    ensureHost(room);
    broadcast(room);
    req.on('close', () => {
      p.conns.delete(res);
      p.lastSeen = Date.now();
      if (!room.players.has(p.id)) return;
      checkProgress(room);   // un joueur parti ne bloque pas la partie
      broadcast(room);
    });
    return;
  }

  if (req.method !== 'POST') return json(res, 405, { error: 'Méthode non autorisée' });
  let body;
  try { body = await readBody(req, action === 'mm-upload' ? 1400000 : 50000); }
  catch { return json(res, 413, { error: action === 'mm-upload' ? 'Photo trop lourde.' : 'Requête invalide.' }); }

  if (action === 'join') {
    const name = cleanName(body.name);
    if (!name) return json(res, 400, { error: 'Choisis un pseudo.' });
    if (room.players.size >= MAX_PLAYERS) return json(res, 409, { error: 'Le groupe est plein.' });
    const taken = [...room.players.values()].some(p => p.name.toLowerCase() === name.toLowerCase());
    if (taken) return json(res, 409, { error: 'Ce pseudo est déjà pris dans ce groupe.' });
    const p = addPlayer(room, name);
    broadcast(room);
    return json(res, 200, { code: room.code, playerId: p.id, token: p.token });
  }

  const p = auth(room, body.token);
  if (!p) return json(res, 403, { error: 'Session invalide' });
  const isHost = p.id === room.hostId;

  switch (action) {
    case 'settings': {
      if (!isHost) return json(res, 403, { error: "Seul l'hôte peut faire ça." });
      if (SITE_GAMES.includes(body.game) && room.phase === 'lobby') room.game = body.game;
      if (body.tpPacks && typeof body.tpPacks === 'object') for (const k of Object.keys(TP_PACKS)) if (typeof body.tpPacks[k] === 'boolean') room.tpPacks[k] = body.tpPacks[k];
      if (typeof body.qBase === 'boolean') room.qBase = body.qBase;
      if (body.imCats && typeof body.imCats === 'object') for (const k of Object.keys(IMPOSTEUR_CATEGORIES)) if (typeof body.imCats[k] === 'boolean') room.imCats[k] = body.imCats[k];
      if (typeof body.imBlind === 'boolean') room.imBlind = body.imBlind;
      if (typeof body.raBase === 'boolean') room.raBase = body.raBase;
      if (typeof body.mmFamous === 'boolean') room.mmFamous = body.mmFamous;
      if (typeof body.puAdult === 'boolean') room.puAdult = body.puAdult;
      if (['auto', 'equipes', 'fantome', 'duo'].includes(body.cnMode)) room.cnSet.mode = body.cnMode;
      if (body.bj && typeof body.bj === 'object' && [10, 20, 30].includes(body.bj.timer)) room.bjSet.timer = body.bj.timer;
      if (body.ru && typeof body.ru === 'object' && [15, 25, 40, 60].includes(body.ru.timer)) room.ruSet.timer = body.ru.timer;
      if (body.cq && typeof body.cq === 'object') {
        const C = body.cq, cs = room.cqSet;
        if (['auto', 'petite', 'moyenne', 'grande'].includes(C.size)) cs.size = C.size;
        if ([0, 45, 60, 90, 120].includes(C.timer)) cs.timer = C.timer;
        for (const k of ['fog', 'spy']) if (typeof C[k] === 'boolean') cs[k] = C[k];
        if (CQ_MAPS[C.map]) cs.map = C.map;
        if (['solo', 'equipes'].includes(C.mode)) cs.mode = C.mode;
        if ([0, 50, 60, 75].includes(C.win)) cs.win = C.win;
      }
      if (typeof body.cnMute === 'boolean') room.cnSet.mute = body.cnMute;
      if (body.cnShuffle === true) {
        const online = shuffle(connectedPlayers(room));
        room.cnTeams = {}; room.cnCaps = { r: null, b: null };
        online.forEach((x, i) => { room.cnTeams[x.id] = i % 2 ? 'b' : 'r'; });
      }
      if (body.rv && typeof body.rv === 'object') {
        const R = body.rv, cur = room.rvSet;
        const subj = REV_CATALOG.find(x => x.key === (R.subject || cur.subject));
        if (subj) {
          if (subj.key !== cur.subject) { cur.subject = subj.key; cur.parts = subj.parts.map(p => p.key); }
          if (Array.isArray(R.parts)) { const ok = R.parts.filter(k => subj.parts.some(p => p.key === k)); if (ok.length) cur.parts = ok; }
        }
        if (Number.isInteger(R.count) && R.count >= 1 && R.count <= 100) cur.count = R.count;
        if (['mix', 'qcm', 'vf'].includes(R.types)) cur.types = R.types;
        if (['all', 'title', 'artist', 'mvt'].includes(R.find)) cur.find = R.find;
        if ([0, 20, 30, 45, 60, 90].includes(R.timer)) cur.timer = R.timer;
      }
      if (Number.isInteger(body.mmRounds) && body.mmRounds >= 3 && body.mmRounds <= 20) room.mmRounds = body.mmRounds;
      if (Array.isArray(body.imCustom)) room.imCustom = body.imCustom.slice(0, 100)
        .map(x => ({ a: String(x?.a || '').trim().slice(0, 40), b: String(x?.b || '').trim().slice(0, 40) })).filter(x => x.a && x.b);
      if (Array.isArray(body.custom)) {
        room.custom = body.custom.slice(0, 100)
          .map(q => ({ a: String(q?.a || '').trim().slice(0, 140), b: String(q?.b || '').trim().slice(0, 140) }))
          .filter(q => q.a && q.b);
      }
      buildDeck(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'start':
    case 'next': {
      if (!isHost) return json(res, 403, { error: "Seul l'hôte peut faire ça." });
      if (action === 'start' && room.phase !== 'lobby' && room.phase !== 'final') return json(res, 200, { ok: true });
      const fresh = action === 'start' || room.phase === 'final';
      if (fresh || room.game === 'mission') bankScores(room);
      if (fresh && room.game !== 'tu-preferes') room.banked = false;
      if (room.game === 'mission') {
        if (connectedPlayers(room).length < 3) return json(res, 409, { error: 'Il faut au moins 3 joueurs.' });
        msStart(room);
        broadcast(room);
        return json(res, 200, { ok: true });
      }
      if (room.game === 'blackjack') {
        bjStart(room);
        broadcast(room);
        return json(res, 200, { ok: true });
      }
      if (room.game === 'roulette') {
        ruStart(room);
        broadcast(room);
        return json(res, 200, { ok: true });
      }
      if (room.game === 'conquete') {
        const err = cqStart(room);
        if (err) return json(res, 409, { error: err });
        broadcast(room);
        return json(res, 200, { ok: true });
      }
      if (room.game === 'codes') {
        const err = cnStart(room);
        if (err) return json(res, 409, { error: err });
        broadcast(room);
        return json(res, 200, { ok: true });
      }
      if (room.game === 'revision') {
        if (fresh || !room.rv) {
          try { rvStart(room); } catch (e) { return json(res, 400, { error: e.message }); }
        } else if (room.phase === 'rvr') rvNext(room);
        broadcast(room);
        return json(res, 200, { ok: true });
      }
      if (room.game === 'politique') {
        if (fresh || !room.po) poStart(room);
        broadcast(room);
        return json(res, 200, { ok: true });
      }
      if (room.game === 'purete') {
        if (fresh || !room.pu) puStart(room);
        broadcast(room);
        return json(res, 200, { ok: true });
      }
      if (room.game === 'meme') {
        if (connectedPlayers(room).length < 3) return json(res, 409, { error: 'Il faut au moins 3 joueurs.' });
        if (fresh || !room.mm) mmStart(room);
        else if (room.phase === 'mmres') mmNext(room);
        broadcast(room);
        return json(res, 200, { ok: true });
      }
      if (room.game === 'reponses') {
        if (connectedPlayers(room).length < 3) return json(res, 409, { error: 'Il faut au moins 3 joueurs.' });
        if (fresh || !room.ra) raStart(room);
        else if (room.phase === 'ar') raNext(room);
        broadcast(room);
        return json(res, 200, { ok: true });
      }
      if (room.game === 'imposteur') {
        if (connectedPlayers(room).length < 3) return json(res, 409, { error: 'Il faut au moins 3 joueurs.' });
        if (fresh || !room.im) imStart(room);
        else if (room.phase === 'iresult') imRound(room);
        broadcast(room);
        return json(res, 200, { ok: true });
      }
      if (room.game === 'meilleure-reponse') {
        if (connectedPlayers(room).length < 2) return json(res, 409, { error: 'Il faut au moins 2 joueurs.' });
        if (fresh || !room.j) jugeStart(room);
        else if (room.phase === 'jresult') jugeRound(room);
        broadcast(room);
        return json(res, 200, { ok: true });
      }
      if (room.game === 'qui-de-nous') {
        if (connectedPlayers(room).length < 2) return json(res, 409, { error: 'Il faut au moins 2 joueurs.' });
        if (action === 'start' || room.phase === 'final' || !room.q) qdnStart(room);
        else if (room.phase === 'qresult' || room.phase === 'qcourt') { clearCourtTimer(room); qdnNext(room); }
        broadcast(room);
        return json(res, 200, { ok: true });
      }
      if (fresh) { buildDeck(room); room.history = []; room.round = 0; }
      nextQuestion(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    // --- Tu préfères : chaque joueur peut proposer ses dilemmes à tout moment ---
    case 'tp-add': {
      if (room.game !== 'tu-preferes') return json(res, 409, { error: "Ce n'est pas le bon jeu." });
      const a = String(body.a || '').replace(/\s+/g, ' ').trim().slice(0, 140);
      const b = String(body.b || '').replace(/\s+/g, ' ').trim().slice(0, 140);
      if (!a || !b) return json(res, 400, { error: 'Remplis les deux options.' });
      if (a.toLowerCase() === b.toLowerCase()) return json(res, 400, { error: 'Les deux options sont identiques.' });
      if (room.tpUser.filter(x => x.by === p.id).length >= 30) return json(res, 409, { error: 'Max 30 dilemmes par joueur.' });
      const q = { a, b, by: p.id, anon: !!body.anon };
      const k1 = (a + '|' + b).toLowerCase(), k2 = (b + '|' + a).toLowerCase();
      if ([...room.tpUser, ...room.custom].some(x => [k1, k2].includes(tpKey(x).toLowerCase()))) return json(res, 409, { error: 'Ce dilemme est déjà dans la liste.' });
      room.tpUser.push(q);
      // il tombera dans les 1 à 3 prochaines questions
      const at = Math.max(0, room.deck.length - crypto.randomInt(3));
      room.deck.splice(at, 0, q);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'vote': {
      if (room.phase !== 'question') return json(res, 409, { error: 'Pas de vote en cours.' });
      if (body.choice !== 'a' && body.choice !== 'b') return json(res, 400, { error: 'Choix invalide' });
      room.votes.set(p.id, body.choice);
      checkAllVoted(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    // --- Finir le jeu (tous les jeux) ---
    case 'finish': {
      if (!isHost) return json(res, 403, { error: "Seul l'hôte peut faire ça." });
      if (room.game === 'conquete' && room.cq && room.phase === 'cqplay') cqEnd(room); // partie arrêtée : classement aux territoires
      if (room.game === 'roulette' && room.ru && room.phase === 'ruplay') { if (room.ru.stage === 'spin') ruResolve(room); ruEnd(room); }
      if (room.game === 'blackjack' && room.bj && room.phase === 'bjplay') bjEnd(room);
      bankScores(room);
      if (room.phase !== 'lobby') { clearCourtTimer(room); imClearTimer(room); raClearTimer(room); msClearTimer(room); mmClearTimer(room); rvClearTimer(room); cqClearTimer(room); ruClearTimer(room); bjClearTimer(room); room.phase = 'final'; broadcast(room); }
      return json(res, 200, { ok: true });
    }
    // --- Meilleure Réponse ---
    case 'jquestion': {
      if (room.game !== 'meilleure-reponse' || room.phase !== 'jask') return json(res, 409, { error: "Ce n'est plus le moment." });
      const canAsk = p.id === room.j.askerId || (isHost && !isConnected(room.players.get(room.j.askerId) || { conns: new Set() }));
      if (!canAsk) return json(res, 403, { error: "C'est au juge de poser la question." });
      let text = body.random ? JUGE_QUESTIONS[crypto.randomInt(JUGE_QUESTIONS.length)] : String(body.text || '').replace(/\s+/g, ' ').trim().slice(0, 200);
      if (text.length < 3) return json(res, 400, { error: 'Question trop courte.' });
      jugeAsk(room, text);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'janswer': {
      if (room.game !== 'meilleure-reponse' || room.phase !== 'janswer') return json(res, 409, { error: "Les réponses sont closes." });
      if (p.id === room.j.askerId) return json(res, 403, { error: 'Le juge ne répond pas.' });
      const text = unquote(String(body.text || '').replace(/\s+/g, ' ')).slice(0, 200);
      if (!text) return json(res, 400, { error: 'Réponse vide' });
      room.j.answers.set(p.id, text);
      jugeCheck(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'jpick': {
      if (room.game !== 'meilleure-reponse' || room.phase !== 'jpick') return json(res, 409, { error: "Ce n'est pas le moment." });
      const asker = room.players.get(room.j.askerId);
      const canPick = p.id === room.j.askerId || (isHost && (!asker || !isConnected(asker)));
      if (!canPick) return json(res, 403, { error: 'Seul le juge choisit.' });
      if (!jugePick(room, Number(body.id))) return json(res, 400, { error: 'Réponse inconnue' });
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    // --- Qui de nous ? ---
    case 'prop-add': {
      if (room.game !== 'qui-de-nous' || room.phase !== 'prompts') return json(res, 409, { error: "Ce n'est plus le moment." });
      let text = String(body.text || '').replace(/\s+/g, ' ').trim()
        .replace(/^qui de nous( est le plus susceptible de| est la plus susceptible de)?\s*/i, '').replace(/\s*\?+$/, '').slice(0, 140);
      if (text.length < 3) return json(res, 400, { error: 'Proposition trop courte.' });
      if (room.q.props.filter(x => x.pid === p.id).length >= 15) return json(res, 409, { error: 'Maximum 15 propositions par joueur.' });
      room.q.props.push({ id: ++propSeq, pid: p.id, text });
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'prop-del': {
      if (room.game !== 'qui-de-nous' || room.phase !== 'prompts') return json(res, 409, { error: "Ce n'est plus le moment." });
      room.q.props = room.q.props.filter(x => !(x.id === body.id && x.pid === p.id));
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'ready': {
      if (room.game !== 'qui-de-nous' || room.phase !== 'prompts') return json(res, 409, { error: "Ce n'est plus le moment." });
      body.ready ? room.q.ready.add(p.id) : room.q.ready.delete(p.id);
      qdnCheck(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'qvote': {
      if (room.game !== 'qui-de-nous' || room.phase !== 'qvote') return json(res, 409, { error: 'Le vote est clos.' });
      if (!room.players.has(body.target)) return json(res, 400, { error: 'Joueur inconnu' });
      if (body.target === room.q.excludedId) return json(res, 400, { error: 'Cette personne a été acquittée : choisis quelqu\'un d\'autre.' });
      room.q.votes.set(p.id, body.target);
      qdnCheck(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    // --- Mission Secrète ---
    case 'ms-write': {
      if (room.game !== 'mission' || room.phase !== 'mwrite') return json(res, 409, { error: "Ce n'est plus le moment d'écrire." });
      const text = String(body.text || '').replace(/\s+/g, ' ').trim().slice(0, 180);
      if (text.length < 5) return json(res, 400, { error: 'Défi trop court.' });
      room.ms.defis.set(p.id, text);
      msCheckWrite(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'ms-go': {
      if (room.game !== 'mission' || !isHost) return json(res, 403, { error: "Seul l'hôte peut faire ça." });
      if (room.phase === 'mwrite') {
        if (connectedPlayers(room).length < 3) return json(res, 409, { error: 'Il faut au moins 3 joueurs.' });
        msAssign(room);
      } else if (room.phase === 'mdraw') {
        if (room.ms.drawn < room.ms.missions.length) { room.ms.drawn = room.ms.missions.length; msDrawTick(room); }
        else msStartPlay(room);
      }
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'ms-claim': {
      if (room.game !== 'mission' || room.phase !== 'mplay') return json(res, 409, { error: 'Les missions ne sont pas lancées.' });
      const x = room.ms.missions.find(y => y.pid === p.id);
      if (!x) return json(res, 404, { error: "Tu n'as pas de mission." });
      if (x.status !== 'en-cours') return json(res, 409, { error: x.status === 'done' ? 'Mission déjà validée !' : 'Déjà en attente de validation.' });
      x.status = 'pending'; x.claimAt = Date.now(); x.yes.clear(); x.no.clear(); x.fire.clear();
      msEvaluate(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'ms-cancel': {
      const x = room.ms && room.ms.missions.find(y => y.pid === p.id);
      if (!x || x.status !== 'pending') return json(res, 409, { error: 'Rien à annuler.' });
      x.status = 'en-cours'; x.claimAt = null; x.yes.clear(); x.no.clear(); x.fire.clear();
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'ms-judge': {
      if (room.game !== 'mission' || room.phase !== 'mplay') return json(res, 409, { error: "Ce n'est pas le moment." });
      const x = room.ms.missions.find(y => y.pid === body.pid);
      if (!x) return json(res, 404, { error: 'Mission introuvable' });
      if (x.pid === p.id) return json(res, 403, { error: 'Tu ne peux pas valider ta propre mission 😉' });
      if (body.vote === 'fire') {
        if (!['pending', 'done'].includes(x.status)) return json(res, 409, { error: 'Mission pas encore réclamée.' });
        x.fire.has(p.id) ? x.fire.delete(p.id) : x.fire.add(p.id);
        if (x.fire.has(p.id)) { x.yes.add(p.id); x.no.delete(p.id); } // 🔥 = validé, forcément
      } else {
        if (x.status !== 'pending') return json(res, 409, { error: "Ce vote est déjà clos." });
        if (body.vote === 'yes') { x.yes.add(p.id); x.no.delete(p.id); }
        else if (body.vote === 'no') { x.no.add(p.id); x.yes.delete(p.id); x.fire.delete(p.id); }
        else return json(res, 400, { error: 'Vote invalide' });
      }
      msEvaluate(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    // --- Réponses Anonymes ---
    case 'ra-add': {
      if (room.game !== 'reponses' || room.phase !== 'aw') return json(res, 409, { error: "Ce n'est plus le moment." });
      const text = String(body.text || '').replace(/\s+/g, ' ').trim().slice(0, 160);
      if (text.length < 4) return json(res, 400, { error: 'Question trop courte.' });
      if (room.ra.props.filter(x => x.pid === p.id).length >= 10) return json(res, 409, { error: 'Maximum 10 questions par joueur.' });
      room.ra.props.push({ id: ++raSeq, pid: p.id, text });
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'ra-del': {
      if (room.game !== 'reponses' || room.phase !== 'aw') return json(res, 409, { error: "Ce n'est plus le moment." });
      room.ra.props = room.ra.props.filter(x => !(x.id === body.id && x.pid === p.id));
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'ra-ready': {
      if (room.game !== 'reponses' || room.phase !== 'aw') return json(res, 409, { error: "Ce n'est plus le moment." });
      body.ready ? room.ra.ready.add(p.id) : room.ra.ready.delete(p.id);
      raCheck(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'ra-answer': {
      if (room.game !== 'reponses' || room.phase !== 'aa') return json(res, 409, { error: 'Les réponses sont closes.' });
      const text = unquote(String(body.text || '').replace(/\s+/g, ' ')).slice(0, 200);
      if (!text) return json(res, 400, { error: 'Réponse vide' });
      room.ra.answers.set(p.id, text);
      raCheck(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'ra-vote': {
      if (room.game !== 'reponses' || room.phase !== 'av') return json(res, 409, { error: 'Le vote est clos.' });
      const a = room.ra.list.find(x => x.id === Number(body.id));
      if (!a) return json(res, 400, { error: 'Réponse inconnue' });
      if (a.pid === p.id) return json(res, 400, { error: 'Tu ne peux pas voter pour ta propre réponse 😉' });
      room.ra.votes.set(p.id, a.id);
      raCheck(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    // --- Conquête Express ---
    case 'cq-orders': {
      const q = room.cq;
      if (room.game !== 'conquete' || room.phase !== 'cqplay') return json(res, 409, { error: 'La manche est terminée.' });
      if (!cqAlive(q).includes(p.id)) return json(res, 403, { error: 'Tu ne joues pas cette partie.' });
      const o = cqCleanOrders(q, p.id, body);
      if (typeof o === 'string') return json(res, 400, { error: o });
      q.orders.set(p.id, o);
      if (body.ready === true) q.ready.add(p.id);
      if (body.ready === false) q.ready.delete(p.id);
      cqCheck(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'bj-bet': {
      const b = room.bj;
      if (room.game !== 'blackjack' || room.phase !== 'bjplay' || !b) return json(res, 409, { error: 'La partie n\'est pas en cours.' });
      if (b.stage !== 'bet') return json(res, 409, { error: 'Les mises sont fermées.' });
      if (b.bank[p.id] === undefined) b.bank[p.id] = BJ_START;
      const a = Number(body.amount);
      if (!Number.isInteger(a) || a < 0) return json(res, 400, { error: 'Mise invalide.' });
      if (a && a < BJ_MIN) return json(res, 400, { error: `Mise minimum : ${BJ_MIN} €.` });
      if (a > BJ_MAX) return json(res, 400, { error: `Mise maximum : ${BJ_MAX} €.` });
      if (a > b.bank[p.id]) return json(res, 400, { error: 'Tu n\'as pas assez d\'argent.' });
      b.bets[p.id] = a;
      if (typeof body.ready === 'boolean') { if (body.ready && a) b.ready.add(p.id); else b.ready.delete(p.id); }
      if (!a) b.ready.delete(p.id);
      bjCheck(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'bj-ins': {
      const b = room.bj;
      if (room.game !== 'blackjack' || !b || b.stage !== 'insure') return json(res, 409, { error: 'Trop tard pour l\'assurance.' });
      if (!b.seats.includes(p.id) || b.ins[p.id] !== undefined) return json(res, 409, { error: 'Déjà choisi.' });
      const half = Math.floor(b.hands[p.id][0].bet / 2);
      if (body.take && half > 0 && b.bank[p.id] >= half) { b.bank[p.id] -= half; b.ins[p.id] = half; } else b.ins[p.id] = 0;
      bjCheck(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'bj-act': {
      const b = room.bj;
      if (room.game !== 'blackjack' || !b) return json(res, 409, { error: 'La partie n\'est pas en cours.' });
      const err = bjAct(room, p.id, String(body.move || ''));
      if (err) return json(res, 409, { error: err });
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'ru-bet': {
      const r = room.ru;
      if (room.game !== 'roulette' || room.phase !== 'ruplay' || !r) return json(res, 409, { error: 'La partie n\'est pas en cours.' });
      if (r.stage !== 'bet') return json(res, 409, { error: 'Rien ne va plus !' });
      ruEnsure(room, p.id);
      const err = ruSetBets(room, p.id, body.bets);
      if (err) return json(res, 400, { error: err });
      if (typeof body.ready === 'boolean') { if (body.ready && r.bets[p.id].length) r.ready.add(p.id); else r.ready.delete(p.id); }
      if (!r.bets[p.id].length) r.ready.delete(p.id);
      ruCheck(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'cq-trade': {
      const q = room.cq;
      if (room.game !== 'conquete' || room.phase !== 'cqplay') return json(res, 409, { error: 'La partie n\'est pas en cours.' });
      const to = String(body.to || ''), op = body.op;
      const alive = cqAlive(q);
      if (!alive.includes(p.id)) return json(res, 403, { error: 'Tu ne joues pas cette partie.' });
      if (!alive.includes(to) || to === p.id) return json(res, 400, { error: 'Joueur inconnu.' });
      const nm = id => (room.players.get(id) || {}).name || 'ce joueur';
      const route = q.trades.find(t => (t.a === p.id && t.b === to) || (t.a === to && t.b === p.id));
      const drop = (a, b) => { q.offers = q.offers.filter(o => !(o.from === a && o.to === b)); };
      const canOpen = () => !cqHasPort(q, p.id) ? 'Construis d\'abord un port.' : !cqHasPort(q, to) ? `${nm(to)} n'a pas de port.`
        : cqRoutes(q, p.id).length >= CQ_MAX_TRADES ? `${CQ_MAX_TRADES} routes commerciales maximum.` : cqRoutes(q, to).length >= CQ_MAX_TRADES ? `${nm(to)} a déjà ${CQ_MAX_TRADES} routes commerciales.` : null;
      if (op === 'offer' || op === 'accept') {
        if (route) return json(res, 409, { error: 'Vous commercez déjà ensemble.' });
        const err = canOpen(); if (err) return json(res, 409, { error: err });
        const theirs = q.offers.some(o => o.from === to && o.to === p.id);
        if (op === 'accept' && !theirs) return json(res, 409, { error: 'Cette proposition n\'existe plus.' });
        if (theirs) { drop(to, p.id); drop(p.id, to); q.trades.push({ a: to, b: p.id, since: q.round }); }
        else if (!q.offers.some(o => o.from === p.id && o.to === to)) q.offers.push({ from: p.id, to, at: Date.now() });
      } else if (op === 'refuse') drop(to, p.id);
      else if (op === 'cancel') { if (route) q.trades = q.trades.filter(t => t !== route); drop(p.id, to); }
      else return json(res, 400, { error: 'Action inconnue.' });
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'cq-spy': {
      const q = room.cq;
      if (room.game !== 'conquete' || room.phase !== 'cqplay') return json(res, 409, { error: 'La manche est terminée.' });
      if (!q.set.fog || !q.set.spy) return json(res, 409, { error: 'L\'espionnage est désactivé.' });
      if (!cqAlive(q).includes(p.id) || !(q.spyLeft[p.id] > 0)) return json(res, 409, { error: 'Plus d\'espionnage disponible.' });
      const z = Number(body.zone);
      const vis = cqVisible(q, p.id);
      if (!q.zones.includes(z) || (vis && vis.has(z))) return json(res, 400, { error: 'Cette zone est déjà visible.' });
      q.spyLeft[p.id] -= 1;
      (q.spied[p.id] = q.spied[p.id] || []).push(z);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    // --- Agents Secrets ---
    case 'cn-team': {
      if (room.game !== 'codes' || room.phase !== 'lobby') return json(res, 409, { error: 'Les équipes se choisissent dans la salle d\'attente.' });
      if (!['r', 'b'].includes(body.team)) return json(res, 400, { error: 'Équipe inconnue' });
      const old = room.cnTeams[p.id];
      room.cnTeams[p.id] = body.team;
      if (old && old !== body.team && room.cnCaps[old] === p.id) room.cnCaps[old] = null;
      if (body.captain === true) room.cnCaps[body.team] = p.id;
      if (body.captain === false && room.cnCaps[body.team] === p.id) room.cnCaps[body.team] = null;
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'cn-clue': {
      const cn = room.cn;
      if (room.game !== 'codes' || room.phase !== 'cnplay' || cn.step !== 'clue') return json(res, 409, { error: "Ce n'est pas le moment de donner un indice." });
      if (cnGiver(room) !== p.id) return json(res, 403, { error: "Ce n'est pas à toi de donner l'indice." });
      const word = String(body.word || '').trim().slice(0, 30);
      const bad = cnClueOk(cn, word);
      if (bad) return json(res, 400, { error: bad });
      const n = Number(body.n);
      if (!Number.isInteger(n) || n < 0 || n > 9) return json(res, 400, { error: 'Nombre invalide' });
      cn.clue = { word, n, left: n === 0 ? Infinity : n + 1, by: p.id };
      cn.step = 'guess';
      cn.votes = new Map();
      cn.log.push({ team: cn.mode === 'duo' ? cn.giver : cn.turn, by: p.id, word, n, picks: [] });
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'cn-vote': {
      const cn = room.cn;
      if (room.game !== 'codes' || room.phase !== 'cnplay' || cn.step !== 'guess') return json(res, 409, { error: "Ce n'est pas le moment." });
      if (!cnGuessers(room).includes(p.id)) return json(res, 403, { error: "Ce n'est pas à toi de deviner." });
      if (body.pass === true) cn.votes.set(p.id, 'pass');
      else {
        const i = Number(body.idx);
        if (!Number.isInteger(i) || i < 0 || i > 24 || !cnCanPick(cn, i)) return json(res, 400, { error: 'Mot indisponible' });
        if (cn.votes.get(p.id) === i) cn.votes.delete(p.id); else cn.votes.set(p.id, i); // re-toucher = annuler
      }
      cnCheck(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    // --- Chat général du groupe ---
    case 'chat': {
      const text = String(body.text || '').replace(/\s+/g, ' ').trim().slice(0, 300);
      if (!text) return json(res, 400, { error: 'Message vide' });
      const now = Date.now();
      if (p.lastChat && now - p.lastChat < 600) return json(res, 429, { error: 'Doucement 🙂' });
      if (room.game === 'codes' && room.phase === 'cnplay' && room.cnSet.mute && room.cn && room.cn.mode !== 'duo' && Object.values(room.cn.caps).includes(p.id))
        return json(res, 409, { error: 'Les capitaines ne peuvent pas écrire pendant la partie 🤐' });
      if (body.to) {
        const to = room.players.get(String(body.to));
        if (!to || to.id === p.id) return json(res, 400, { error: 'Destinataire inconnu.' });
        p.lastChat = now;
        room.dms.push({ id: ++chatSeq, pid: p.id, name: p.name, to: to.id, toName: to.name, text, at: now });
        if (room.dms.length > 400) room.dms.splice(0, room.dms.length - 400);
        // mode test : le bot répond en privé
        if (to.bot && !p.bot) setTimeout(() => botPost(room, to, 'chat', { to: p.id, text: pick(BOT_TXT.dmReply) }), 1500 + crypto.randomInt(2500));
        broadcast(room);
        return json(res, 200, { ok: true });
      }
      p.lastChat = now;
      room.chat.push({ id: ++chatSeq, pid: p.id, name: p.name, text, at: now });
      if (room.chat.length > 100) room.chat.splice(0, room.chat.length - 100);
      // mode test : un bot répond de temps en temps
      if (room.debug && !p.bot && crypto.randomInt(100) < 45) {
        const bots = [...room.players.values()].filter(x => x.bot);
        if (bots.length) { const b = pick(bots); setTimeout(() => botPost(room, b, 'chat', { text: pick(BOT_TXT.chatReply) }), 1500 + crypto.randomInt(2500)); }
      }
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    // --- Révisions ---
    case 'rv-answer': {
      if (room.game !== 'revision' || room.phase !== 'rvq') return json(res, 409, { error: 'Trop tard, la réponse est révélée.' });
      const q = room.rv.quiz[room.rv.i];
      const k = Number(body.choice);
      if (!Number.isInteger(k) || k < 0 || k >= q.options.length) return json(res, 400, { error: 'Réponse invalide' });
      // final:false = réponse cochée, encore modifiable ; sinon réponse validée
      if (body.final === false) { if (!room.rv.drafts) room.rv.drafts = new Map(); room.rv.drafts.set(p.id, k); room.rv.answers.delete(p.id); }
      else { room.rv.answers.set(p.id, k); if (room.rv.drafts) room.rv.drafts.delete(p.id); }
      rvCheck(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'rv-go': { // « J'ai lu, question suivante » : il faut que tout le groupe valide
      if (room.game !== 'revision' || room.phase !== 'rvr' || !room.rv) return json(res, 409, { error: 'Pas maintenant.' });
      if (!room.rv.go) room.rv.go = new Set();
      if (body.undo) room.rv.go.delete(p.id); else room.rv.go.add(p.id);
      rvCheck(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    // --- Test politique ---
    case 'po-answer': {
      if (room.game !== 'politique' || room.phase !== 'polq') return json(res, 409, { error: 'Le test est terminé.' });
      const n = room.po.qs.length;
      const ok = v => Number.isInteger(v) && v >= -2 && v <= 2;
      const ans = room.po.answers.get(p.id) || new Array(n).fill(null);
      if (Array.isArray(body.all)) {
        if (body.all.length !== n || !body.all.every(ok)) return json(res, 400, { error: 'Réponses invalides' });
        body.all.forEach((x, i) => (ans[i] = x));
      } else {
        const i = Number(body.i);
        if (!Number.isInteger(i) || i < 0 || i >= n || !ok(body.v)) return json(res, 400, { error: 'Réponse invalide' });
        ans[i] = body.v;
      }
      room.po.answers.set(p.id, ans);
      poCheck(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    // --- Test de pureté ---
    case 'pu-answer': {
      if (room.game !== 'purete' || room.phase !== 'pq') return json(res, 409, { error: 'Le test est terminé.' });
      const n = room.pu.qs.length;
      const ans = room.pu.answers.get(p.id) || new Array(n).fill(null);
      if (Array.isArray(body.all)) {
        if (body.all.length !== n || !body.all.every(x => typeof x === 'boolean')) return json(res, 400, { error: 'Réponses invalides' });
        body.all.forEach((x, i) => (ans[i] = x));
      } else {
        const i = Number(body.i);
        if (!Number.isInteger(i) || i < 0 || i >= n || typeof body.yes !== 'boolean') return json(res, 400, { error: 'Réponse invalide' });
        ans[i] = body.yes;
      }
      room.pu.answers.set(p.id, ans);
      puCheck(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    // --- Le Mème ---
    case 'mm-upload': {
      if (room.game !== 'meme' || room.phase !== 'mmup') return json(res, 409, { error: "Ce n'est plus le moment d'ajouter des photos." });
      const m = room.mm;
      if (m.uploads.filter(u => u.pid === p.id).length >= MM_MAX_UPLOADS) return json(res, 409, { error: `Maximum ${MM_MAX_UPLOADS} photos par joueur.` });
      if (m.uploads.length >= 40) return json(res, 409, { error: 'Le groupe a déjà 40 photos.' });
      const match = /^data:(image\/(?:jpeg|png|webp|gif));base64,([A-Za-z0-9+/=]+)$/.exec(String(body.data || ''));
      if (!match) return json(res, 400, { error: 'Format de photo non reconnu.' });
      const data = Buffer.from(match[2], 'base64');
      if (!data.length || data.length > MM_MAX_BYTES) return json(res, 413, { error: 'Photo trop lourde.' });
      const magic = { 'image/jpeg': [0xff, 0xd8], 'image/png': [0x89, 0x50], 'image/gif': [0x47, 0x49], 'image/webp': [0x52, 0x49] }[match[1]];
      if (data[0] !== magic[0] || data[1] !== magic[1]) return json(res, 400, { error: 'Fichier image invalide.' });
      m.uploads.push({ id: ++mmSeq, pid: p.id, type: match[1], data });
      m.error = null;
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'mm-del': {
      if (room.game !== 'meme' || room.phase !== 'mmup') return json(res, 409, { error: "Ce n'est plus le moment." });
      room.mm.uploads = room.mm.uploads.filter(u => !(u.id === Number(body.id) && u.pid === p.id));
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'mm-ready': {
      if (room.game !== 'meme' || room.phase !== 'mmup') return json(res, 409, { error: "Ce n'est plus le moment." });
      body.ready ? room.mm.ready.add(p.id) : room.mm.ready.delete(p.id);
      mmCheck(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'mm-cap': {
      if (room.game !== 'meme' || room.phase !== 'mmcap') return json(res, 409, { error: 'Les légendes sont closes.' });
      const text = String(body.text || '').replace(/\s+/g, ' ').trim().slice(0, 120);
      if (!text) return json(res, 400, { error: 'Légende vide' });
      room.mm.caps.set(p.id, text);
      mmCheck(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'mm-vote': {
      if (room.game !== 'meme' || room.phase !== 'mmvote') return json(res, 409, { error: 'Le vote est clos.' });
      const a = room.mm.list.find(x => x.id === Number(body.id));
      if (!a) return json(res, 400, { error: 'Légende inconnue' });
      if (a.pid === p.id) return json(res, 400, { error: 'Tu ne peux pas voter pour ta propre légende 😉' });
      room.mm.votes.set(p.id, a.id);
      mmCheck(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    // --- L'Imposteur ---
    case 'iclue': {
      if (room.game !== 'imposteur' || room.phase !== 'iclue') return json(res, 409, { error: "Ce n'est pas le moment des indices." });
      if (imTurnPid(room) !== p.id) return json(res, 403, { error: "Ce n'est pas ton tour." });
      const text = String(body.text || '').replace(/\s+/g, ' ').trim().slice(0, 30);
      if (!text) return json(res, 400, { error: 'Écris un indice.' });
      if (text.split(' ').length > 2) return json(res, 400, { error: 'Un seul mot (deux maximum) !' });
      const m = room.im;
      const myWord = p.id === m.impostorId ? m.impWord : m.civilWord;
      if (myWord && (norm(text) === norm(myWord) || (norm(text).length > 3 && norm(myWord).includes(norm(text))))) return json(res, 400, { error: 'Interdit de donner ton mot (ou un morceau) !' });
      imAddClue(room, p.id, text);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'ivote': {
      if (room.game !== 'imposteur' || room.phase !== 'ivote') return json(res, 409, { error: 'Le vote est clos.' });
      if (!room.players.has(body.target) || body.target === p.id) return json(res, 400, { error: 'Vote pour quelqu\'un d\'autre.' });
      room.im.votes.set(p.id, body.target);
      imCheckVotes(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'iguess': {
      if (room.game !== 'imposteur' || room.phase !== 'iguess') return json(res, 409, { error: "Ce n'est pas le moment." });
      if (p.id !== room.im.impostorId) return json(res, 403, { error: "Seul l'imposteur devine." });
      const guess = String(body.text || '').replace(/\s+/g, ' ').trim().slice(0, 60);
      if (!guess) return json(res, 400, { error: 'Propose un mot.' });
      room.im.guess = guess;
      room.im.guessOk = guessMatches(guess, room.im.civilWord);
      imFinish(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    // --- Tribunal de contestation (Qui de nous ?) ---
    case 'contest': {
      if (room.game !== 'qui-de-nous' || room.phase !== 'qresult') return json(res, 409, { error: "Ce n'est pas le moment." });
      if (room.q.result.revote) return json(res, 409, { error: room.q.result.contest.reason });
      const ct = contestCheck(room); // revérifie (quelqu'un a pu partir)
      room.q.result.contest = ct;
      if (!ct.possible) { broadcast(room); return json(res, 409, { error: ct.reason }); }
      if (p.id !== ct.accusedId) return json(res, 403, { error: 'Seule la personne désignée peut contester.' });
      openCourt(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'court-chat': {
      const c = room.q && room.q.court;
      if (room.phase !== 'qcourt' || !c || c.stage === 'verdict') return json(res, 409, { error: "L'audience est levée." });
      const text = String(body.text || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 300);
      if (!text) return json(res, 400, { error: 'Message vide' });
      const now = Date.now();
      if (p.courtLast && now - p.courtLast < 400) return json(res, 429, { error: 'Doucement !' });
      p.courtLast = now;
      c.chat.push({ id: ++c.seq, pid: p.id, text, ts: now });
      if (c.chat.length > 200) c.chat.splice(0, c.chat.length - 200);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'court-next': {
      const c = room.q && room.q.court;
      if (room.phase !== 'qcourt' || !c) return json(res, 409, { error: 'Pas de tribunal.' });
      const judge = room.players.get(c.judgeId);
      if (!(p.id === c.judgeId || (isHost && (!judge || !isConnected(judge))))) return json(res, 403, { error: 'Seul le juge fait avancer le procès.' });
      if (c.stage === 'debat') courtOpenVote(room);
      else if (c.stage === 'vote') courtVerdict(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'revote': {
      const c = room.q && room.q.court;
      if (room.phase !== 'qcourt' || !c || c.stage !== 'verdict' || !c.result || c.result.guilty) return json(res, 409, { error: 'Un nouveau vote n\'est possible qu\'après un acquittement.' });
      if (!(isHost || p.id === c.judgeId)) return json(res, 403, { error: "Seul l'hôte ou le juge peut relancer le vote." });
      clearCourtTimer(room);
      const q = room.q;
      q.excludedId = c.accusedId;
      q.revote = true;
      q.votes = new Map();
      q.result = null;
      room.phase = 'qvote';
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'court-ballot': {
      const c = room.q && room.q.court;
      if (room.phase !== 'qcourt' || !c || c.stage !== 'vote') return json(res, 409, { error: 'Le vote est clos.' });
      if ([c.accusedId, c.procId, c.avocatId].includes(p.id)) return json(res, 403, { error: "L'accusé·e, le procureur et l'avocat·e ne votent pas." });
      if (!['coupable', 'innocent'].includes(body.choice)) return json(res, 400, { error: 'Choix invalide' });
      c.votes.set(p.id, body.choice);
      courtCheck(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'close': {
      if (!isHost) return json(res, 403, { error: "Seul l'hôte peut faire ça." });
      if (room.game === 'meilleure-reponse' && room.j) {
        if (room.phase === 'jask') jugeAsk(room, JUGE_QUESTIONS[crypto.randomInt(JUGE_QUESTIONS.length)]);
        else if (room.phase === 'janswer' && room.j.answers.size) jugeToPick(room);
        broadcast(room);
        return json(res, 200, { ok: true });
      }
      if (room.game === 'blackjack' && room.bj && room.phase === 'bjplay') {
        const b = room.bj;
        if (b.stage === 'bet' && Object.values(b.bets).some(x => x > 0)) bjDeal(room); // distribuer tout de suite
        else if (b.stage === 'insure') { for (const id of b.seats) if (b.ins[id] === undefined) b.ins[id] = 0; bjAfterInsurance(room); }
        else if (b.stage === 'play' && b.turn) { const c = bjCur(b); if (c) c.done = true; bjNext(room); } // passer le joueur qui traîne
        broadcast(room);
        return json(res, 200, { ok: true });
      }
      if (room.game === 'roulette' && room.ru && room.phase === 'ruplay') {
        if (room.ru.stage === 'bet' && Object.values(room.ru.bets).some(b => b.length)) ruSpin(room); // lancer la bille tout de suite
        broadcast(room);
        return json(res, 200, { ok: true });
      }
      if (room.game === 'conquete' && room.cq && room.phase === 'cqplay') {
        cqResolve(room); // « résoudre sans attendre »
        broadcast(room);
        return json(res, 200, { ok: true });
      }
      if (room.game === 'revision' && room.rv) {
        if (room.phase === 'rvq') rvReveal(room);
        else { rvClearTimer(room); room.phase = 'final'; }
        broadcast(room);
        return json(res, 200, { ok: true });
      }
      if ((room.game === 'purete' && room.pu) || (room.game === 'politique' && room.po)) {
        room.phase = 'final';
        broadcast(room);
        return json(res, 200, { ok: true });
      }
      if (room.game === 'meme' && room.mm) {
        if (room.phase === 'mmup') mmBegin(room);
        else if (room.phase === 'mmcap') mmToVote(room);
        else if (room.phase === 'mmvote') mmReveal(room);
        else if (room.phase === 'mmres') { mmClearTimer(room); room.phase = 'final'; }
        broadcast(room);
        return json(res, 200, { ok: true });
      }
      if (room.game === 'reponses' && room.ra) {
        if (room.phase === 'aw') raBegin(room);
        else if (room.phase === 'aa') raToVote(room);
        else if (room.phase === 'av') raReveal(room);
        else if (room.phase === 'ar') { raClearTimer(room); room.phase = 'final'; }
        broadcast(room);
        return json(res, 200, { ok: true });
      }
      if (room.game === 'imposteur' && room.im) {
        if (room.phase === 'iclue') imAddClue(room, imTurnPid(room), '…', true);
        else if (room.phase === 'ivote') imCloseVote(room);
        else if (room.phase === 'iguess') imFinish(room);
        broadcast(room);
        return json(res, 200, { ok: true });
      }
      if (room.game === 'qui-de-nous' && room.q) {
        if (room.phase === 'prompts') qdnBegin(room);
        else if (room.phase === 'qvote') qdnReveal(room);
        else if (room.phase === 'qresult' || room.phase === 'qcourt') { clearCourtTimer(room); room.phase = 'final'; }
        broadcast(room);
        return json(res, 200, { ok: true });
      }
      return json(res, 200, { ok: true });
    }
    case 'reveal': {
      if (!isHost) return json(res, 403, { error: "Seul l'hôte peut faire ça." });
      if (room.phase === 'question') { reveal(room); broadcast(room); }
      return json(res, 200, { ok: true });
    }
    case 'lobby': {
      if (!isHost) return json(res, 403, { error: "Seul l'hôte peut faire ça." });
      clearCourtTimer(room); imClearTimer(room); raClearTimer(room); msClearTimer(room); mmClearTimer(room); rvClearTimer(room); cqClearTimer(room); ruClearTimer(room); bjClearTimer(room);
      bankScores(room);
      if (SITE_GAMES.includes(body.game)) room.game = body.game; // changer de jeu en gardant le groupe
      room.phase = 'lobby'; room.question = null; room.votes = new Map(); room.round = 0; room.q = null; room.j = null; room.im = null; room.ra = null; room.ms = null; room.mm = null; room.pu = null; room.po = null; room.rv = null; room.cn = null; room.cq = null; room.ru = null; room.bj = null;
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'leave': {
      for (const c of p.conns) c.end();
      room.players.delete(p.id);
      room.votes.delete(p.id);
      if (isHost) { room.hostId = null; ensureHost(room); }
      checkProgress(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    default:
      return json(res, 404, { error: 'Action inconnue' });
  }
}

// ---------- fichiers statiques ----------
const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.json': 'application/json', '.webmanifest': 'application/manifest+json',
};
let INDEX_CACHE = null;
function indexHtml() {
  if (INDEX_CACHE) return INDEX_CACHE;
  let html = fs.readFileSync(path.join(PUBLIC_DIR, 'index.html'), 'utf8');
  const cfg = `<script>window.SITE = ${JSON.stringify({ mode: SITE_MODE, revisionUrl: REVISION_URL })};</script>`;
  if (SITE_MODE === 'revision') {
    html = html
      .replace(/<title>[^<]*<\/title>/, '<title>Fini les bêtises — réviser seul ou en groupe</title>')
      .replace('href="/favicon.svg"', 'href="/favicon-rev.svg"')
      .replace('<span class="brand-mark">🥱</span>', '<span class="brand-mark">📚</span>')
      .replace(/<span class="brand-name">[^<]*<\/span>/, '<span class="brand-name">Fini les bêtises</span>')
      .replace('<body>', '<body data-site="revision">')
      .replace('<script src="/app.js"></script>', `${cfg}<script src="/revision/engine.js"></script><script src="/revision/all.js"></script><script src="/app.js"></script>`);
  } else {
    html = html.replace('<script src="/app.js"></script>', `${cfg}<script src="/conquete-carte.js"></script><script src="/conquete-cartes.js"></script><script src="/app.js"></script>`);
  }
  return (INDEX_CACHE = html);
}
function serveStatic(req, res, url) {
  let rel = decodeURIComponent(url.pathname);
  if (rel === '/' || !path.extname(rel)) {
    res.writeHead(200, { 'Content-Type': MIME['.html'], 'Cache-Control': 'no-cache' });
    return res.end(indexHtml());
  }
  if (rel === '/revision/all.js') {
    res.writeHead(200, { 'Content-Type': MIME['.js'], 'Cache-Control': 'no-cache' });
    return res.end(REV_FILES.map(f => fs.readFileSync(path.join(REV_DIR, f), 'utf8')).join('\n;\n'));
  }
  const file = path.normalize(path.join(PUBLIC_DIR, rel));
  if (!file.startsWith(PUBLIC_DIR)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Introuvable'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    res.end(data);
  });
}

const REDIRECT_TO = (process.env.REDIRECT_TO || '').replace(/\/$/, ''); // ancienne adresse → nouvelle
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (REDIRECT_TO) { res.writeHead(301, { Location: REDIRECT_TO + req.url }); return res.end(); }
  try {
    if (url.pathname.startsWith('/api/')) return await handleApi(req, res, url);
    if (req.method === 'GET') return serveStatic(req, res, url);
    res.writeHead(405); res.end();
  } catch (e) {
    if (!res.headersSent) json(res, 400, { error: 'Requête invalide' });
  }
});
server.keepAliveTimeout = 65000;
server.requestTimeout = 0; // les flux SSE restent ouverts

module.exports = { setPublicUrl: u => { publicUrl = u; } };

server.listen(PORT, '0.0.0.0', () => {
  const nets = require('os').networkInterfaces();
  const lan = Object.values(nets).flat().find(n => n && n.family === 'IPv4' && !n.internal);
  console.log(`\n🎲  Mini-jeux lancé !`);
  console.log(`   Sur cet ordi     : http://localhost:${PORT}`);
  if (lan) console.log(`   Même Wi-Fi       : http://${lan.address}:${PORT}`);
  console.log('');
});
