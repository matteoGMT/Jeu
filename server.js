// Mini-jeux entre potes — serveur temps réel sans dépendance (Node.js >= 18)
// Temps réel : Server-Sent Events (serveur -> navigateurs) + requêtes POST (navigateurs -> serveur).

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { QUESTIONS } = require('./questions');
const { ACCUSATIONS } = require('./accusations');
const { PROPOSITIONS } = require('./propositions');
const { JUGE_QUESTIONS } = require('./questions-juge');
const GAMES = ['tu-preferes', 'tribunal', 'qui-de-nous', 'meilleure-reponse', 'proces'];
const createProces = require('./proces/logique');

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
  } while (rooms.has(code));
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
function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', c => {
      size += c.length;
      if (size > 400000) { reject(new Error('too big')); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => {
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
    game: GAMES.includes(game) ? game : 'tu-preferes',
    hostId: null,
    phase: 'lobby',          // lobby | question | reveal  (tribunal : lobby | accuse | trial | verdict)
    round: 0,
    players: new Map(),      // id -> { id, token, name, conns:Set, lastSeen, joinedAt }
    votes: new Map(),        // id -> 'a' | 'b'
    useBase: true,
    custom: [],              // questions perso [{a,b}]
    deck: [],
    question: null,
    history: [],             // derniers résultats
    // Tribunal
    trialSeconds: 120,
    t: null,                 // état de l'affaire en cours
    record: new Map(),       // id -> { guilty, acquitted } (casier judiciaire)
    accusedQueue: [],
    msgSeq: 0,
    // Qui de nous ?
    qBase: true,             // ajouter des propositions surprises
    q: null,
    trialHistory: [],        // affaires de la partie en cours
    j: null,                 // Meilleure Réponse
    lastActivity: Date.now(),
  };
  rooms.set(room.code, room);
  return room;
}

function addPlayer(room, name) {
  const p = { id: rid(6), token: rid(16), name, conns: new Set(), lastSeen: Date.now(), joinedAt: Date.now() };
  room.players.set(p.id, p);
  if (!room.hostId) room.hostId = p.id;
  return p;
}

const isConnected = p => p.conns.size > 0;
const connectedPlayers = room => [...room.players.values()].filter(isConnected);

function buildDeck(room) {
  const pool = [...(room.useBase ? QUESTIONS : []), ...room.custom];
  room.deck = shuffle(pool.length ? pool : QUESTIONS);
}

function nextQuestion(room) {
  if (!room.deck.length) buildDeck(room);
  room.question = room.deck.pop();
  room.votes = new Map();
  room.round += 1;
  room.phase = 'question';
}

function checkProgress(room) {
  if (room.game === 'tribunal') return tribunalCheckSubmissions(room);
  if (room.game === 'qui-de-nous') return qdnCheck(room);
  if (room.game === 'meilleure-reponse') return jugeCheck(room);
  if (room.game === 'proces') return PR.onPresenceChange(room);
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

// ---------- Tribunal ----------
function clearTrialTimer(room) { if (room.t && room.t.timer) { clearTimeout(room.t.timer); room.t.timer = null; } }

function systemMsg(room, text) {
  room.t.chat.push({ id: ++room.msgSeq, pid: null, text, ts: Date.now() });
}

function tribunalStartRound(room) {
  clearTrialTimer(room);
  const online = connectedPlayers(room);
  let accusedId = null;
  while (!accusedId) {
    if (!room.accusedQueue.length) room.accusedQueue = shuffle(online.map(p => p.id));
    const id = room.accusedQueue.pop();
    const p = room.players.get(id);
    if (p && isConnected(p)) accusedId = id;
  }
  room.round += 1;
  room.phase = 'accuse';
  room.t = { accusedId, submissions: new Map(), accusation: null, authorId: null, chat: [], votes: new Map(), endsAt: null, timer: null, result: null };
}

function tribunalCheckSubmissions(room) {
  if (room.phase !== 'accuse' || !room.t) return;
  const jurors = connectedPlayers(room).filter(p => p.id !== room.t.accusedId);
  if (jurors.length && jurors.every(p => room.t.submissions.has(p.id))) tribunalOpenTrial(room);
}

function tribunalOpenTrial(room) {
  const t = room.t;
  const subs = [...t.submissions.entries()];
  if (subs.length) {
    const [authorId, text] = subs[crypto.randomInt(subs.length)];
    t.accusation = text; t.authorId = authorId;
  } else {
    t.accusation = ACCUSATIONS[crypto.randomInt(ACCUSATIONS.length)]; t.authorId = null;
  }
  room.phase = 'trial';
  t.endsAt = Date.now() + room.trialSeconds * 1000;
  clearTrialTimer(room);
  t.timer = setTimeout(() => {
    if (room.phase === 'trial' && room.t === t) { tribunalVerdict(room); broadcast(room); }
  }, room.trialSeconds * 1000 + 300);
  const accused = room.players.get(t.accusedId);
  systemMsg(room, `L'audience est ouverte. ${accused ? accused.name : "L'accusé·e"} a la parole pour se défendre.`);
}

function tribunalVerdict(room) {
  const t = room.t;
  clearTrialTimer(room);
  let guilty = 0, innocent = 0;
  for (const v of t.votes.values()) v === 'guilty' ? guilty++ : innocent++;
  const isGuilty = guilty > innocent;
  t.result = { guilty, innocent, isGuilty };
  const rec = room.record.get(t.accusedId) || { guilty: 0, acquitted: 0 };
  isGuilty ? rec.guilty++ : rec.acquitted++;
  room.record.set(t.accusedId, rec);
  room.trialHistory.push({ round: room.round, accusedId: t.accusedId, accusation: t.accusation, authorId: t.authorId, guilty, innocent, isGuilty });
  room.phase = 'verdict';
}

function tribunalState(room) {
  const t = room.t;
  if (!t) return null;
  const jurors = connectedPlayers(room).filter(p => p.id !== t.accusedId);
  const done = room.phase === 'verdict';
  return {
    accusedId: t.accusedId,
    accusation: room.phase === 'accuse' ? null : t.accusation,
    authorId: done ? t.authorId : null,
    submittedCount: t.submissions.size,
    jurorsCount: jurors.length,
    votesCount: t.votes.size,
    endsAt: t.endsAt,
    chat: t.chat,
    result: done ? t.result : null,
    allAccusations: done ? [...t.submissions.entries()].map(([pid, text]) => ({ pid, text })) : null,
  };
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
  q.result = { counts, winners, gained, max };
  q.history = q.history || [];
  q.history.push({ text: q.current.text, winners });
  room.phase = 'qresult';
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
    result: room.phase === 'qresult' ? q.result : null,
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

// ---------- Résultats finaux ----------
function finalState(room) {
  switch (room.game) {
    case 'tu-preferes': return { rounds: room.history };
    case 'tribunal': return { cases: room.trialHistory };
    case 'qui-de-nous': return room.q ? { scores: Object.fromEntries(room.q.scores), history: room.q.history || [] } : { scores: {}, history: [] };
    case 'proces': return PR.finalState(room);
    case 'meilleure-reponse': return room.j ? { scores: Object.fromEntries(room.j.scores), history: room.j.history } : { scores: {}, history: [] };
  }
  return null;
}

function publicState(room) {
  const revealed = room.phase === 'reveal' || room.phase === 'verdict';
  const trib = room.game === 'tribunal' && room.t;
  const qdn = room.game === 'qui-de-nous' && room.q;
  let voteMap = trib ? (room.phase === 'accuse' ? room.t.submissions : room.t.votes) : room.votes;
  if (qdn) voteMap = room.phase === 'prompts' ? new Map([...room.q.ready].map(id => [id, true])) : room.q.votes;
  if (room.game === 'meilleure-reponse' && room.j) voteMap = room.phase === 'janswer' ? room.j.answers : new Map();
  if (room.game === 'proces') voteMap = new Map(room.pr && room.pr.trial && room.phase === 'proces' && room.pr.trial.stage === 'vote' ? Object.keys(room.pr.trial.votes).map(id => [id, true]) : []);
  const revealedQ = room.phase === 'qresult';
  const players = [...room.players.values()]
    .sort((x, y) => x.joinedAt - y.joinedAt)
    .map(p => ({
      id: p.id,
      name: p.name,
      look: p.look || null,
      connected: isConnected(p),
      isHost: p.id === room.hostId,
      hasVoted: voteMap.has(p.id),
      vote: (revealed && !(trib && room.phase === 'accuse')) || revealedQ ? (voteMap.get(p.id) || null) : null, // votes cachés avant la révélation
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
    useBase: room.useBase,
    customCount: room.custom.length,
    baseCount: QUESTIONS.length,
    trialSeconds: room.trialSeconds,
    trial: room.game === 'tribunal' ? tribunalState(room) : null,
    qdn: room.game === 'qui-de-nous' ? qdnState(room) : null,
    juge: room.game === 'meilleure-reponse' ? jugeState(room) : null,
    final: room.phase === 'final' ? finalState(room) : null,
    proces: room.game === 'proces' ? PR.publicState(room) : null,
    qBase: room.qBase,
    record: Object.fromEntries(room.record),
    serverNow: Date.now(),
  };
}

function emit(room, event, data) {
  const payload = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
  for (const p of room.players.values()) for (const res of p.conns) res.write(payload);
}
const PR = createProces({ broadcast: r => broadcast(r), emit, connectedPlayers, isConnected });

const LOOK = {
  color: ['#ff6b5b', '#ffb547', '#c6f432', '#4ade80', '#2dd4bf', '#7cc4ff', '#a78bfa', '#ff7ad9', '#f5f0e6', '#8b7355'],
  pattern: ['uni', 'rayures', 'pois', 'carreaux', 'zigzag'],
  accessory: ['aucun', 'melon', 'lunettes', 'noeud', 'moustache', 'couronne', 'bonnet'],
  expression: ['content', 'fache', 'choque', 'malin', 'blase'],
};
function cleanLook(l) {
  if (!l || typeof l !== 'object') return null;
  const out = {};
  for (const k of Object.keys(LOOK)) out[k] = LOOK[k].includes(l[k]) ? l[k] : LOOK[k][0];
  return out;
}

function broadcast(room) {
  room.lastActivity = Date.now();
  const state = publicState(room);
  for (const p of room.players.values()) {
    let myVote = room.votes.get(p.id) || null, mySubmission = null;
    if (room.game === 'tribunal' && room.t) {
      myVote = room.t.votes.get(p.id) || null;
      mySubmission = room.t.submissions.get(p.id) || null;
    }
    let myAnswer = null, myAnswerId = null;
    if (room.game === 'meilleure-reponse' && room.j) {
      myAnswer = room.j.answers.get(p.id) || null;
      const mine = room.j.list.find(x => x.pid === p.id);
      myAnswerId = mine ? mine.id : null;
    }
    let myProps = null;
    if (room.game === 'qui-de-nous' && room.q) {
      myVote = room.q.votes.get(p.id) || null;
      myProps = room.q.props.filter(x => x.pid === p.id).map(x => ({ id: x.id, text: x.text }));
    }
    const payload = `event: state\ndata: ${JSON.stringify({ ...state, you: p.id, myVote, mySubmission, myProps, myAnswer, myAnswerId, procesMe: room.game === 'proces' ? PR.privateState(room, p.id) : null })}\n\n`;
    for (const res of p.conns) res.write(payload);
  }
}

function ensureHost(room) {
  const host = room.players.get(room.hostId);
  if (host && isConnected(host)) return false;
  const candidate = connectedPlayers(room).sort((x, y) => x.joinedAt - y.joinedAt)[0];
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
    if (connectedPlayers(room).length === 0 && now - room.lastActivity > ROOM_IDLE_MS) { clearTrialTimer(room); PR.clear(room); rooms.delete(room.code); }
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
  if (parts[1] === 'config') return json(res, 200, { publicUrl });
  if (parts[1] !== 'rooms') return json(res, 404, { error: 'Introuvable' });

  // Créer un groupe
  if (req.method === 'POST' && parts.length === 2) {
    const body = await readBody(req);
    const name = cleanName(body.name);
    if (!name) return json(res, 400, { error: 'Choisis un pseudo.' });
    const room = createRoom(body.game);
    const p = addPlayer(room, name);
    p.look = cleanLook(body.look);
    return json(res, 200, { code: room.code, playerId: p.id, token: p.token });
  }

  const code = String(parts[2] || '').toUpperCase();
  const room = rooms.get(code);
  const action = parts[3];
  if (!room) return json(res, 404, { error: "Ce groupe n'existe pas (ou plus)." });

  // Infos publiques (avant de rejoindre)
  // Image d'une carte perso (servie à part pour ne pas alourdir l'état temps réel)
  if (req.method === 'GET' && action === 'img') {
    const img = PR.cardImage(room, String(parts[4] || ''));
    if (!img) return json(res, 404, { error: 'Image introuvable' });
    res.writeHead(200, { 'Content-Type': img.type, 'Cache-Control': 'public, max-age=86400' });
    return res.end(img.data);
  }
  if (req.method === 'GET' && !action) {
    const token = url.searchParams.get('token');
    return json(res, 200, {
      code: room.code, game: room.game, players: room.players.size,
      host: room.players.get(room.hostId)?.name || null,
      valid: !!auth(room, token),
    });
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
  const body = await readBody(req);

  if (action === 'join') {
    const name = cleanName(body.name);
    if (!name) return json(res, 400, { error: 'Choisis un pseudo.' });
    if (room.players.size >= MAX_PLAYERS) return json(res, 409, { error: 'Le groupe est plein.' });
    const taken = [...room.players.values()].some(p => p.name.toLowerCase() === name.toLowerCase());
    if (taken) return json(res, 409, { error: 'Ce pseudo est déjà pris dans ce groupe.' });
    const p = addPlayer(room, name);
    p.look = cleanLook(body.look);
    broadcast(room);
    return json(res, 200, { code: room.code, playerId: p.id, token: p.token });
  }

  const p = auth(room, body.token);
  if (!p) return json(res, 403, { error: 'Session invalide' });
  const isHost = p.id === room.hostId;

  switch (action) {
    case 'settings': {
      if (!isHost) return json(res, 403, { error: "Seul l'hôte peut faire ça." });
      if (GAMES.includes(body.game) && room.phase === 'lobby') room.game = body.game;
      if (Number.isFinite(body.trialSeconds)) room.trialSeconds = Math.max(30, Math.min(600, Math.round(body.trialSeconds)));
      if (typeof body.useBase === 'boolean') room.useBase = body.useBase;
      if (typeof body.qBase === 'boolean') room.qBase = body.qBase;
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
      const prJudge = action === 'next' && room.game === 'proces' && room.pr && room.pr.trial && room.pr.trial.judgeId === p.id;
      if (!isHost && !prJudge) return json(res, 403, { error: "Seul l'hôte peut faire ça." });
      if (action === 'start' && room.phase !== 'lobby' && room.phase !== 'final') return json(res, 200, { ok: true });
      const fresh = action === 'start' || room.phase === 'final';
      if (room.game === 'proces') {
        const err = fresh ? PR.start(room) : PR.next(room, isHost, p.id);
        if (err) return json(res, 409, { error: err });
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
        else if (room.phase === 'qresult') qdnNext(room);
        broadcast(room);
        return json(res, 200, { ok: true });
      }
      if (room.game === 'tribunal') {
        if (connectedPlayers(room).length < 2) return json(res, 409, { error: 'Il faut au moins 2 joueurs pour un procès.' });
        if (fresh) room.trialHistory = [];
        tribunalStartRound(room);
        broadcast(room);
        return json(res, 200, { ok: true });
      }
      if (fresh) { buildDeck(room); room.history = []; room.round = 0; }
      nextQuestion(room);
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
    // --- Tribunal ---
    case 'accuse': {
      if (room.game !== 'tribunal' || room.phase !== 'accuse') return json(res, 409, { error: "Ce n'est plus le moment d'accuser." });
      if (p.id === room.t.accusedId) return json(res, 403, { error: "Tu ne peux pas t'accuser toi-même." });
      const text = unquote(String(body.text || '').replace(/\s+/g, ' ')).slice(0, 220);
      if (text.length < 3) return json(res, 400, { error: 'Écris une vraie accusation.' });
      room.t.submissions.set(p.id, text);
      tribunalCheckSubmissions(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'chat': {
      if (room.game !== 'tribunal' || room.phase !== 'trial') return json(res, 409, { error: "L'audience est fermée." });
      const text = String(body.text || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 300);
      if (!text) return json(res, 400, { error: 'Message vide' });
      const now = Date.now();
      if (p.lastMsg && now - p.lastMsg < 500) return json(res, 429, { error: 'Doucement, maître !' });
      p.lastMsg = now;
      room.t.chat.push({ id: ++room.msgSeq, pid: p.id, text, ts: now });
      if (room.t.chat.length > 200) room.t.chat.splice(0, room.t.chat.length - 200);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'jury': {
      if (room.game !== 'tribunal' || room.phase !== 'trial') return json(res, 409, { error: 'Le vote est clos.' });
      if (p.id === room.t.accusedId) return json(res, 403, { error: "L'accusé·e ne vote pas." });
      if (body.choice !== 'guilty' && body.choice !== 'innocent') return json(res, 400, { error: 'Choix invalide' });
      room.t.votes.set(p.id, body.choice);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    // --- Finir le jeu (tous les jeux) ---
    case 'finish': {
      if (!isHost) return json(res, 403, { error: "Seul l'hôte peut faire ça." });
      if (room.phase !== 'lobby') { clearTrialTimer(room); PR.clear(room); room.phase = 'final'; broadcast(room); }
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
      room.q.votes.set(p.id, body.target);
      qdnCheck(room);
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
      if (room.game === 'qui-de-nous' && room.q) {
        if (room.phase === 'prompts') qdnBegin(room);
        else if (room.phase === 'qvote') qdnReveal(room);
        else if (room.phase === 'qresult') room.phase = 'final';
        broadcast(room);
        return json(res, 200, { ok: true });
      }
      if (room.phase === 'accuse') tribunalOpenTrial(room);
      else if (room.phase === 'trial') tribunalVerdict(room);
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    case 'reveal': {
      if (!isHost) return json(res, 403, { error: "Seul l'hôte peut faire ça." });
      if (room.phase === 'question') { reveal(room); broadcast(room); }
      return json(res, 200, { ok: true });
    }
    case 'lobby': {
      if (!isHost) return json(res, 403, { error: "Seul l'hôte peut faire ça." });
      clearTrialTimer(room); PR.clear(room); room.pr = null;
      if (GAMES.includes(body.game)) room.game = body.game; // changer de jeu en gardant le groupe
      room.phase = 'lobby'; room.question = null; room.votes = new Map(); room.round = 0; room.t = null; room.q = null; room.j = null;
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
    case 'look': {
      const look = cleanLook(body.look);
      if (!look) return json(res, 400, { error: 'Apparence invalide' });
      p.look = look;
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    default: {
      if (action && action.startsWith('pr-')) {
        if (room.game !== 'proces') return json(res, 409, { error: "Ce n'est pas le bon jeu." });
        const r = PR.action(room, p, action, body, isHost);
        if (!r) return json(res, 404, { error: 'Action inconnue' });
        const [status, msg] = r;
        if (status === 204) { res.writeHead(204); return res.end(); }
        if (status !== 200) return json(res, status, { error: msg || 'Refusé' });
        broadcast(room);
        return json(res, 200, { ok: true, rev: room.prDeck ? room.prDeck.rev : undefined });
      }
      return json(res, 404, { error: 'Action inconnue' });
    }
  }
}

// ---------- fichiers statiques ----------
const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.json': 'application/json', '.webmanifest': 'application/manifest+json',
};
function serveStatic(req, res, url) {
  let rel = decodeURIComponent(url.pathname);
  if (rel === '/' || !path.extname(rel)) rel = '/index.html'; // SPA
  const file = path.normalize(path.join(PUBLIC_DIR, rel));
  if (!file.startsWith(PUBLIC_DIR)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Introuvable'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    res.end(data);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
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
