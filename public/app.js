/* Soirée Sombre — client */
(() => {
  'use strict';

  // ---------- catalogue des jeux ----------
  const GAMES = [
    { id: 'tu-preferes', title: 'Tu préfères ?', tag: 'Disponible', art: 'A/B', eyebrow: 'Humour noir',
      desc: 'Deux options horribles, un seul choix. Les votes restent cachés jusqu\'à ce que tout le monde ait répondu.',
      long: 'Deux options atroces. Chacun vote en secret. Quand tout le monde a répondu, on découvre qui a choisi quoi.' },
    { id: 'tribunal', title: 'Le Tribunal', tag: 'Nouveau', art: '⚖', eyebrow: 'Procès entre potes',
      desc: 'Un pote est accusé d\'un crime inventé par les autres. Il se défend en direct, le jury tranche : coupable ou innocent ?',
      long: 'À chaque affaire, un joueur passe au banc des accusés. Les autres rédigent l\'acte d\'accusation, l\'accusé se défend dans le chat de l\'audience, et le jury vote en secret.' },
    { id: 'qui-de-nous', title: 'Qui de nous ?', tag: 'Nouveau', art: '?!', eyebrow: 'Votes entre potes',
      desc: 'Chacun écrit ses « Qui de nous… », puis tout le monde désigne un pote. Vote avec la majorité pour marquer des points.',
      long: 'Chacun écrit en secret ses propositions (« …finira en prison »). Ensuite, elles tombent une par une : tout le monde désigne un joueur. Ceux qui votent avec la majorité gagnent 1 point.' },
    { id: 'meilleure-reponse', title: 'Meilleure Réponse', tag: 'Nouveau', art: 'Q?', eyebrow: 'Le juge tranche',
      desc: 'Un juge pose une question, les autres répondent en secret. Il choisit sa réponse préférée sans savoir qui l\'a écrite.',
      long: 'À chaque manche, un joueur devient le juge et pose une question. Les autres y répondent en secret. Le juge découvre les réponses de façon anonyme et choisit sa préférée : son auteur gagne 1 point.' },
    { id: 'proces', title: 'Objection, Moufle !', tag: 'Nouveau', art: '🧤', eyebrow: 'Grand procès absurde',
      desc: 'Juge, procureur, avocat, témoins, journaliste… Des procès absurdes à coups de preuves improbables. Dès 3 joueurs.',
      long: 'Incarnez des moufles dans un tribunal complètement absurde. Le procureur accuse, la défense contre-attaque avec des cartes de preuve improbables, témoins et journaliste s\'en mêlent, le jury vote et le juge tranche. Les rôles tournent à chaque procès.' },
    { id: null, title: 'Jamais je n\'ai', tag: 'Bientôt', art: '0/1', desc: 'Les aveux qu\'on regrette le lendemain.' },
  ];
  const gameInfo = id => GAMES.find(g => g.id === id) || GAMES[0];

  const $app = document.getElementById('app');
  const $topRight = document.getElementById('topbar-right');
  const $toast = document.getElementById('toast');

  // ---------- helpers ----------
  function h(tag, attrs = {}, ...children) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (k === 'style') el.style.cssText = v;
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const c of children.flat()) {
      if (c == null || c === false) continue;
      el.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return el;
  }
  const store = (() => {
    const mem = {};
    return {
      get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return mem[k] ?? null; } },
      set(k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
      del(k) { delete mem[k]; try { localStorage.removeItem(k); } catch {} },
    };
  })();
  const sessionKey = code => 'ss:session:' + code;
  let toastTimer;
  function toast(msg) {
    $toast.textContent = msg; $toast.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => ($toast.hidden = true), 2400);
  }
  async function api(path, body) {
    const res = await fetch('/api' + path, body === undefined ? {} : {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(data.error || 'Erreur réseau'), { status: res.status });
    return data;
  }
  const COLORS = ['#ff4d3d', '#c6f432', '#ffb547', '#7cc4ff', '#ff7ad9', '#a78bfa', '#4ade80', '#fb923c', '#f472b6', '#2dd4bf'];
  function colorFor(id) { let n = 0; for (const c of id) n = (n * 31 + c.charCodeAt(0)) >>> 0; return COLORS[n % COLORS.length]; }
  function avatar(p) {
    if (S && S.game === 'proces' && window.ProcesUI) return window.ProcesUI.mouf(p, 30);
    return h('span', { class: 'avatar', style: `background:${colorFor(p.id)}` }, (p.name[0] || '?').toUpperCase());
  }
  const myLook = () => { let l = store.get('ss:look'); if (!l && window.Moufle) { l = window.Moufle.random(); store.set('ss:look', l); } return l; };
  // Lien public (tunnel) fourni par le lanceur quand on joue depuis son ordi
  const isLocal = /^(localhost|127\.|192\.168\.|10\.|172\.)/.test(location.hostname);
  let publicUrl = null;
  async function pollConfig() {
    try { const c = await api('/config'); if (c.publicUrl && c.publicUrl !== publicUrl) { publicUrl = c.publicUrl; if (S) renderRoom(); } } catch {}
    if (isLocal && !publicUrl) setTimeout(pollConfig, 3000);
  }
  pollConfig();
  const shareBase = () => (isLocal && publicUrl ? publicUrl : location.origin);
  const inviteUrl = code => `${shareBase()}/#/salon/${code}`;
  const lc = s => (/^[A-ZÀ-Ý][a-zà-ÿ]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s);
  const normCode = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);

  // ---------- routeur ----------
  let live = null; // connexion SSE courante
  function stopLive() { if (live) { live.close(); live = null; } }

  function route() {
    const hash = location.hash.replace(/^#/, '') || '/';
    const parts = hash.split('/').filter(Boolean);
    if (parts[0] !== 'salon') stopLive();
    $topRight.replaceChildren();
    window.scrollTo(0, 0);
    if (parts[0] === 'salon' && parts[1]) return viewRoom(normCode(parts[1]));
    if (['tu-preferes', 'tribunal', 'qui-de-nous', 'meilleure-reponse', 'proces'].includes(parts[0])) return viewGameEntry(parts[0]);
    return viewHome();
  }
  window.addEventListener('hashchange', route);

  // ---------- accueil ----------
  function viewHome() {
    const last = store.get('ss:last');
    const lastSession = last && store.get(sessionKey(last));
    const joinCode = h('input', { class: 'input code', maxlength: 5, placeholder: 'CODE', autocapitalize: 'characters', autocomplete: 'off', spellcheck: 'false', 'aria-label': 'Code du groupe' });
    joinCode.addEventListener('input', () => { joinCode.value = normCode(joinCode.value); });
    const joinBar = h('form', { class: 'join-bar', onsubmit: e => {
      e.preventDefault(); const c = normCode(joinCode.value);
      if (c.length !== 5) return toast('Le code fait 5 caractères.');
      location.hash = '#/salon/' + c;
    } }, joinCode, h('button', { class: 'btn', type: 'submit' }, 'Rejoindre un groupe'));
    $app.replaceChildren(
      lastSession ? h('a', { class: 'resume', href: '#/salon/' + last },
        h('span', { class: 'resume-dot' }), h('span', {}, h('b', {}, 'Revenir à mon groupe'), h('small', {}, `Groupe ${last}`)), h('span', { class: 'cta' }, '→')) : null,
      h('section', { class: 'hero' },
        h('span', { class: 'eyebrow' }, '● Mini-jeux entre potes'),
        h('h1', {}, 'Des jeux ', h('em', {}, 'pas très moraux'), ' pour vos soirées.'),
        h('p', {}, 'Crée un groupe, envoie le lien à tes amis, puis enchaînez les jeux sans jamais réinviter personne. Pas de compte, juste un pseudo.'),
        joinBar,
      ),
      h('div', { class: 'section-title' }, h('h2', {}, 'Choisis un jeu')),
      h('div', { class: 'games' }, GAMES.map(g => {
        const inner = [
          h('span', { class: 'tag' }, g.tag),
          h('h3', {}, g.title),
          h('p', {}, g.desc),
          g.id ? h('span', { class: 'cta' }, 'Jouer →') : null,
          h('span', { class: 'art', 'aria-hidden': 'true' }, g.art),
        ];
        return g.id ? h('a', { class: 'game-card', href: '#/' + g.id }, inner) : h('div', { class: 'game-card soon' }, inner);
      })),
      h('section', { class: 'how' },
        h('div', {}, h('b', {}, '1'), h('p', {}, 'Un joueur crée un groupe privé et obtient un code.')),
        h('div', {}, h('b', {}, '2'), h('p', {}, 'Les potes rejoignent avec le lien ou le code et un pseudo.')),
        h('div', {}, h('b', {}, '3'), h('p', {}, 'Tout le monde vote en secret, puis les choix sont révélés.')),
      ),
      h('p', { class: 'disclaimer' }, 'Humour noir assumé — à jouer entre adultes consentants.'),
    );
  }

  // ---------- créer / rejoindre ----------
  function viewGameEntry(gameId = 'tu-preferes', prefillCode = '') {
    const G = gameInfo(gameId);
    const lastName = store.get('ss:name') || '';
    const createName = h('input', { class: 'input', id: 'c-name', maxlength: 20, placeholder: 'Ton pseudo', value: lastName, autocomplete: 'nickname' });
    const createErr = h('p', { class: 'error' });
    const createBtn = h('button', { class: 'btn accent block', type: 'submit' }, 'Créer le groupe');

    const joinName = h('input', { class: 'input', id: 'j-name', maxlength: 20, placeholder: 'Ton pseudo', value: lastName, autocomplete: 'nickname' });
    const joinCode = h('input', { class: 'input code', id: 'j-code', maxlength: 5, placeholder: 'CODE', value: prefillCode, autocapitalize: 'characters', autocomplete: 'off', spellcheck: 'false' });
    joinCode.addEventListener('input', () => { joinCode.value = normCode(joinCode.value); });
    const joinErr = h('p', { class: 'error' });
    const joinBtn = h('button', { class: 'btn block', type: 'submit' }, 'Rejoindre');

    async function onCreate(e) {
      e.preventDefault(); createErr.textContent = '';
      const name = createName.value.trim();
      if (!name) return (createErr.textContent = 'Choisis un pseudo.');
      createBtn.disabled = true;
      try {
        const r = await api('/rooms', { name, game: G.id, look: myLook() });
        store.set('ss:name', name);
        store.set(sessionKey(r.code), { token: r.token, playerId: r.playerId });
        location.hash = '#/salon/' + r.code;
      } catch (err) { createErr.textContent = err.message; createBtn.disabled = false; }
    }
    async function onJoin(e) {
      e.preventDefault(); joinErr.textContent = '';
      const name = joinName.value.trim(); const code = normCode(joinCode.value);
      if (code.length !== 5) return (joinErr.textContent = 'Le code fait 5 caractères.');
      if (!name) return (joinErr.textContent = 'Choisis un pseudo.');
      joinBtn.disabled = true;
      try {
        const r = await api(`/rooms/${code}/join`, { name, look: myLook() });
        store.set('ss:name', name);
        store.set(sessionKey(r.code), { token: r.token, playerId: r.playerId });
        location.hash = '#/salon/' + r.code;
      } catch (err) { joinErr.textContent = err.message; joinBtn.disabled = false; }
    }

    $app.replaceChildren(
      h('a', { class: 'back', href: '#/' }, '← Tous les jeux'),
      h('div', { class: 'game-head' },
        h('span', { class: 'eyebrow' }, '● ' + G.eyebrow),
        h('h1', {}, G.title),
        h('p', {}, G.long),
      ),
      h('div', { class: 'panels' },
        h('form', { class: 'panel', onsubmit: onCreate },
          h('h2', {}, 'Créer un groupe'),
          h('p', { class: 'sub' }, 'Tu seras l\'hôte : tu lances la partie et fais avancer le jeu.'),
          h('label', { class: 'field', for: 'c-name' }, h('span', { class: 'label' }, 'Pseudo'), createName),
          createErr, createBtn,
        ),
        h('form', { class: 'panel', onsubmit: onJoin },
          h('h2', {}, 'Rejoindre'),
          h('p', { class: 'sub' }, 'Entre le code que ton pote t\'a envoyé.'),
          h('label', { class: 'field', for: 'j-code' }, h('span', { class: 'label' }, 'Code du groupe'), joinCode),
          h('label', { class: 'field', for: 'j-name' }, h('span', { class: 'label' }, 'Pseudo'), joinName),
          joinErr, joinBtn,
        ),
      ),
    );
  }

  // ---------- groupe ----------
  async function viewRoom(code) {
    stopLive();
    $app.replaceChildren(h('div', { class: 'waiting' }, h('div', { class: 'spinner' }), 'Connexion au groupe…'));
    const session = store.get(sessionKey(code));
    let info;
    try { info = await api(`/rooms/${code}${session ? '?token=' + encodeURIComponent(session.token) : ''}`); }
    catch (err) {
      store.del(sessionKey(code));
      $app.replaceChildren(h('div', { class: 'center-box stack card', style: 'text-align:center' },
        h('h2', {}, 'Groupe introuvable'),
        h('p', { class: 'hint' }, err.message),
        h('a', { class: 'btn accent', href: '#/tu-preferes' }, 'Créer ou rejoindre un groupe'),
      ));
      return;
    }
    if (!session || !info.valid) { store.del(sessionKey(code)); return viewJoinInvite(code, info); }
    connect(code, session);
  }

  function viewJoinInvite(code, info) {
    const name = h('input', { class: 'input', maxlength: 20, placeholder: 'Ton pseudo', value: store.get('ss:name') || '', autocomplete: 'nickname', id: 'inv-name' });
    const err = h('p', { class: 'error' });
    const btn = h('button', { class: 'btn accent block', type: 'submit' }, 'Entrer dans le groupe');
    async function submit(e) {
      e.preventDefault(); err.textContent = '';
      const n = name.value.trim(); if (!n) return (err.textContent = 'Choisis un pseudo.');
      btn.disabled = true;
      try {
        const r = await api(`/rooms/${code}/join`, { name: n, look: myLook() });
        store.set('ss:name', n);
        store.set(sessionKey(code), { token: r.token, playerId: r.playerId });
        connect(code, { token: r.token, playerId: r.playerId });
      } catch (e2) { err.textContent = e2.message; btn.disabled = false; }
    }
    $app.replaceChildren(h('form', { class: 'center-box panel', onsubmit: submit },
      h('span', { class: 'eyebrow' }, '● Invitation'),
      h('h2', {}, info.host ? `${info.host} t'invite dans son groupe` : 'Rejoins le groupe'),
      h('p', { class: 'sub' }, `Groupe ${code} · ${info.players} joueur${info.players > 1 ? 's' : ''} déjà là · jeu : ${gameInfo(info.game).title}`),
      h('label', { class: 'field', for: 'inv-name' }, h('span', { class: 'label' }, 'Pseudo'), name),
      err, btn,
    ));
    setTimeout(() => name.focus(), 50);
  }

  // État du groupe côté client
  let S = null;            // dernier état reçu
  let ctx = null;          // { code, token }
  let lobbyEl = null;      // réglages de l'hôte conservés entre les rendus
  let customDraft = null;
  let connBanner = null;

  function connect(code, session) {
    stopLive();
    ctx = { code, token: session.token };
    store.set('ss:last', code);
    S = null; lobbyEl = null; customDraft = null; connBanner = null;
    const es = new EventSource(`/api/rooms/${code}/events?token=${encodeURIComponent(session.token)}`);
    live = es;
    es.addEventListener('react', e => { try { window.ProcesUI && window.ProcesUI.react(JSON.parse(e.data)); } catch {} });
    es.addEventListener('state', e => {
      connBanner = null;
      S = JSON.parse(e.data);
      if (S.serverNow) clockOffset = S.serverNow - Date.now();
      renderRoom();
    });
    es.onerror = async () => {
      if (live !== es) return;
      connBanner = 'Connexion perdue — reconnexion…';
      if (S) renderRoom();
      // Vérifie si la session est encore valable (groupe supprimé, joueur retiré…)
      try {
        const info = await api(`/rooms/${code}?token=${encodeURIComponent(session.token)}`);
        if (!info.valid) { stopLive(); store.del(sessionKey(code)); viewJoinInvite(code, info); }
      } catch (err) {
        if (err.status === 404) { stopLive(); store.del(sessionKey(code)); viewRoom(code); }
      }
    };
  }

  const act = async (action, body = {}) => {
    try { await api(`/rooms/${ctx.code}/${action}`, { token: ctx.token, ...body }); }
    catch (err) { toast(err.message); }
  };

  async function copyInvite() {
    const url = inviteUrl(S.code);
    if (navigator.share && matchMedia('(pointer: coarse)').matches) {
      const t = gameInfo(S.game).title;
      try { await navigator.share({ title: t, text: `Rejoins mon groupe « ${t} » (code ${S.code})`, url }); return; } catch {}
    }
    try { await navigator.clipboard.writeText(url); toast('Lien copié !'); }
    catch { prompt('Copie ce lien :', url); }
  }

  function leave() {
    if (!confirmLeave()) return;
    act('leave');
    stopLive(); store.del(sessionKey(ctx.code)); store.del('ss:last');
    location.hash = '#/';
  }
  function confirmLeave() { return window.confirm('Quitter le groupe ?'); }

  let shell = null;
  let procView = null;    // salle d'audience d'« Objection, Moufle ! »       // { head, banner } du rendu courant
  let trialView = null;   // salle d'audience montée (mise à jour sur place)
  let accuseEl = null;    // formulaire d'accusation conservé

  function phaseTitle() {
    if (S.phase === 'lobby') return 'Ton groupe';
    if (S.phase === 'final') return 'Résultats finaux';
    if (S.game === 'meilleure-reponse') return `Manche ${S.round}`;
    if (S.game === 'tribunal') return `Affaire n° ${S.round}`;
    if (S.game === 'proces') return `Procès ${S.round}/${S.proces ? S.proces.rounds : '?'}`;
    if (S.game === 'qui-de-nous') {
      if (S.phase === 'prompts') return 'Propositions';
      return `Question ${S.round}/${S.qdn ? S.qdn.total : '?'}`;
    }
    return `Question ${S.round}`;
  }

  let switchOpen = false;
  function toggleSwitch() { switchOpen = !switchOpen; if (shell) { const nh = buildHead(); shell.head.replaceWith(nh); shell.head = nh; } }
  function switchGame(id) {
    const inGame = S.phase !== 'lobby';
    if (inGame && !window.confirm(`Arrêter la partie en cours et passer à « ${gameInfo(id).title} » ? Tout le groupe suit.`)) return;
    switchOpen = false;
    act('lobby', { game: id });
  }

  function finishGame() {
    if (!window.confirm('Finir la partie et afficher les résultats finaux pour tout le groupe ?')) return;
    act('finish');
  }

  function buildHead() {
    const online = S.players.filter(p => p.connected);
    const isHost = S.hostId === S.you;
    const showSwitch = isHost && S.phase !== 'lobby';
    return h('div', { class: 'room-head-wrap' },
      h('div', { class: 'room-head' },
        h('div', { class: 'title' },
          h('span', {}, `${gameInfo(S.game).title} · ${online.length} en ligne`),
          h('h1', {}, phaseTitle()),
        ),
        h('div', { class: 'head-actions' },
          showSwitch && S.phase !== 'final' ? h('button', { class: 'btn ghost small', onclick: finishGame }, '🏁 Finir le jeu') : null,
          showSwitch ? h('button', { class: 'btn ghost small', 'aria-expanded': switchOpen ? 'true' : 'false', onclick: toggleSwitch }, '🎮 Changer de jeu') : null,
          h('div', { class: 'code-pill' },
            h('strong', {}, S.code),
            h('button', { class: 'btn small', onclick: copyInvite }, 'Inviter'),
          ),
        ),
      ),
      showSwitch && switchOpen ? h('div', { class: 'card switch-menu' },
        h('p', { class: 'hint' }, 'Tout le groupe passe au jeu choisi, personne n\'a besoin de revenir.'),
        h('div', { class: 'switch-list' },
          GAMES.filter(g => g.id).map(g => h('button', { class: 'switch-item' + (g.id === S.game ? ' current' : ''), onclick: () => switchGame(g.id) },
            h('span', { class: 'sw-art' }, g.art), h('span', {}, h('b', {}, g.title), h('small', {}, g.id === S.game ? 'Rejouer · retour au groupe' : 'Lancer ce jeu'))))),
      ) : null,
    );
  }

  function renderRoom() {
    if (!S) return;
    const me = S.players.find(p => p.id === S.you);
    const isHost = S.hostId === S.you;

    $topRight.replaceChildren(h('button', { class: 'btn ghost small', onclick: leave }, 'Quitter'));
    const head = buildHead();
    const banner = h('div', { class: 'banner', hidden: !connBanner }, connBanner || '');

    // Salle d'audience : mise à jour sur place pour ne pas perdre le message en cours d'écriture
    const prT = S.game === 'proces' && S.phase === 'proces' && S.proces && S.proces.trial;
    if (prT && prT.stage !== 'resume') {
      const key = `${S.code}:${S.round}`;
      if (procView && procView.key === key && shell && document.contains(procView.el)) {
        shell.head.replaceWith(head); shell.banner.replaceWith(banner);
        shell = { head, banner };
        procView.update();
        return;
      }
      procView = window.ProcesUI.view(key);
    } else procView = null;
    if (S.game === 'tribunal' && S.phase === 'trial') {
      const key = `${S.code}:${S.round}`;
      if (trialView && trialView.key === key && shell && document.contains(trialView.el)) {
        shell.head.replaceWith(head); shell.banner.replaceWith(banner);
        shell = { head, banner };
        trialView.update();
        return;
      }
      trialView = buildTrial(key);
    } else trialView = null;
    if (!(S.game === 'tribunal' && S.phase === 'accuse')) accuseEl = null;
    if (!(S.game === 'qui-de-nous' && S.phase === 'prompts')) promptEl = null;
    if (!(S.game === 'meilleure-reponse' && jEl && jEl._key === `${S.phase}:${S.round}`)) jEl = null;

    let body;
    if (S.phase === 'lobby') body = renderLobby(isHost);
    else if (S.phase === 'final') body = renderFinal(isHost);
    else if (S.game === 'proces') body = procView ? procView.el : window.ProcesUI.resume();
    else if (S.game === 'meilleure-reponse') {
      if (S.phase === 'jask') body = renderJAsk(isHost);
      else if (S.phase === 'janswer') body = renderJAnswer(isHost);
      else if (S.phase === 'jpick') body = renderJPick(isHost);
      else body = renderJResult(isHost);
    }
    else if (S.game === 'tribunal') {
      if (S.phase === 'accuse') body = renderAccuse(isHost);
      else if (S.phase === 'trial') { body = trialView.el; }
      else body = renderVerdict(isHost);
    }
    else if (S.game === 'qui-de-nous') {
      if (S.phase === 'prompts') body = renderPrompts(isHost);
      else if (S.phase === 'qvote') body = renderQVote(isHost);
      else if (S.phase === 'qresult') body = renderQResult(isHost);
      else body = renderFinal(isHost);
    }
    else if (S.phase === 'question') body = renderQuestion(isHost);
    else body = renderReveal(isHost);

    // garde le focus si quelqu'un est en train d'écrire
    const active = document.activeElement;
    const keepers = [lobbyEl, accuseEl, promptEl, jEl].filter(Boolean);
    const keep = keepers.some(k => k.contains(active)) ? { el: active, s: active.selectionStart, e: active.selectionEnd } : null;

    $app.replaceChildren(h('div', { class: 'room' },
      banner,
      head,
      body,
      !me ? h('p', { class: 'hint' }, 'Tu as été retiré du groupe.') : null,
    ));
    shell = { head, banner };
    if (trialView) trialView.update(true);
    if (procView) procView.update();

    if (keep && document.contains(keep.el)) {
      keep.el.focus({ preventScroll: true });
      try { if (keep.s != null) keep.el.setSelectionRange(keep.s, keep.e); } catch {}
    }
  }

  function playerChip(p, { showVote = false } = {}) {
    const cls = ['player', p.id === S.you && 'me', !p.connected && 'off', showVote && p.hasVoted && 'voted'].filter(Boolean).join(' ');
    return h('li', { class: cls },
      avatar(p),
      h('span', {}, p.name),
      p.id === S.you ? h('span', { class: 'badge' }, '(toi)') : null,
      p.isHost ? h('span', { class: 'badge', title: 'Hôte' }, '👑') : null,
      showVote && p.hasVoted ? h('span', { class: 'check', 'aria-label': 'a voté' }, '✓') : null,
    );
  }

  function playersCard(showVote) {
    const online = S.players.filter(p => p.connected);
    return h('div', { class: 'card' },
      h('div', { class: 'players-head' },
        h('h3', {}, 'Joueurs'),
        h('span', {}, showVote ? `${online.filter(p => p.hasVoted).length}/${online.length} ont voté` : `${S.players.length}/20`),
      ),
      h('ul', { class: 'players' }, S.players.map(p => playerChip(p, { showVote }))),
    );
  }

  // --- salle d'attente ---
  function parseCustom(text) {
    return text.split('\n').map(l => l.trim()).filter(Boolean).map(line => {
      const m = line.match(/^(.*?)\s*(?:\||\/|\bou\b|\bOU\b)\s*(.*)$/);
      if (!m) return null;
      const a = m[1].replace(/^tu préfères\s*/i, '').replace(/\?$/, '').trim();
      const b = m[2].replace(/\?$/, '').trim();
      return a && b ? { a, b } : null;
    }).filter(Boolean);
  }

  function hostSettings() {
    if (lobbyEl) {
      // met à jour les infos sans toucher au textarea en cours d'édition
      lobbyEl.querySelector('[data-base]').checked = S.useBase;
      lobbyEl.querySelector('[data-count]').textContent = `${S.customCount} question${S.customCount > 1 ? 's' : ''} perso enregistrée${S.customCount > 1 ? 's' : ''}`;
      return lobbyEl;
    }
    const base = h('input', { type: 'checkbox', 'data-base': true, checked: S.useBase,
      onchange: e => act('settings', { useBase: e.target.checked }) });
    const ta = h('textarea', { class: 'input', placeholder: 'Une question par ligne, les deux options séparées par « | »\nEx : Manger ton chat | Manger ton voisin',
      oninput: e => (customDraft = e.target.value) });
    if (customDraft) ta.value = customDraft;
    const count = h('p', { class: 'hint', 'data-count': true });
    const save = h('button', { class: 'btn small', type: 'button', onclick: async () => {
      const list = parseCustom(ta.value);
      await act('settings', { custom: list });
      toast(list.length ? `${list.length} question(s) ajoutée(s)` : 'Questions perso vidées');
    } }, 'Enregistrer mes questions');
    lobbyEl = h('div', { class: 'card settings' },
      h('h3', {}, 'Réglages de la partie'),
      h('label', { class: 'toggle' }, base, `Paquet « Humour noir » (${S.baseCount} questions)`),
      h('details', { class: 'custom' },
        h('summary', {}, '+ Ajouter vos propres questions'),
        h('div', { class: 'stack' }, ta, h('div', { class: 'bar-actions', style: 'justify-content:space-between;align-items:center' }, count, save)),
      ),
    );
    return hostSettings();
  }

  function gameSwitcher(isHost) {
    return h('div', { class: 'card stack' },
      h('div', { class: 'players-head' }, h('h3', {}, 'Jeu du groupe'), h('span', {}, isHost ? 'Tu choisis pour tout le monde' : 'L\'hôte choisit le jeu')),
      h('div', { class: 'game-pick', role: 'radiogroup' }, GAMES.filter(g => g.id).map(g =>
        h('button', { class: 'pick' + (S.game === g.id ? ' on' : ''), role: 'radio', 'aria-checked': S.game === g.id ? 'true' : 'false', disabled: !isHost || null,
          onclick: () => { if (S.game !== g.id) act('settings', { game: g.id }); } },
          h('span', { class: 'pick-art', 'aria-hidden': 'true' }, g.art),
          h('span', { class: 'pick-title' }, g.title),
          S.game === g.id ? h('span', { class: 'pick-badge' }, 'Choisi') : null))),
    );
  }

  function tribunalSettings() {
    const opts = [[60, '1 min'], [120, '2 min'], [180, '3 min'], [300, '5 min']];
    return h('div', { class: 'card stack' },
      h('h3', {}, 'Durée de chaque procès'),
      h('div', { class: 'segmented' }, opts.map(([sec, label]) =>
        h('button', { class: 'seg' + (S.trialSeconds === sec ? ' on' : ''), onclick: () => act('settings', { trialSeconds: sec }) }, label))),
      h('p', { class: 'hint' }, 'L\'hôte peut aussi clore les débats plus tôt.'),
    );
  }

  function tribunalRules() {
    return h('div', { class: 'card rules' },
      h('h3', {}, 'Comment ça marche'),
      h('ol', {},
        h('li', {}, h('b', {}, 'Acte d\'accusation. '), 'Un joueur est tiré au sort. Les autres écrivent en secret de quoi il est accusé ; une accusation est choisie au hasard.'),
        h('li', {}, h('b', {}, 'Audience. '), 'L\'accusé se défend dans le chat. Le jury peut l\'interroger, l\'enfoncer… et voter à tout moment.'),
        h('li', {}, h('b', {}, 'Verdict. '), 'À la fin du temps, les votes sont révélés : coupable ou innocent. En cas d\'égalité, le doute profite à l\'accusé.'),
      ),
    );
  }

  function renderLobby(isHost) {
    const online = S.players.filter(p => p.connected).length;
    const host = S.players.find(p => p.isHost);
    const trib = S.game === 'tribunal';
    const qdn = S.game === 'qui-de-nous';
    const jg = S.game === 'meilleure-reponse';
    const pr = S.game === 'proces';
    const canStart = pr ? online >= 3 : trib || qdn || jg ? online >= 2 : (S.useBase || S.customCount);
    let label;
    if (pr) label = online < 3 ? `Il faut au moins 3 joueurs (${online}/3)` : `⚖️ Ouvrir le premier procès · ${online} joueurs`;
    else
    if (trib) label = online < 2 ? 'Il faut au moins 2 joueurs' : `Ouvrir la première audience · ${online} joueurs`;
    else if (jg) label = online < 2 ? 'Il faut au moins 2 joueurs' : `Lancer la première manche · ${online} joueurs`;
    else if (qdn) label = online < 2 ? 'Il faut au moins 2 joueurs' : `Écrire les propositions · ${online} joueurs`;
    else label = online < 2 ? 'Lancer quand même (seul·e)' : `Lancer la partie · ${online} joueurs`;
    if (trib || qdn || jg || pr) lobbyEl = null;
    return h('div', { class: 'room' },
      h('div', { class: 'card invite' },
        h('span', { class: 'label' }, 'Code du groupe'),
        h('div', { class: 'big-code' }, S.code),
        h('div', { class: 'link' }, inviteUrl(S.code)),
        isLocal && !publicUrl && location.hostname === 'localhost'
          ? h('p', { class: 'banner' }, 'Lien public en préparation… (ça peut prendre 1 à 2 min la 1ʳᵉ fois). Le lien à partager se mettra à jour tout seul.')
          : null,
        h('div', { class: 'actions' },
          h('button', { class: 'btn', onclick: copyInvite }, '🔗  Partager le lien'),
          h('button', { class: 'btn ghost', onclick: async () => {
            try { await navigator.clipboard.writeText(S.code); toast('Code copié !'); } catch { toast(S.code); }
          } }, 'Copier le code'),
        ),
      ),
      playersCard(false),
      gameSwitcher(isHost),
      trib ? tribunalRules() : null,
      qdn ? qdnRules() : null,
      jg ? jugeRules() : null,
      ...(pr ? window.ProcesUI.lobbyParts() : []),
      isHost && !pr ? (trib ? tribunalSettings() : qdn ? qdnSettings() : hostSettings()) : null,
      trib && Object.keys(S.record || {}).length ? recordCard() : null,
      isHost
        ? h('div', { class: 'stack' },
            h('button', { class: 'btn accent block', onclick: () => act('start'), disabled: !canStart || null }, label),
            online < 2 ? h('p', { class: 'hint', style: 'text-align:center' }, 'Envoie le lien à tes potes, ils apparaîtront ici en direct.') : null,
          )
        : h('div', { class: 'waiting' }, h('div', { class: 'spinner' }), h('span', { class: 'dots' }, `En attente que ${host ? host.name : 'l\'hôte'} lance « ${gameInfo(S.game).title} »`)),
    );
  }

  // --- question ---
  function renderQuestion(isHost) {
    lobbyEl = null;
    const q = S.question;
    const online = S.players.filter(p => p.connected);
    const voted = online.filter(p => p.hasVoted).length;
    const choice = (key, label) => h('button', {
      class: `choice ${key}${S.myVote === key ? ' selected' : ''}`,
      'aria-pressed': S.myVote === key ? 'true' : 'false',
      onclick: () => { if (S.myVote !== key) { S.myVote = key; renderRoom(); act('vote', { choice: key }); } },
    }, h('span', { class: 'letter' }, key === 'a' ? 'Option A' : 'Option B'), h('span', {}, label));

    return h('div', { class: 'room' },
      h('div', { class: 'card stack' },
        h('h2', { class: 'q-title' }, 'Tu préfères…'),
        h('div', { class: `choices${S.myVote ? ' has-vote' : ''}` }, choice('a', q.a), h('span', { class: 'or' }, 'OU'), choice('b', q.b)),
        h('div', { class: 'progress', role: 'progressbar', 'aria-valuenow': voted, 'aria-valuemax': online.length },
          h('div', { style: `width:${online.length ? (voted / online.length) * 100 : 0}%` })),
        h('p', { class: 'vote-status' }, S.myVote
          ? `Vote enregistré (tu peux encore changer d'avis). En attente des autres : ${voted}/${online.length}`
          : `Fais ton choix — ${voted}/${online.length} ont déjà voté`),
      ),
      playersCard(true),
      isHost && voted < online.length ? h('div', { class: 'bar-actions' },
        h('button', { class: 'btn ghost small', onclick: () => act('reveal') }, 'Révéler sans attendre les retardataires')) : null,
    );
  }

  // --- résultats ---
  function renderReveal(isHost) {
    lobbyEl = null;
    const q = S.question;
    const { a, b } = S.totals;
    const total = a + b;
    const pct = n => (total ? Math.round((n / total) * 100) : 0);
    const winner = a === b ? null : a > b ? 'a' : 'b';
    const abstained = S.players.filter(p => !p.vote);

    const resultCard = (key, label, n) => {
      const voters = S.players.filter(p => p.vote === key);
      const fill = h('div', { class: 'fill' });
      requestAnimationFrame(() => requestAnimationFrame(() => (fill.style.height = pct(n) + '%')));
      return h('div', { class: `result ${key}${winner === key ? ' win' : ''}` },
        fill,
        winner === key ? h('span', { class: 'crown' }, 'Majorité') : null,
        h('div', { class: 'opt' }, label),
        h('div', { class: 'pct' }, pct(n) + '%'),
        h('div', { class: 'count' }, `${n} vote${n > 1 ? 's' : ''}`),
        h('ul', { class: 'players voters' }, voters.length ? voters.map(p => playerChip(p)) : h('li', { class: 'hint' }, 'Personne. Courageux.')),
      );
    };

    let verdict;
    if (!total) verdict = 'Personne n\'a voté…';
    else if (!winner) verdict = 'Égalité parfaite. Vous êtes tous aussi tordus.';
    else if (pct(winner === 'a' ? a : b) === 100) verdict = 'Unanimité. Inquiétant.';
    else verdict = `${pct(winner === 'a' ? a : b)}% ont choisi « ${winner === 'a' ? q.a : q.b} »`;

    return h('div', { class: 'room' },
      h('h2', { class: 'q-title', style: 'font-size:clamp(22px,4vw,34px)' }, `Tu préfères ${lc(q.a)} ou ${lc(q.b)} ?`),
      h('div', { class: 'results' }, resultCard('a', q.a, a), resultCard('b', q.b, b)),
      h('p', { class: 'verdict' }, verdict),
      abstained.length ? h('p', { class: 'abstain' }, `Pas de vote : ${abstained.map(p => p.name).join(', ')}`) : null,
      isHost
        ? h('div', { class: 'bar-actions' },
            h('button', { class: 'btn accent', style: 'min-width:240px', onclick: () => act('next') }, 'Question suivante →'),
            h('button', { class: 'btn ghost', onclick: () => act('lobby') }, 'Retour à la salle d\'attente'))
        : h('div', { class: 'waiting' }, h('div', { class: 'spinner' }), h('span', { class: 'dots' }, 'L\'hôte va lancer la question suivante')),
    );
  }

  // ================== LE TRIBUNAL ==================
  const byId = id => S.players.find(p => p.id === id);
  const nameOf = id => (byId(id) || { name: 'Un fantôme' }).name;
  let clockOffset = 0; // serveur - client

  function accusedBlock(big = true) {
    const p = byId(S.trial.accusedId) || { id: S.trial.accusedId || 'x', name: 'Accusé·e disparu·e' };
    return h('div', { class: 'accused' + (big ? ' big' : '') },
      h('span', { class: 'avatar', style: `background:${colorFor(p.id)}` }, (p.name[0] || '?').toUpperCase()),
      h('div', {},
        h('span', { class: 'label' }, 'Le peuple contre'),
        h('div', { class: 'accused-name' }, p.name, p.id === S.you ? ' (toi)' : ''),
      ),
    );
  }

  // --- 1. acte d'accusation ---
  function renderAccuse(isHost) {
    lobbyEl = null;
    const t = S.trial;
    const amAccused = S.you === t.accusedId;
    const accusedName = nameOf(t.accusedId);
    const progress = h('div', { class: 'progress' }, h('div', { style: `width:${t.jurorsCount ? (t.submittedCount / t.jurorsCount) * 100 : 0}%` }));
    const status = h('p', { class: 'vote-status' }, `${t.submittedCount}/${t.jurorsCount} accusations déposées`);

    let main;
    if (amAccused) {
      main = h('div', { class: 'card stack center-text' },
        accusedBlock(),
        h('h2', { class: 'q-title', style: 'font-size:clamp(26px,5vw,40px)' }, 'Tu passes au banc des accusés.'),
        h('p', { class: 'hint' }, 'Le jury est en train de rédiger ton acte d\'accusation. Prépare ta défense…'),
        progress, status,
      );
    } else {
      if (!accuseEl) {
        const ta = h('textarea', { class: 'input', maxlength: 220, rows: 3, placeholder: 'ex : avoir vendu sa grand-mère sur Leboncoin' });
        const err = h('p', { class: 'error' });
        const send = h('button', { class: 'btn accent', type: 'submit' }, 'Déposer l\'accusation');
        accuseEl = h('form', { class: 'stack', onsubmit: async e => {
          e.preventDefault(); err.textContent = '';
          const text = ta.value.trim();
          if (text.length < 3) { err.textContent = 'Écris une vraie accusation.'; return; }
          send.disabled = true;
          try { await api(`/rooms/${ctx.code}/accuse`, { token: ctx.token, text }); toast('Accusation déposée'); }
          catch (e2) { err.textContent = e2.message; }
          send.disabled = false;
        } },
          h('label', { class: 'field' },
            h('span', { class: 'label' }, `${accusedName} est accusé·e de…`), ta),
          err, send,
        );
        accuseEl._ta = ta; accuseEl._send = send;
      }
      if (S.mySubmission && document.activeElement !== accuseEl._ta && !accuseEl._ta.value) accuseEl._ta.value = S.mySubmission;
      accuseEl._send.textContent = S.mySubmission ? 'Modifier mon accusation' : 'Déposer l\'accusation';
      main = h('div', { class: 'card stack' },
        accusedBlock(),
        h('h2', { class: 'q-title', style: 'font-size:clamp(24px,4.5vw,38px);text-align:left' }, `De quoi accuses-tu ${accusedName} ?`),
        h('p', { class: 'hint' }, 'Une des accusations sera tirée au sort. Son auteur restera secret jusqu\'au verdict.'),
        accuseEl,
        S.mySubmission ? h('p', { class: 'ok-note' }, '✓ Ton accusation est déposée. Tu peux encore la modifier.') : null,
        progress, status,
      );
    }
    return h('div', { class: 'room' },
      main,
      playersCard(true),
      isHost ? h('div', { class: 'bar-actions' },
        h('button', { class: 'btn ghost small', onclick: () => act('close') },
          t.submittedCount ? 'Ouvrir l\'audience sans attendre' : 'Tirer une accusation au hasard')) : null,
    );
  }

  // --- 2. audience (mise à jour sur place) ---
  function buildTrial(key) {
    const t0 = S.trial;
    const amAccused = S.you === t0.accusedId;
    const timer = h('span', { class: 'timer' }, '—');
    const caseCard = h('div', { class: 'card case' },
      h('div', { class: 'case-top' }, h('span', { class: 'label' }, `Affaire n° ${S.round}`), timer),
      accusedBlock(),
      h('p', { class: 'charge-intro' }, 'est accusé·e de :'),
      h('blockquote', { class: 'charge' }, '« ', t0.accusation, ' »'),
    );

    // vote du jury
    const btnG = h('button', { class: 'jury-btn guilty', onclick: () => vote('guilty') }, h('span', {}, '🔨'), 'Coupable');
    const btnI = h('button', { class: 'jury-btn innocent', onclick: () => vote('innocent') }, h('span', {}, '🕊'), 'Innocent');
    const juryInfo = h('p', { class: 'vote-status' });
    const hostSlot = h('div', { class: 'bar-actions' });
    function vote(c) { if (S.myVote === c) return; S.myVote = c; paintVote(); act('jury', { choice: c }); }
    function paintVote() {
      btnG.classList.toggle('on', S.myVote === 'guilty'); btnI.classList.toggle('on', S.myVote === 'innocent');
      btnG.parentElement && btnG.parentElement.classList.toggle('has-vote', !!S.myVote);
    }
    const juryCard = amAccused
      ? h('div', { class: 'card stack center-text' },
          h('h3', {}, 'Défends-toi !'),
          h('p', { class: 'hint' }, 'Le jury peut voter à tout moment et changer d\'avis. Les votes restent secrets jusqu\'au verdict.'),
          juryInfo)
      : h('div', { class: 'card stack' },
          h('h3', {}, 'Ton vote (secret)'),
          h('div', { class: 'jury' }, btnG, btnI),
          juryInfo);

    // chat
    const list = h('div', { class: 'chat-list', role: 'log', 'aria-live': 'polite' });
    const input = h('input', { class: 'input', maxlength: 300, autocomplete: 'off', enterkeyhint: 'send',
      placeholder: amAccused ? 'Plaide ta cause…' : 'Interroge l\'accusé·e, charge-le…' });
    const form = h('form', { class: 'chat-form', onsubmit: e => {
      e.preventDefault();
      const text = input.value.trim(); if (!text) return;
      input.value = ''; stick = true;
      act('chat', { text });
    } }, input, h('button', { class: 'btn accent small', type: 'submit', 'aria-label': 'Envoyer' }, 'Envoyer'));
    const chatCard = h('div', { class: 'card chat' },
      h('div', { class: 'chat-head' }, h('h3', {}, 'Audience'), h('span', { class: 'hint' }, amAccused ? 'Tes messages apparaissent en doré' : 'L\'accusé·e parle en doré')),
      list, form);

    let lastId = 0, stick = true;
    list.addEventListener('scroll', () => { stick = list.scrollHeight - list.scrollTop - list.clientHeight < 60; });

    function msgNode(m) {
      if (!m.pid) return h('div', { class: 'msg system' }, m.text);
      const p = byId(m.pid) || { id: m.pid, name: '???' };
      const accused = m.pid === S.trial.accusedId;
      return h('div', { class: 'msg' + (accused ? ' defense' : '') + (m.pid === S.you ? ' mine' : '') },
        h('span', { class: 'avatar', style: `background:${colorFor(p.id)}` }, (p.name[0] || '?').toUpperCase()),
        h('div', { class: 'bubble' },
          h('span', { class: 'who' }, p.name, accused ? ' · défense' : ''),
          h('span', { class: 'txt' }, m.text)),
      );
    }

    const el = h('div', { class: 'room' },
      h('div', { class: 'trial-grid' },
        h('div', { class: 'trial-side' }, caseCard, juryCard, hostSlot),
        chatCard,
      ),
    );

    function tick() {
      const left = Math.max(0, Math.ceil((S.trial.endsAt - (Date.now() + clockOffset)) / 1000));
      timer.textContent = `⏱ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
      timer.classList.toggle('urgent', left <= 15);
    }

    function update(firstMount) {
      const t = S.trial;
      // chat incrémental
      const fresh = t.chat.filter(m => m.id > lastId);
      if (fresh.length) {
        const atBottom = stick;
        fresh.forEach(m => list.append(msgNode(m)));
        lastId = fresh[fresh.length - 1].id;
        while (list.children.length > 200) list.firstChild.remove();
        if (atBottom || firstMount) list.scrollTop = list.scrollHeight;
      }
      juryInfo.textContent = `${t.votesCount}/${t.jurorsCount} juré${t.jurorsCount > 1 ? 's ont' : ' a'} voté`;
      paintVote();
      hostSlot.replaceChildren(S.hostId === S.you
        ? h('button', { class: 'btn ghost small', onclick: () => act('close') }, 'Clore les débats et rendre le verdict')
        : '');
      tick();
    }
    return { key, el, update, tick };
  }
  setInterval(() => { if (trialView && S && S.phase === 'trial') trialView.tick(); }, 250);
  setInterval(() => { if (procView && S && S.phase === 'proces') procView.tick(); }, 250);
  // Garde le serveur éveillé sur les hébergeurs gratuits (veille après 15 min sans requête)
  setInterval(() => { if (live) fetch('/api/config').catch(() => {}); }, 4 * 60 * 1000);

  // --- 3. verdict ---
  function recordCard() {
    const rows = Object.entries(S.record || {})
      .map(([id, r]) => ({ id, ...r, p: byId(id) }))
      .filter(r => r.p)
      .sort((x, y) => y.guilty - x.guilty || x.acquitted - y.acquitted);
    if (!rows.length) return null;
    return h('div', { class: 'card' },
      h('div', { class: 'players-head' }, h('h3', {}, 'Casier judiciaire'), h('span', {}, 'condamnations · acquittements')),
      h('ul', { class: 'record' }, rows.map((r, i) => h('li', {},
        h('span', { class: 'rank' }, i === 0 && r.guilty ? '🏴‍☠️' : String(i + 1)),
        avatar(r.p), h('span', { class: 'rname' }, r.p.name),
        h('span', { class: 'rg' }, `${r.guilty} ✗`), h('span', { class: 'ra' }, `${r.acquitted} ✓`)))),
    );
  }

  function renderVerdict(isHost) {
    lobbyEl = null;
    const t = S.trial;
    const { guilty, innocent, isGuilty } = t.result;
    const accusedName = nameOf(t.accusedId);
    const jurors = S.players.filter(p => p.id !== t.accusedId);
    const column = (key, title) => {
      const ps = jurors.filter(p => p.vote === key);
      return h('div', { class: `jury-col ${key}` },
        h('div', { class: 'jc-head' }, h('span', {}, title), h('b', {}, String(ps.length))),
        h('ul', { class: 'players voters' }, ps.length ? ps.map(p => playerChip(p)) : h('li', { class: 'hint' }, 'Personne')),
      );
    };
    let sub;
    if (!guilty && !innocent) sub = 'Aucun juré n\'a voté. Relaxé·e faute de preuves.';
    else if (guilty === innocent) sub = 'Égalité : le doute profite à l\'accusé·e.';
    else if (isGuilty && !innocent) sub = 'À l\'unanimité. Aucune pitié.';
    else if (!isGuilty && !guilty) sub = 'Acquitté·e à l\'unanimité. Le jury est clément.';
    else sub = `${isGuilty ? guilty : innocent} voix contre ${isGuilty ? innocent : guilty}.`;

    const others = (t.allAccusations || []).filter(a => a.pid !== t.authorId);
    return h('div', { class: 'room' },
      h('div', { class: 'card verdict-card ' + (isGuilty ? 'guilty' : 'innocent') },
        h('span', { class: 'label' }, `Affaire n° ${S.round} · ${accusedName}`),
        h('blockquote', { class: 'charge small' }, '« ', t.accusation, ' »'),
        h('div', { class: 'stamp' }, isGuilty ? 'Coupable' : 'Innocent·e'),
        h('p', { class: 'verdict-sub' }, sub),
        h('p', { class: 'hint' }, t.authorId ? `Acte d'accusation rédigé par ${nameOf(t.authorId)}.` : 'Acte d\'accusation tiré au hasard par le greffe.'),
      ),
      h('div', { class: 'jury-cols' }, column('guilty', '🔨 Coupable'), column('innocent', '🕊 Innocent')),
      others.length ? h('div', { class: 'card stack' },
        h('h3', {}, 'Les autres chefs d\'accusation proposés'),
        h('ul', { class: 'other-charges' }, others.map(a => h('li', {}, h('span', { class: 'txt' }, '« ' + a.text + ' »'), h('span', { class: 'by' }, '— ' + nameOf(a.pid))))),
      ) : null,
      recordCard(),
      isHost
        ? h('div', { class: 'bar-actions' },
            h('button', { class: 'btn accent', style: 'min-width:240px', onclick: () => act('next') }, 'Affaire suivante →'),
            h('button', { class: 'btn ghost', onclick: () => act('lobby') }, 'Retour à la salle d\'attente'))
        : h('div', { class: 'waiting' }, h('div', { class: 'spinner' }), h('span', { class: 'dots' }, 'L\'hôte va appeler l\'affaire suivante')),
    );
  }

  // ================== QUI DE NOUS ? ==================
  let promptEl = null;
  const qName = id => (S.players.find(p => p.id === id) || { name: '???' }).name;

  function qdnRules() {
    return h('div', { class: 'card rules' },
      h('h3', {}, 'Comment ça marche'),
      h('ol', {},
        h('li', {}, h('b', {}, 'Propositions. '), 'Chacun écrit en secret ses « Qui de nous… » (ex : « …finira en prison »), puis se déclare prêt.'),
        h('li', {}, h('b', {}, 'Votes. '), 'Les propositions tombent une par une. Chacun désigne un joueur du groupe (même soi-même). Les votes restent cachés jusqu\'au dernier.'),
        h('li', {}, h('b', {}, 'Points. '), 'Ceux qui ont voté pour la personne la plus désignée gagnent 1 point. Classement à la fin !'),
      ),
    );
  }
  function qdnSettings() {
    return h('div', { class: 'card stack' },
      h('h3', {}, 'Réglages'),
      h('label', { class: 'toggle' },
        h('input', { type: 'checkbox', checked: S.qBase, onchange: e => act('settings', { qBase: e.target.checked }) }),
        'Ajouter 5 propositions surprises (humour noir)'),
    );
  }

  function scoreList(scores, highlight = []) {
    const rows = S.players.map(p => ({ p, pts: scores[p.id] || 0 })).sort((a, b) => b.pts - a.pts);
    let rank = 0, prev = null;
    return h('ul', { class: 'record' }, rows.map((r, i) => {
      if (r.pts !== prev) { rank = i + 1; prev = r.pts; }
      const medal = r.pts > 0 ? ({ 1: '🥇', 2: '🥈', 3: '🥉' }[rank] || String(rank)) : String(rank);
      return h('li', { class: highlight.includes(r.p.id) ? 'gain' : '' },
        h('span', { class: 'rank' }, medal), avatar(r.p), h('span', { class: 'rname' }, r.p.name, r.p.id === S.you ? ' (toi)' : ''),
        highlight.includes(r.p.id) ? h('span', { class: 'plus' }, '+1') : h('span', {}),
        h('span', { class: 'pts' }, `${r.pts} pt${r.pts > 1 ? 's' : ''}`));
    }));
  }

  // --- 1. propositions ---
  function renderPrompts(isHost) {
    lobbyEl = null;
    const q = S.qdn;
    const mine = S.myProps || [];
    const amReady = q.readyIds.includes(S.you);
    const online = S.players.filter(p => p.connected);
    const readyCount = online.filter(p => q.readyIds.includes(p.id)).length;
    if (!promptEl) {
      const input = h('input', { class: 'input', maxlength: 140, autocomplete: 'off', enterkeyhint: 'done', placeholder: '…finira en prison' });
      const err = h('p', { class: 'error' });
      promptEl = h('form', { class: 'stack', onsubmit: async e => {
        e.preventDefault(); err.textContent = '';
        const text = input.value.trim(); if (!text) return;
        try { await api(`/rooms/${ctx.code}/prop-add`, { token: ctx.token, text }); input.value = ''; input.focus(); }
        catch (e2) { err.textContent = e2.message; }
      } },
        h('label', { class: 'field' }, h('span', { class: 'label' }, 'Qui de nous…'),
          h('div', { class: 'chat-form' }, input, h('button', { class: 'btn accent small', type: 'submit' }, 'Ajouter'))),
        err);
    }
    return h('div', { class: 'room' },
      h('div', { class: 'card stack' },
        h('h2', { class: 'q-title', style: 'font-size:clamp(26px,5vw,42px);text-align:left' }, 'Écris tes « Qui de nous… »'),
        h('p', { class: 'hint' }, 'Tes propositions restent secrètes jusqu\'à leur tirage. Ajoutes-en autant que tu veux, puis clique sur « Je suis prêt ».'),
        promptEl,
        mine.length ? h('ul', { class: 'my-props' }, mine.map(x => h('li', {},
          h('span', {}, 'Qui de nous ', h('b', {}, x.text), ' ?'),
          h('button', { class: 'del', 'aria-label': 'Supprimer', onclick: () => act('prop-del', { id: x.id }) }, '✕')))) : null,
        h('div', { class: 'prop-count' }, h('b', {}, String(q.propCount)), ` proposition${q.propCount > 1 ? 's' : ''} au total`, q.surprises ? ' + 5 surprises' : ''),
        h('button', { class: 'btn block ' + (amReady ? 'ghost' : 'accent'), onclick: () => act('ready', { ready: !amReady }) },
          amReady ? '✓ Prêt — cliquer pour modifier encore' : 'Je suis prêt'),
        h('p', { class: 'vote-status' }, `${readyCount}/${online.length} prêts`),
      ),
      playersCard(true),
      isHost ? h('div', { class: 'bar-actions' },
        h('button', { class: 'btn ghost small', onclick: () => act('close') }, 'Lancer les votes sans attendre')) : null,
    );
  }

  // --- 2. vote ---
  function renderQVote(isHost) {
    lobbyEl = null;
    const q = S.qdn;
    const online = S.players.filter(p => p.connected);
    const voted = online.filter(p => p.hasVoted).length;
    return h('div', { class: 'room' },
      h('div', { class: 'card stack' },
        h('h2', { class: 'q-title qdn-q' }, 'Qui de nous ', h('em', {}, q.current.text), ' ?'),
        h('div', { class: 'target-grid' + (S.myVote ? ' has-vote' : '') }, S.players.filter(p => p.connected || S.myVote === p.id).map(p =>
          h('button', { class: 'target' + (S.myVote === p.id ? ' on' : ''), 'aria-pressed': S.myVote === p.id ? 'true' : 'false',
            onclick: () => { if (S.myVote !== p.id) { S.myVote = p.id; renderRoom(); act('qvote', { target: p.id }); } } },
            h('span', { class: 'avatar', style: `background:${colorFor(p.id)}` }, (p.name[0] || '?').toUpperCase()),
            h('span', {}, p.name, p.id === S.you ? ' (toi)' : '')))),
        h('div', { class: 'progress' }, h('div', { style: `width:${online.length ? (voted / online.length) * 100 : 0}%` })),
        h('p', { class: 'vote-status' }, S.myVote ? `Vote enregistré (modifiable). ${voted}/${online.length} ont voté` : `${voted}/${online.length} ont voté`),
      ),
      playersCard(true),
      isHost && voted < online.length ? h('div', { class: 'bar-actions' },
        h('button', { class: 'btn ghost small', onclick: () => act('close') }, 'Révéler sans attendre les retardataires')) : null,
    );
  }

  // --- 3. résultat ---
  function renderQResult(isHost) {
    lobbyEl = null;
    const q = S.qdn;
    const { counts, winners, gained, max } = q.result;
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    const rows = S.players.map(p => ({ p, n: counts[p.id] || 0, voters: S.players.filter(v => v.vote === p.id) }))
      .filter(r => r.n > 0).sort((a, b) => b.n - a.n);
    let headline;
    if (!winners.length) headline = 'Personne n\'a voté…';
    else if (winners.length === 1) headline = `C'est ${qName(winners[0])} !`;
    else headline = `Égalité : ${winners.map(qName).join(' et ')}`;
    return h('div', { class: 'room' },
      h('div', { class: 'card stack center-text qdn-result' },
        h('p', { class: 'hint' }, 'Qui de nous ', q.current.text, ' ?'),
        winners.length === 1 ? h('span', { class: 'avatar winner-av', style: `background:${colorFor(winners[0])}` }, qName(winners[0])[0].toUpperCase()) : null,
        h('div', { class: 'verdict' }, headline),
        max ? h('p', { class: 'hint' }, `${max} vote${max > 1 ? 's' : ''} sur ${total}`) : null,
        h('p', { class: 'hint' }, q.current.surprise ? 'Proposition surprise' : `Proposition de ${qName(q.current.authorId)}`),
      ),
      h('div', { class: 'card stack' },
        h('h3', {}, 'Les votes'),
        h('ul', { class: 'qbars' }, rows.map(r => h('li', { class: winners.includes(r.p.id) ? 'win' : '' },
          h('div', { class: 'qbar-top' }, avatar(r.p), h('b', {}, r.p.name), h('span', { class: 'n' }, String(r.n))),
          h('div', { class: 'qbar' }, h('div', { style: `width:${total ? (r.n / total) * 100 : 0}%` })),
          h('small', {}, 'désigné·e par ', r.voters.map(v => v.name).join(', '))))),
      ),
      h('div', { class: 'card' },
        h('div', { class: 'players-head' }, h('h3', {}, 'Scores'), h('span', {}, gained.length ? `+1 pour ${gained.map(qName).join(', ')}` : 'Aucun point cette fois')),
        scoreList(q.scores, gained),
      ),
      isHost
        ? h('div', { class: 'bar-actions' },
            h('button', { class: 'btn accent', style: 'min-width:240px', onclick: () => act('next') },
              q.remaining ? `Question suivante → (${q.remaining} restante${q.remaining > 1 ? 's' : ''})` : 'Voir le classement final 🏆'),
            q.remaining ? h('button', { class: 'btn ghost', onclick: () => act('close') }, 'Terminer maintenant') : null)
        : h('div', { class: 'waiting' }, h('div', { class: 'spinner' }), h('span', { class: 'dots' }, 'L\'hôte va passer à la suite')),
    );
  }

  // ================== MEILLEURE RÉPONSE ==================
  let jEl = null;
  const isJuge = () => S.juge && S.juge.askerId === S.you;
  const jugeName = () => qName(S.juge.askerId);

  function jugeRules() {
    return h('div', { class: 'card rules' },
      h('h3', {}, 'Comment ça marche'),
      h('ol', {},
        h('li', {}, h('b', {}, 'Question. '), 'À tour de rôle, un joueur devient le juge et pose une question (ou en tire une au hasard).'),
        h('li', {}, h('b', {}, 'Réponses. '), 'Les autres répondent en secret. Personne ne voit les réponses des autres, pas même le juge.'),
        h('li', {}, h('b', {}, 'Verdict. '), 'Quand tout le monde a répondu, le juge découvre les réponses anonymes et choisit sa préférée : son auteur gagne 1 point.'),
      ),
    );
  }

  function jQuestionCard(extra) {
    return h('div', { class: 'card stack j-question' },
      h('div', { class: 'j-asker' }, avatar(byId(S.juge.askerId) || { id: S.juge.askerId, name: '?' }), h('span', {}, h('span', { class: 'label' }, 'Question du juge'), h('b', {}, jugeName()))),
      h('h2', { class: 'q-title j-q' }, S.juge.question),
      extra || null,
    );
  }

  function textForm({ placeholder, button, action, extraButtons, initial, maxlength = 200 }) {
    const ta = h('textarea', { class: 'input', rows: 2, maxlength, placeholder });
    if (initial) ta.value = initial;
    const err = h('p', { class: 'error' });
    const send = h('button', { class: 'btn accent', type: 'submit' }, button);
    const form = h('form', { class: 'stack', onsubmit: async e => {
      e.preventDefault(); err.textContent = '';
      const text = ta.value.trim(); if (!text) { err.textContent = 'Écris quelque chose.'; return; }
      send.disabled = true;
      try { await api(`/rooms/${ctx.code}/${action}`, { token: ctx.token, text }); }
      catch (e2) { err.textContent = e2.message; }
      send.disabled = false;
    } }, ta, err, h('div', { class: 'bar-actions', style: 'justify-content:flex-start' }, send, extraButtons || null));
    form._ta = ta; form._send = send;
    ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); } });
    return form;
  }

  function writersCard() {
    const j = S.juge;
    const writers = S.players.filter(p => p.connected && p.id !== j.askerId);
    return h('div', { class: 'card' },
      h('div', { class: 'players-head' }, h('h3', {}, 'Joueurs'), h('span', {}, `${j.answersCount}/${j.writersCount} ont répondu`)),
      h('ul', { class: 'players' }, S.players.map(p => {
        const done = j.answeredIds.includes(p.id);
        return h('li', { class: ['player', p.id === S.you && 'me', !p.connected && 'off', done && 'voted'].filter(Boolean).join(' ') },
          avatar(p), h('span', {}, p.name), p.id === j.askerId ? h('span', { class: 'badge' }, '⚖ juge') : null,
          p.id === S.you ? h('span', { class: 'badge' }, '(toi)') : null, done ? h('span', { class: 'check' }, '✓') : null);
      })),
      writers.length === 0 ? h('p', { class: 'hint' }, 'Personne pour répondre…') : null,
    );
  }

  // --- 1. le juge pose la question ---
  function renderJAsk(isHost) {
    lobbyEl = null;
    const juge = byId(S.juge.askerId);
    if (isJuge()) {
      if (!jEl) {
        jEl = textForm({ placeholder: 'ex : La pire phrase à dire à un enterrement', button: 'Poser la question', action: 'jquestion',
          extraButtons: h('button', { class: 'btn ghost', type: 'button', onclick: () => act('jquestion', { random: true }) }, '🎲 Question au hasard') });
        jEl._key = `${S.phase}:${S.round}`;
      }
      return h('div', { class: 'room' },
        h('div', { class: 'card stack' },
          h('span', { class: 'eyebrow' }, '⚖ Tu es le juge de cette manche'),
          h('h2', { class: 'q-title', style: 'text-align:left;font-size:clamp(26px,5vw,42px)' }, 'Pose ta question'),
          h('p', { class: 'hint' }, 'Les autres vont y répondre en secret. Tu choisiras ensuite ta réponse préférée, sans savoir qui l\'a écrite.'),
          jEl),
        playersCard(false));
    }
    return h('div', { class: 'room' },
      h('div', { class: 'card stack center-text' },
        juge ? h('span', { class: 'avatar winner-av', style: `background:${colorFor(juge.id)}` }, juge.name[0].toUpperCase()) : null,
        h('h2', { class: 'q-title', style: 'font-size:clamp(24px,4.5vw,36px)' }, `${juge ? juge.name : 'Le juge'} prépare sa question`),
        h('div', { class: 'waiting' }, h('div', { class: 'spinner' }), h('span', { class: 'dots' }, 'Prépare ton meilleur humour noir'))),
      playersCard(false),
      isHost && juge && !juge.connected ? h('div', { class: 'bar-actions' }, h('button', { class: 'btn ghost small', onclick: () => act('close') }, 'Le juge est parti : question au hasard')) : null,
    );
  }

  // --- 2. réponses secrètes ---
  function renderJAnswer(isHost) {
    lobbyEl = null;
    const j = S.juge;
    let main;
    if (isJuge()) {
      main = jQuestionCard(h('div', { class: 'stack' },
        h('div', { class: 'progress' }, h('div', { style: `width:${j.writersCount ? (j.answersCount / j.writersCount) * 100 : 0}%` })),
        h('p', { class: 'vote-status' }, `${j.answersCount}/${j.writersCount} réponses reçues — tu les découvriras quand tout le monde aura fini.`)));
    } else {
      if (!jEl) {
        jEl = textForm({ placeholder: 'Ta réponse…', button: 'Envoyer ma réponse', action: 'janswer', initial: S.myAnswer || '' });
        jEl._key = `${S.phase}:${S.round}`;
      }
      jEl._send.textContent = S.myAnswer ? 'Modifier ma réponse' : 'Envoyer ma réponse';
      main = jQuestionCard(h('div', { class: 'stack' },
        jEl,
        S.myAnswer ? h('p', { class: 'ok-note' }, '✓ Réponse envoyée. Tu peux encore la modifier.') : null,
        h('p', { class: 'vote-status' }, `${j.answersCount}/${j.writersCount} ont répondu`)));
    }
    return h('div', { class: 'room' }, main, writersCard(),
      isHost && j.answersCount && j.answersCount < j.writersCount ? h('div', { class: 'bar-actions' },
        h('button', { class: 'btn ghost small', onclick: () => act('close') }, 'Passer au choix sans attendre les retardataires')) : null);
  }

  // --- 3. le juge choisit ---
  function renderJPick(isHost) {
    lobbyEl = null;
    const j = S.juge;
    const juge = byId(j.askerId);
    const canPick = isJuge() || (isHost && (!juge || !juge.connected));
    return h('div', { class: 'room' },
      jQuestionCard(h('p', { class: 'hint' }, canPick ? 'Choisis ta réponse préférée. Les auteurs restent secrets jusqu\'à ton choix.' : `${jugeName()} lit les réponses et choisit sa préférée…`)),
      h('div', { class: 'answers' }, j.list.map((a, i) => h(canPick ? 'button' : 'div', {
        class: 'answer' + (canPick ? ' pickable' : '') + (a.id === S.myAnswerId ? ' mine' : ''),
        onclick: canPick ? () => act('jpick', { id: a.id }) : null,
      }, h('span', { class: 'ans-n' }, String(i + 1)), h('span', { class: 'ans-t' }, a.text),
         a.id === S.myAnswerId && !canPick ? h('span', { class: 'ans-mine' }, 'ta réponse') : null,
         canPick ? h('span', { class: 'ans-cta' }, 'Choisir') : null))),
    );
  }

  // --- 4. résultat de la manche ---
  function renderJResult(isHost) {
    lobbyEl = null;
    const j = S.juge;
    const w = j.winner;
    const winner = byId(w.pid) || { id: w.pid, name: '???' };
    return h('div', { class: 'room' },
      h('div', { class: 'card stack center-text qdn-result' },
        h('p', { class: 'hint' }, `${jugeName()} a demandé : « ${j.question} »`),
        h('blockquote', { class: 'charge win-answer' }, '« ', w.text, ' »'),
        h('span', { class: 'avatar winner-av', style: `background:${colorFor(winner.id)}` }, winner.name[0].toUpperCase()),
        h('div', { class: 'verdict' }, `${winner.name} gagne 1 point !`),
      ),
      h('div', { class: 'card stack' },
        h('h3', {}, 'Toutes les réponses'),
        h('ul', { class: 'other-charges' }, j.list.map(a => h('li', { class: a.id === w.id ? 'win' : '' },
          h('span', { class: 'txt' }, '« ' + a.text + ' »'), h('span', { class: 'by' }, '— ' + qName(a.pid) + (a.id === w.id ? ' 🏆' : ''))))),
      ),
      h('div', { class: 'card' }, h('div', { class: 'players-head' }, h('h3', {}, 'Scores'), h('span', {}, `+1 pour ${winner.name}`)), scoreList(j.scores, [w.pid])),
      isHost
        ? h('div', { class: 'bar-actions' }, h('button', { class: 'btn accent', style: 'min-width:240px', onclick: () => act('next') }, 'Manche suivante →'))
        : h('div', { class: 'waiting' }, h('div', { class: 'spinner' }), h('span', { class: 'dots' }, 'L\'hôte lance la manche suivante')),
    );
  }

  // ================== RÉSULTATS FINAUX (tous les jeux) ==================
  function finalActions(isHost) {
    return isHost
      ? h('div', { class: 'bar-actions' },
          h('button', { class: 'btn accent', onclick: () => act('start') }, 'Rejouer'),
          h('button', { class: 'btn ghost', onclick: () => act('lobby') }, 'Retour au groupe · changer de jeu'))
      : h('div', { class: 'waiting' }, h('div', { class: 'spinner' }), h('span', { class: 'dots' }, 'L\'hôte choisit la suite'));
  }

  function podium(scores, unit = 'point') {
    const best = Math.max(0, ...S.players.map(p => scores[p.id] || 0));
    const champs = S.players.filter(p => best > 0 && (scores[p.id] || 0) === best);
    return h('div', { class: 'card stack center-text qdn-result' },
      h('span', { class: 'label' }, `Fin de partie · ${gameInfo(S.game).title}`),
      h('div', { class: 'trophy' }, '🏆'),
      h('div', { class: 'verdict' }, champs.length ? `${champs.map(p => p.name).join(' & ')} ${champs.length > 1 ? 'gagnent' : 'gagne'} !` : 'Aucun point marqué'),
      champs.length ? h('p', { class: 'hint' }, `${best} ${unit}${best > 1 ? 's' : ''}`) : null,
    );
  }

  function emptyFinal(msg) {
    return h('div', { class: 'card stack center-text' }, h('div', { class: 'trophy' }, '🏁'), h('div', { class: 'verdict' }, 'Partie terminée'), h('p', { class: 'hint' }, msg));
  }

  function renderFinal(isHost) {
    lobbyEl = null;
    const F = S.final || {};
    let parts = [];
    if (S.game === 'proces') {
      parts.push(...window.ProcesUI.final());
    } else if (S.game === 'tu-preferes') {
      const rounds = F.rounds || [];
      if (!rounds.length) parts.push(emptyFinal('Aucune question jouée.'));
      else {
        // stats : qui est le plus souvent dans la minorité
        const minority = {}, played = {};
        rounds.forEach(r => {
          const maj = r.a === r.b ? null : (r.a > r.b ? 'a' : 'b');
          Object.entries(r.votes || {}).forEach(([pid, v]) => { played[pid] = (played[pid] || 0) + 1; if (maj && v !== maj) minority[pid] = (minority[pid] || 0) + 1; });
        });
        const ranked = S.players.filter(p => played[p.id]).map(p => ({ p, m: minority[p.id] || 0, n: played[p.id] })).sort((x, y) => y.m - x.m);
        const topM = ranked.length ? ranked[0].m : 0;
        const tops = topM > 0 ? ranked.filter(r => r.m === topM) : [];
        const allTied = tops.length > 1 && tops.length === ranked.length;
        const weird = tops.length === 1 ? tops[0] : null;
        const sheep = [...ranked].sort((x, y) => x.m - y.m)[0];
        parts.push(h('div', { class: 'card stack center-text qdn-result' },
          h('span', { class: 'label' }, `Fin de partie · ${rounds.length} question${rounds.length > 1 ? 's' : ''}`),
          h('div', { class: 'trophy' }, '😈'),
          h('div', { class: 'verdict' }, weird ? `${weird.p.name} est le plus tordu du groupe`
            : allTied ? 'Égalité parfaite : vous êtes tous aussi tordus.'
            : tops.length ? `${tops.map(r => r.p.name).join(' et ')} sont les plus tordus du groupe`
            : 'Vous pensez tous pareil. Inquiétant.'),
          weird ? h('p', { class: 'hint' }, `Dans la minorité ${weird.m} fois sur ${weird.n}.`) : null,
          sheep && weird && sheep.p.id !== weird.p.id ? h('p', { class: 'hint' }, `🐑 Le mouton : ${sheep.p.name} (toujours avec la majorité ou presque)`) : null));
        parts.push(h('div', { class: 'card' },
          h('div', { class: 'players-head' }, h('h3', {}, 'Fois dans la minorité'), h('span', {}, 'plus c\'est haut, plus c\'est grave')),
          h('ul', { class: 'record' }, ranked.map((r, i) => h('li', {}, h('span', { class: 'rank' }, String(i + 1)), avatar(r.p), h('span', { class: 'rname' }, r.p.name), h('span', {}), h('span', { class: 'pts' }, `${r.m}/${r.n}`))))));
        parts.push(h('div', { class: 'card stack' }, h('h3', {}, 'Récap des questions'),
          h('ul', { class: 'recap' }, rounds.map(r => {
            const t = r.a + r.b, pa = t ? Math.round(r.a / t * 100) : 0;
            return h('li', {},
              h('div', { class: 'recap-q' }, h('span', { class: r.a >= r.b ? 'w' : '' }, r.question.a), h('small', {}, ' ou '), h('span', { class: r.b >= r.a ? 'w' : '' }, r.question.b)),
              h('div', { class: 'split' }, h('div', { class: 'sa', style: `width:${pa}%` }), h('div', { class: 'sb', style: `width:${t ? 100 - pa : 0}%` })),
              h('small', { class: 'hint' }, `${pa}% / ${t ? 100 - pa : 0}%`));
          }))));
      }
    } else if (S.game === 'tribunal') {
      const cases = F.cases || [];
      parts.push(cases.length ? h('div', { class: 'card stack center-text qdn-result' },
        h('span', { class: 'label' }, `Fin de session · ${cases.length} affaire${cases.length > 1 ? 's' : ''}`),
        h('div', { class: 'trophy' }, '⚖'),
        h('div', { class: 'verdict' }, `${cases.filter(c => c.isGuilty).length} condamnation${cases.filter(c => c.isGuilty).length > 1 ? 's' : ''}, ${cases.filter(c => !c.isGuilty).length} acquittement${cases.filter(c => !c.isGuilty).length > 1 ? 's' : ''}`))
        : emptyFinal('Aucune affaire jugée.'));
      const rc = recordCard(); if (rc) parts.push(rc);
      if (cases.length) parts.push(h('div', { class: 'card stack' }, h('h3', {}, 'Les affaires'),
        h('ul', { class: 'other-charges' }, cases.map(c => h('li', {},
          h('span', { class: 'txt' }, h('b', {}, `${qName(c.accusedId)} — ${c.isGuilty ? 'COUPABLE' : 'innocent·e'}`), ` (${c.guilty}–${c.innocent})`),
          h('span', { class: 'by' }, '« ' + c.accusation + ' »'))))));
    } else if (S.game === 'qui-de-nous') {
      parts.push(podium(F.scores || {}));
      parts.push(h('div', { class: 'card' }, h('div', { class: 'players-head' }, h('h3', {}, 'Classement')), scoreList(F.scores || {})));
      if ((F.history || []).length) parts.push(h('div', { class: 'card stack' }, h('h3', {}, 'Le verdict du groupe'),
        h('ul', { class: 'other-charges' }, F.history.map(x => h('li', {},
          h('span', { class: 'txt' }, 'Qui de nous ', h('b', {}, x.text), ' ?'),
          h('span', { class: 'by' }, x.winners.length ? '→ ' + x.winners.map(qName).join(', ') : '→ personne'))))));
    } else if (S.game === 'meilleure-reponse') {
      parts.push(podium(F.scores || {}));
      parts.push(h('div', { class: 'card' }, h('div', { class: 'players-head' }, h('h3', {}, 'Classement')), scoreList(F.scores || {})));
      if ((F.history || []).length) parts.push(h('div', { class: 'card stack' }, h('h3', {}, 'Les meilleures réponses'),
        h('ul', { class: 'other-charges' }, F.history.map(x => h('li', {},
          h('span', { class: 'by' }, `${qName(x.askerId)} : « ${x.question} »`),
          h('span', { class: 'txt' }, h('b', {}, '« ' + x.answer + ' »'), ' — ' + qName(x.winnerId)))))));
    }
    return h('div', { class: 'room' }, ...parts, finalActions(isHost));
  }

  // Pont pour les modules de jeu séparés (public/proces.js)
  window.SS = {
    h, api, toast, store, colorFor, gameInfo,
    act: (a, b) => act(a, b),
    renderRoom: () => renderRoom(),
    get S() { return S; },
    get ctx() { return ctx; },
    get clockOffset() { return clockOffset; },
  };

  route();
})();
