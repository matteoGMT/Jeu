/* Le cours est boring nan ? — client */
(() => {
  'use strict';

  // ---------- quel site ? (« Le cours est boring » ou « Fini les bêtises ») ----------
  const SITE = window.SITE || { mode: 'fun' };
  const REV = SITE.mode === 'revision';

  // ---------- catalogue des jeux ----------
  const ALL_GAMES = [
    { id: 'tu-preferes', title: 'Tu préfères ?', tag: 'Disponible', art: 'A/B', eyebrow: 'Humour noir',
      desc: 'Deux options horribles, un seul choix. Les votes restent cachés jusqu\'à ce que tout le monde ait répondu.',
      long: 'Deux options atroces. Chacun vote en secret. Quand tout le monde a répondu, on découvre qui a choisi quoi.' },
    { id: 'qui-de-nous', title: 'Qui de nous ?', tag: 'Nouveau', art: '?!', eyebrow: 'Votes entre potes',
      desc: 'Chacun écrit ses « Qui de nous… », tout le monde désigne un pote… et la victime peut contester devant le tribunal !',
      long: 'Chacun écrit en secret ses propositions (« …finira en prison »). Elles tombent une par une : tout le monde désigne un joueur, et ceux qui votent avec la majorité gagnent 1 point. La personne désignée peut contester : un tribunal s\'ouvre avec juge, procureur, avocat et public.' },
    { id: 'meilleure-reponse', title: 'Meilleure Réponse', tag: 'Nouveau', art: 'Q?', eyebrow: 'Le juge tranche',
      desc: 'Un juge pose une question, les autres répondent en secret. Il choisit sa réponse préférée sans savoir qui l\'a écrite.',
      long: 'À chaque manche, un joueur devient le juge et pose une question. Les autres y répondent en secret. Le juge découvre les réponses de façon anonyme et choisit sa préférée : son auteur gagne 1 point.' },
    { id: 'imposteur', title: 'L\'Imposteur', tag: 'Nouveau', art: '🕵', eyebrow: 'Bluff +18',
      desc: 'Tout le monde a le même mot sulfureux… sauf un. Indices, soupçons, vote : démasquez l\'imposteur. Dès 3 joueurs.',
      long: 'Tout le monde reçoit le même mot (Hitler, Gueule de bois, Crématorium…), sauf l\'imposteur qui reçoit un mot proche, sans savoir qu\'il est l\'imposteur. Chacun donne un indice à tour de rôle, puis on vote pour le démasquer.' },
    { id: 'reponses', title: 'Réponses Anonymes', tag: 'Nouveau', art: '🎭', eyebrow: 'Qui a écrit ça ?!',
      desc: 'Chacun pose ses questions, tout le monde répond anonymement, on vote pour la meilleure réponse… et on découvre qui l\'a écrite.',
      long: 'En début de partie, chacun écrit en secret les questions qu\'il veut poser au groupe. Elles tombent une par une : tout le monde répond anonymement, vote pour la meilleure réponse, puis on découvre qui a écrit quoi.' },
    { id: 'mission', title: 'Mission Secrète', tag: 'Spécial cours', art: '🤫', eyebrow: 'À jouer en plein cours',
      desc: 'Chacun écrit un défi, ils sont tirés au sort… et il faut le réaliser en douce pendant le cours. Le plus rapide gagne.',
      long: 'Chacun écrit en secret un défi à réaliser pendant le cours. Les défis sont distribués au hasard et révélés un par un. Réussis le tien discrètement, fais-le valider par la moitié des joueurs : plus tu es rapide, plus tu marques. Et si c\'était légendaire, les autres peuvent te mettre des 🔥.' },
    { id: 'meme', title: 'Le Mème', art: '🖼', eyebrow: 'Légende ça',
      desc: 'Une image de mème, chacun écrit sa légende, on vote pour la plus drôle. Vos propres photos ou des mèmes connus.',
      long: 'Une image tombe : un mème connu ou une photo envoyée par quelqu\'un du groupe. Chacun écrit sa légende en secret, puis tout le monde vote pour la plus drôle. Le podium marque 5, 3 et 1 points.' },
    { id: 'codes', title: 'Agents Secrets', art: '🕶️', eyebrow: 'En équipe',
      desc: 'Un capitaine fait deviner les mots de son équipe avec un seul indice. Gare à l\'assassin. De 2 à 8 joueurs.',
      long: 'Une grille de 25 mots. Seuls les capitaines savent lesquels sont à leur équipe. Ils donnent un mot et un nombre, l\'équipe doit retrouver ses agents… sans toucher l\'assassin.' },
    { id: 'purete', title: 'Test de pureté', art: '😇', eyebrow: 'Ange ou démon',
      desc: 'Oui ou non, chacun répond en secret. Score de pureté sur 100 en alcool, drogue, moral, hygiène et sexe, puis comparaison du groupe.',
      long: 'Une série de « As-tu déjà… ? ». Tu réponds oui ou non, en secret et à ton rythme. À la fin, chacun a un score de pureté sur 100, catégorie par catégorie, et on compare tout le groupe. Personne ne voit tes réponses, seulement les scores.' },
    { id: 'politique', title: 'Orientation politique', art: '🧭', eyebrow: 'Gauche ou droite',
      desc: '30 affirmations sérieuses, de « pas du tout » à « tout à fait d\'accord ». Où tu te situes, thème par thème, et où se place tout le groupe.',
      long: '30 affirmations sur l\'économie, le travail, la société, l\'immigration et l\'environnement. Tu réponds en secret, à ton rythme. À la fin, une barre de la gauche radicale à la droite radicale montre où se place chacun, avec le détail par thème.' },
    { id: 'revision', title: 'Révisions', art: '📚', eyebrow: 'Fini les bêtises',
      desc: 'QCM et vrai/faux sur vos cours, la même question pour tout le monde, un point par bonne réponse.',
      long: 'QCM et vrai/faux tirés de vos cours. Tout le monde reçoit la même question, la bonne réponse et l\'explication s\'affichent après chaque question, et on compte les points.' },
  ];
  const GAMES = ALL_GAMES.filter(g => REV ? g.id === 'revision' : g.id !== 'revision');
  const gameInfo = id => GAMES.find(g => g.id === id) || GAMES[0];

  const $app = document.getElementById('app');
  const $topRight = document.getElementById('topbar-right');
  const $toast = document.getElementById('toast');

  // ---------- helpers ----------
  // Élément en cours de saisie à ne jamais retirer de la page pendant un rendu (sinon le clavier du téléphone se ferme)
  let PROTECT = null;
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
      if (PROTECT && c === PROTECT) { el.append(PROTECT._ph = document.createComment('saisie')); continue; }
      el.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return el;
  }

  // Remplace le contenu de `oldParent` par celui de `newParent` sans détacher `keep` (qui est déjà dans la page).
  // Dans le nouvel arbre, `ph` marque l'endroit où `keep` doit rester. Les ancêtres de `keep` sont conservés et mis à jour.
  function chainOk(oldParent, newParent, keep, ph) {
    const nc = [...newParent.childNodes].find(n => n === ph || n.contains(ph));
    const oc = [...oldParent.childNodes].find(n => n === keep || n.contains(keep));
    if (!nc || !oc) return false;
    if (nc === ph) return oc === keep;
    if (oc === keep || oc.nodeType !== 1 || nc.nodeType !== 1 || oc.tagName !== nc.tagName) return false;
    return chainOk(oc, nc, keep, ph);
  }
  function graft(oldParent, newParent, keep, ph) {
    const kids = [...newParent.childNodes];
    const idx = kids.findIndex(n => n === ph || n.contains(ph));
    let anchor;
    if (kids[idx] === ph) anchor = keep;
    else {
      const nc = kids[idx];
      anchor = [...oldParent.childNodes].find(n => n.contains(keep));
      graft(anchor, nc, keep, ph);
      for (const a of [...anchor.attributes]) if (!nc.hasAttribute(a.name)) anchor.removeAttribute(a.name);
      for (const a of [...nc.attributes]) if (anchor.getAttribute(a.name) !== a.value) anchor.setAttribute(a.name, a.value);
    }
    for (const n of [...oldParent.childNodes]) if (n !== anchor) n.remove();
    for (let i = 0; i < idx; i++) oldParent.insertBefore(kids[i], anchor);
    let after = anchor;
    for (let i = idx + 1; i < kids.length; i++) { after.after(kids[i]); after = kids[i]; }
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
    return h('span', { class: 'avatar', style: `background:${colorFor(p.id)}` }, (p.name[0] || '?').toUpperCase());
  }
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
  function stopLive() { if (live) { live.close(); live = null; } chatDestroy(); }

  // ---------- chat général du groupe (fenêtre flottante, jamais reconstruite par les rendus) ----------
  let chat = null;
  function chatDestroy() {
    if (!chat) return;
    chat.root.remove(); chat.btn.remove();
    if (chat.onVV && window.visualViewport) { visualViewport.removeEventListener('resize', chat.onVV); visualViewport.removeEventListener('scroll', chat.onVV); }
    document.body.classList.remove('has-chat');
    chat = null;
  }
  function chatBuild() {
    const list = h('ol', { class: 'chat-list', 'aria-live': 'polite' });
    const input = h('input', { class: 'input', maxlength: 300, placeholder: 'Écris un message…', autocomplete: 'off', enterkeyhint: 'send', 'aria-label': 'Message' });
    const send = h('button', { class: 'btn', type: 'submit', 'aria-label': 'Envoyer' }, 'Envoyer');
    const form = h('form', { class: 'chat-form', onsubmit: async e => {
      e.preventDefault();
      const text = input.value.trim(); if (!text) return;
      input.value = '';
      try { await api(`/rooms/${ctx.code}/chat`, { token: ctx.token, text }); }
      catch (err) { input.value = input.value || text; toast(err.message); }
    } }, input, send);
    const badge = h('span', { class: 'chat-badge', hidden: true });
    const peek = h('button', { class: 'chat-peek', type: 'button', hidden: true, onclick: () => chatOpen(true) });
    const btn = h('button', { class: 'chat-btn', type: 'button', 'aria-label': 'Ouvrir le chat du groupe', onclick: () => chatOpen(!chat.open) }, '💬', badge);
    const panel = h('section', { class: 'chat-panel', hidden: true, 'aria-label': 'Chat du groupe' },
      h('header', {}, h('b', {}, 'Chat du groupe'), h('button', { class: 'chat-close', type: 'button', 'aria-label': 'Fermer le chat', onclick: () => chatOpen(false) }, '✕')),
      list, form);
    const root = h('div', { class: 'chat-root' }, peek, panel);
    document.body.append(root);
    document.body.classList.add('has-chat');
    chat = { code: ctx.code, root, list, input, badge, peek, panel, btn, open: false, lastId: 0, seen: store.get('chat:seen:' + ctx.code) || 0, peekT: null };
    // clavier du téléphone : garder la fenêtre au-dessus
    if (window.visualViewport) {
      chat.onVV = () => { const vv = visualViewport; const off = Math.max(0, window.innerHeight - vv.height - vv.offsetTop); root.style.setProperty('--kb', off + 'px'); };
      visualViewport.addEventListener('resize', chat.onVV); visualViewport.addEventListener('scroll', chat.onVV);
    }
  }
  function chatOpen(open) {
    if (!chat) return;
    chat.open = open;
    chat.panel.hidden = !open;
    chat.btn.classList.toggle('on', open);
    chat.btn.setAttribute('aria-label', open ? 'Fermer le chat du groupe' : 'Ouvrir le chat du groupe');
    if (open) {
      chat.peek.hidden = true;
      chat.list.scrollTop = chat.list.scrollHeight;
      chatMarkSeen();
      chat.input.focus({ preventScroll: true });
    }
  }
  function chatMarkSeen() {
    chat.seen = chat.lastId; store.set('chat:seen:' + chat.code, chat.seen);
    chat.badge.hidden = true;
  }
  function chatSync() {
    if (REV || !S) return;
    if (chat && chat.code !== S.code) chatDestroy();
    if (!chat) chatBuild();
    const msgs = S.chat || [];
    const fresh = msgs.filter(m => m.id > chat.lastId);
    if (!fresh.length) return;
    const nearBottom = chat.list.scrollHeight - chat.list.scrollTop - chat.list.clientHeight < 60;
    for (const m of fresh) {
      const mine = m.pid === S.you;
      const t = new Date(m.at);
      chat.list.append(h('li', { class: mine ? 'me' : '' },
        mine ? null : avatar({ id: m.pid, name: m.name }),
        h('div', { class: 'chat-bubble' },
          mine ? null : h('b', {}, m.name),
          h('p', {}, m.text),
          h('time', {}, `${String(t.getHours()).padStart(2, '0')}:${String(t.getMinutes()).padStart(2, '0')}`))));
    }
    while (chat.list.children.length > 120) chat.list.firstChild.remove();
    const first = chat.lastId === 0;
    chat.lastId = fresh[fresh.length - 1].id;
    if (chat.open) { if (nearBottom || first) chat.list.scrollTop = chat.list.scrollHeight; chatMarkSeen(); return; }
    const unread = msgs.filter(m => m.id > chat.seen && m.pid !== S.you).length;
    chat.badge.hidden = !unread; chat.badge.textContent = unread > 9 ? '9+' : String(unread);
    const last = fresh.filter(m => m.pid !== S.you && m.id > chat.seen).pop();
    if (last && !first) {
      chat.peek.textContent = `${last.name} : ${last.text}`;
      chat.peek.hidden = false;
      clearTimeout(chat.peekT); chat.peekT = setTimeout(() => { if (chat) chat.peek.hidden = true; }, 3500);
    }
  }

  function route() {
    const hash = location.hash.replace(/^#/, '') || '/';
    const parts = hash.split('/').filter(Boolean);
    if (parts[0] !== 'salon') stopLive();
    $topRight.replaceChildren();
    window.scrollTo(0, 0);
    if (parts[0] === 'salon' && parts[1]) return viewRoom(normCode(parts[1]));
    if (REV) return parts[0] === 'solo' ? viewSolo() : viewRevHome();
    if (GAMES.some(g => g.id === parts[0])) return viewGameEntry(parts[0]);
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
    const DOODLE = { 'tu-preferes': '⚖️', 'qui-de-nous': '👉', 'meilleure-reponse': '🎤', imposteur: '🕵️', reponses: '🎭', mission: '🤫', meme: '🖼️', codes: '🕶️', purete: '😇', politique: '🧭' };
    $app.replaceChildren(...[
      lastSession ? h('a', { class: 'resume', href: '#/salon/' + last },
        h('span', { class: 'resume-dot' }), h('span', {}, h('b', {}, 'Revenir à mon groupe'), h('small', {}, `Groupe ${last}`))) : null,
      h('section', { class: 'hero' },
        h('h1', {}, 'Le cours est boring, nan ?'),
        joinBar,
      ),
      h('h2', { class: 'list-title' }, 'Les jeux'),
      h('ul', { class: 'game-list' }, GAMES.filter(g => g.id).map(g => h('li', {},
        h('a', { class: 'game-row', href: '#/' + g.id },
          h('span', { class: 'gr-doodle', 'aria-hidden': 'true' }, DOODLE[g.id] || '🎲'),
          h('span', { class: 'gr-text' }, h('span', { class: 'gr-title' }, g.title), h('span', { class: 'gr-desc' }, g.desc)),
          h('span', { class: 'gr-go' }, 'Jouer'))))),
      SITE.revisionUrl ? h('a', { class: 'rev-link', href: SITE.revisionUrl },
        h('span', { class: 'gr-doodle', 'aria-hidden': 'true' }, '📚'),
        h('span', { class: 'gr-text' }, h('span', { class: 'gr-title' }, 'Réviser tes cours'), h('span', { class: 'gr-desc' }, 'Fini les bêtises : QCM et vrai/faux sur vos cours, seul ou en groupe.')),
        h('span', { class: 'gr-go' }, 'Ouvrir')) : null,
      h('ol', { class: 'how' },
        h('li', {}, 'Un joueur crée un groupe et partage le lien ou le code.'),
        h('li', {}, 'Les autres rejoignent avec un pseudo, sans compte.'),
        h('li', {}, 'L\'hôte choisit le jeu, et on peut en changer à tout moment.')),
      h('p', { class: 'disclaimer' }, 'Humour noir assumé, à jouer entre adultes consentants.'),
    ].filter(Boolean));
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
        const r = await api('/rooms', { name, game: G.id });
        store.set('ss:name', name);
        store.set(sessionKey(r.code), { token: r.token, playerId: r.playerId });
        location.hash = '#/salon/' + r.code;
      } catch (err) { createErr.textContent = err.message; createBtn.disabled = false; }
    }
    async function onJoin(e) {
      e.preventDefault(); joinErr.textContent = '';
      const name = joinName.value.trim(); const code = normCode(joinCode.value);
      if (code.length !== 5) return (joinErr.textContent = 'Le code fait 5 caractères.');
      if (code === 'DEBUG') { if (name) store.set('ss:name', name); return startDebug(G.id); }
      if (!name) return (joinErr.textContent = 'Choisis un pseudo.');
      joinBtn.disabled = true;
      try {
        const r = await api(`/rooms/${code}/join`, { name });
        store.set('ss:name', name);
        store.set(sessionKey(r.code), { token: r.token, playerId: r.playerId });
        location.hash = '#/salon/' + r.code;
      } catch (err) { joinErr.textContent = err.message; joinBtn.disabled = false; }
    }

    $app.replaceChildren(
      h('a', { class: 'back', href: '#/' }, '← Tous les jeux'),
      h('div', { class: 'game-head' },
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
  // Code DEBUG : crée un groupe de test perso avec 3 bots qui jouent tout seuls
  async function startDebug(game) {
    stopLive();
    $app.replaceChildren(h('div', { class: 'waiting' }, h('div', { class: 'spinner' }), 'Création du groupe de test…'));
    try {
      const name = store.get('ss:name') || 'Testeur';
      const r = await api('/rooms', { name, game: game || 'tu-preferes', debug: true });
      store.set(sessionKey(r.code), { token: r.token, playerId: r.playerId });
      location.replace('#/salon/' + r.code);
    } catch (err) { toast(err.message); location.replace('#/'); }
  }

  async function viewRoom(code) {
    if (code === 'DEBUG') return startDebug();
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
        const r = await api(`/rooms/${code}/join`, { name: n });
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
    S = null; lobbyEl = null; customDraft = null; connBanner = null; tpEl = null;
    const es = new EventSource(`/api/rooms/${code}/events?token=${encodeURIComponent(session.token)}`);
    live = es;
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
  let courtView = null;   // tribunal de « Qui de nous ? » (mis à jour sur place)
  let lastPhase = null;   // pour déclencher l'animation d'entrée au tribunal

  function phaseTitle() {
    if (S.phase === 'lobby') return 'Ton groupe';
    if (S.phase === 'final') return 'Résultats finaux';
    if (S.game === 'meilleure-reponse') return `Manche ${S.round}`;
    if (S.game === 'purete') return 'Test de pureté';
    if (S.game === 'politique') return 'Orientation politique';
    if (S.game === 'codes') return 'Agents Secrets';
    if (S.game === 'revision') return S.rv && S.rv.total ? `Question ${S.round}/${S.rv.total}` : 'Révisions';
    if (S.game === 'meme') return { mmup: 'Vos photos', mmcap: `Mème ${S.round} · légendes`, mmvote: `Mème ${S.round} · vote`, mmres: `Mème ${S.round} · résultat` }[S.phase] || 'Le Mème';
    if (S.game === 'mission') return { mwrite: 'Vos défis', mdraw: '🎰 Le tirage', mplay: 'Missions en cours' }[S.phase] || 'Mission Secrète';
    if (S.game === 'reponses') return { aw: 'Vos questions', aa: `Question ${S.round} · réponses`, av: `Question ${S.round} · vote`, ar: `Question ${S.round} · révélation` }[S.phase] || `Question ${S.round}`;
    if (S.game === 'imposteur') return { iclue: `Manche ${S.round} · indices`, ivote: `Manche ${S.round} · vote`, iguess: 'Dernière chance', iresult: `Manche ${S.round}` }[S.phase] || `Manche ${S.round}`;
    if (S.game === 'qui-de-nous') {
      if (S.phase === 'prompts') return 'Propositions';
      if (S.phase === 'qcourt') return '⚖️ Le tribunal';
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
    const showSwitch = isHost && S.phase !== 'lobby' && GAMES.length > 1;
    return h('div', { class: 'room-head-wrap' },
      h('div', { class: 'room-head' },
        h('div', { class: 'title' },
          h('span', {}, `${gameInfo(S.game).title} · ${online.length} en ligne`),
          h('h1', {}, phaseTitle()),
        ),
        h('div', { class: 'head-actions' },
          isHost && S.phase !== 'lobby' && S.phase !== 'final' ? h('button', { class: 'btn ghost small', onclick: finishGame }, REV ? '🏁 Terminer' : '🏁 Finir le jeu') : null,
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

    chatSync();
    $topRight.replaceChildren(...(chat ? [chat.btn] : []), h('button', { class: 'btn ghost small', onclick: leave }, 'Quitter'));
    const head = buildHead();
    const banner = h('div', { class: 'banner', hidden: !connBanner }, connBanner || '');

    // Animation d'entrée au tribunal (une fois, quand la contestation commence)
    const inCourt = S.game === 'qui-de-nous' && S.phase === 'qcourt' && S.qdn && S.qdn.court;
    if (inCourt && lastPhase && lastPhase !== 'qcourt') courtIntro();
    lastPhase = S.phase;

    // Tribunal : mis à jour sur place pour ne pas perdre le message en cours d'écriture
    if (inCourt) {
      const key = `${S.code}:${S.round}`;
      if (courtView && courtView.key === key && shell && document.contains(courtView.el)) {
        shell.head.replaceWith(head); shell.banner.replaceWith(banner);
        shell = { head, banner };
        courtView.update();
        chatSync();
        return;
      }
      courtView = buildCourt(key);
    } else courtView = null;
    if (!(S.game === 'qui-de-nous' && S.phase === 'prompts')) promptEl = null;
    if (!(S.game === 'meilleure-reponse' && jEl && jEl._key === `${S.phase}:${S.round}`)) jEl = null;

    // si quelqu'un écrit dans un champ gardé d'un rendu à l'autre, on ne le retire pas de la page
    const activeEl = document.activeElement;
    PROTECT = activeEl && activeEl !== document.body
      ? [lobbyEl, promptEl, jEl, imEl, imSetEl, raEl, msEl, tpEl, mmEl, cnEl].find(k => k && k.isConnected && k.contains(activeEl)) || null
      : null;
    if (PROTECT) PROTECT._ph = null;

    let body;
    if (S.phase === 'lobby') body = renderLobby(isHost);
    else if (S.phase === 'final') body = renderFinal(isHost);
    else if (S.game === 'purete') body = renderPuQ(isHost);
    else if (S.game === 'codes') body = renderCn(isHost);
    else if (S.game === 'politique') body = renderPoQ(isHost);
    else if (S.game === 'revision') body = S.phase === 'rvr' ? renderRvR(isHost) : renderRvQ(isHost);
    else if (S.game === 'meme') {
      if (S.phase === 'mmup') body = renderMmUp(isHost);
      else if (S.phase === 'mmcap') body = renderMmCap(isHost);
      else if (S.phase === 'mmvote') body = renderMmVote(isHost);
      else body = renderMmRes(isHost);
    }
    else if (S.game === 'mission') {
      if (S.phase === 'mwrite') body = renderMWrite(isHost);
      else if (S.phase === 'mdraw') body = renderMDraw(isHost);
      else body = renderMPlay(isHost);
    }
    else if (S.game === 'reponses') {
      if (S.phase === 'aw') body = renderAWrite(isHost);
      else if (S.phase === 'aa') body = renderAAnswer(isHost);
      else if (S.phase === 'av') body = renderAVote(isHost);
      else body = renderAReveal(isHost);
    }
    else if (S.game === 'imposteur') {
      if (S.phase === 'iclue') body = renderIClue(isHost);
      else if (S.phase === 'ivote') body = renderIVote(isHost);
      else if (S.phase === 'iguess') body = renderIGuess(isHost);
      else body = renderIResult(isHost);
    }
    else if (S.game === 'meilleure-reponse') {
      if (S.phase === 'jask') body = renderJAsk(isHost);
      else if (S.phase === 'janswer') body = renderJAnswer(isHost);
      else if (S.phase === 'jpick') body = renderJPick(isHost);
      else body = renderJResult(isHost);
    }
    else if (S.game === 'qui-de-nous') {
      if (S.phase === 'prompts') body = renderPrompts(isHost);
      else if (S.phase === 'qvote') body = renderQVote(isHost);
      else if (S.phase === 'qresult') body = renderQResult(isHost);
      else if (S.phase === 'qcourt') body = courtView.el;
      else body = renderFinal(isHost);
    }
    else if (S.phase === 'question') body = renderQuestion(isHost);
    else body = renderReveal(isHost);

    // garde le focus si quelqu'un est en train d'écrire
    const active = document.activeElement;
    if (!(S.game === 'imposteur' && ['iclue', 'iguess'].includes(S.phase))) imEl = null;
    if (!(S.game === 'imposteur' && S.phase === 'lobby')) imSetEl = null;
    if (!(S.game === 'reponses' && raEl && raEl._key === (S.phase === 'aw' ? 'aw' : `aa:${S.round}`))) raEl = null;
    if (!(S.game === 'mission' && S.phase === 'mwrite')) msEl = null;
    if (S.game !== 'tu-preferes' || !['lobby', 'question', 'reveal'].includes(S.phase)) tpEl = null;
    if (!(S.game === 'meme' && mmEl && mmEl._key === `${S.phase}:${S.round}`)) mmEl = null;
    if (!(S.game === 'codes' && cnEl && S.cn && cnEl._key === cnClueKey())) cnEl = null;
    if (!(S.game === 'mission' && S.phase === 'mdraw')) msSeenDrawn = 0;
    const keepers = [lobbyEl, promptEl, jEl, imEl, imSetEl, raEl, msEl, tpEl, mmEl, cnEl].filter(Boolean);
    const keep = keepers.some(k => k.contains(active)) ? { el: active, s: active.selectionStart, e: active.selectionEnd } : null;

    const roomEl = h('div', { class: 'room' },
      banner,
      S.debug ? h('p', { class: 'debug-band' }, '🧪 Mode test : Kévin, Jessica et Gérard sont des bots, ils jouent tout seuls. Tu es l\'hôte.') : null,
      head,
      body,
      !me ? h('p', { class: 'hint' }, 'Tu as été retiré du groupe.') : null,
    );
    const prot = PROTECT; PROTECT = null;
    let grafted = false;
    if (prot && prot._ph && roomEl.contains(prot._ph)) {
      const wrap = document.createElement('div'); wrap.append(roomEl);
      if (prot.isConnected && chainOk($app, wrap, prot, prot._ph)) { graft($app, wrap, prot, prot._ph); grafted = true; }
      else { prot._ph.replaceWith(prot); }
      prot._ph = null;
    }
    if (!grafted) $app.replaceChildren(roomEl);
    shell = { head, banner };
    if (courtView) courtView.update(true);

    if (!grafted && keep && document.contains(keep.el)) {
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
        h('span', {}, showVote ? `${online.filter(p => p.hasVoted).length}/${online.length} ${voteWord()}` : `${S.players.length}/20`),
      ),
      h('ul', { class: 'players' }, S.players.map(p => playerChip(p, { showVote }))),
    );
  }

  function voteWord() {
    const w = { cnplay: 'ont voté', rvq: 'ont répondu', polq: 'ont fini', pq: 'ont fini', mmup: 'prêts', mmcap: 'ont écrit', aw: 'prêts', aa: 'ont répondu', prompts: 'prêts', mwrite: 'ont écrit', janswer: 'ont répondu' }[S.phase];
    return w || 'ont voté';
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
      lobbyEl.querySelector('[data-packs]').replaceChildren(...Object.entries(S.tpPacks || {}).map(([k, pk]) =>
        h('label', { class: 'toggle' }, h('input', { type: 'checkbox', checked: pk.on, onchange: e => act('settings', { tpPacks: { [k]: e.target.checked } }) }), `${pk.label} (${pk.count} questions)`)));
      lobbyEl.querySelector('[data-count]').textContent = `${S.customCount} question${S.customCount > 1 ? 's' : ''} perso enregistrée${S.customCount > 1 ? 's' : ''}`;
      return lobbyEl;
    }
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
      h('span', { class: 'label' }, 'Paquets de questions'),
      h('div', { class: 'stack', 'data-packs': true }),
      h('p', { class: 'hint' }, 'Tout est mélangé au hasard à chaque partie, et une question déjà jouée ne revient pas tant que les autres n\'ont pas été vues.'),
      h('details', { class: 'custom' },
        h('summary', {}, '+ Ajouter vos propres questions'),
        h('div', { class: 'stack' }, ta, h('div', { class: 'bar-actions', style: 'justify-content:space-between;align-items:center' }, count, save)),
      ),
    );
    return hostSettings();
  }

  function gameSwitcher(isHost) {
    if (GAMES.length < 2) return null;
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

  function renderLobby(isHost) {
    const online = S.players.filter(p => p.connected).length;
    const host = S.players.find(p => p.isHost);
    const qdn = S.game === 'qui-de-nous';
    const jg = S.game === 'meilleure-reponse';
    const im = S.game === 'imposteur';
    const ra = S.game === 'reponses';
    const ms = S.game === 'mission';
    const mm = S.game === 'meme';
    const pu = S.game === 'purete';
    const po = S.game === 'politique';
    const rv = S.game === 'revision';
    const cn = S.game === 'codes';
    const canStart = cn ? online >= 2 : rv ? online >= 1 && S.rv && S.rv.set.parts.length > 0 : pu || po ? online >= 1 : im || ra || ms || mm ? online >= 3 : qdn || jg ? online >= 2 : (Object.values(S.tpPacks || {}).some(p => p.on) || S.customCount);
    let label;
    if (cn) label = online < 2 ? 'Il faut au moins 2 joueurs' : `🕶️ Lancer la mission · ${online} joueurs`;
    else if (rv) label = `📚 Lancer la révision · ${online} joueur${online > 1 ? 's' : ''}`;
    else if (po) label = `🧭 Commencer le test · ${online} joueur${online > 1 ? 's' : ''}`;
    else if (pu) label = `😇 Commencer le test · ${online} joueur${online > 1 ? 's' : ''}`;
    else if (mm) label = online < 3 ? `Il faut au moins 3 joueurs (${online}/3)` : `🖼️ Lancer · ${online} joueurs`;
    else if (ms) label = online < 3 ? `Il faut au moins 3 joueurs (${online}/3)` : `🤫 Écrire les défis · ${online} joueurs`;
    else if (ra) label = online < 3 ? `Il faut au moins 3 joueurs (${online}/3)` : `🎭 Écrire les questions · ${online} joueurs`;
    else if (im) label = online < 3 ? `Il faut au moins 3 joueurs (${online}/3)` : `🕵️ Distribuer les mots · ${online} joueurs`;
    else if (jg) label = online < 2 ? 'Il faut au moins 2 joueurs' : `Lancer la première manche · ${online} joueurs`;
    else if (qdn) label = online < 2 ? 'Il faut au moins 2 joueurs' : `Écrire les propositions · ${online} joueurs`;
    else label = online < 2 ? 'Lancer quand même (seul·e)' : `Lancer la partie · ${online} joueurs`;
    if (qdn || jg || im || ra || ms || mm || pu || po || rv || cn) lobbyEl = null;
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
      boardCard(),
      gameSwitcher(isHost),
      S.game === 'tu-preferes' ? tpForm() : null,
      qdn ? qdnRules() : null,
      jg ? jugeRules() : null,
      im ? imRules() : null,
      ra ? raRules() : null,
      ms ? msRules() : null,
      mm ? mmRules() : null,
      isHost && mm ? mmSettings() : null,
      pu ? puRules(isHost) : null,
      po ? poRules() : null,
      rv ? rvSettingsCard(isHost) : null,
      cn ? cnLobby(isHost) : null,
      isHost && !ms && !mm && !pu && !po && !rv && !cn ? (ra ? raSettings() : im ? imSettings() : qdn ? qdnSettings() : jg ? null : hostSettings()) : null,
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
        byLine(q),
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
      tpForm(),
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
      byLine(q),
      h('div', { class: 'results' }, resultCard('a', q.a, a), resultCard('b', q.b, b)),
      h('p', { class: 'verdict' }, verdict),
      abstained.length ? h('p', { class: 'abstain' }, `Pas de vote : ${abstained.map(p => p.name).join(', ')}`) : null,
      isHost
        ? h('div', { class: 'bar-actions' },
            h('button', { class: 'btn accent', style: 'min-width:240px', onclick: () => act('next') }, 'Question suivante'),
            h('button', { class: 'btn ghost', onclick: () => act('lobby') }, 'Retour au groupe'))
        : h('div', { class: 'waiting' }, h('div', { class: 'spinner' }), h('span', { class: 'dots' }, 'L\'hôte va lancer la question suivante')),
      tpForm(),
    );
  }

  // --- dilemmes proposés par les joueurs ---
  let tpEl = null;
  function byLine(q) {
    if (!q || !q.by) return null;
    return h('p', { class: 'by-line' }, q.by === 'anon' ? '✍️ Dilemme d\'un joueur (anonyme)' : `✍️ Dilemme de ${q.by}`);
  }
  function tpForm() {
    if (!tpEl) {
      const a = h('input', { class: 'input', type: 'text', maxlength: 140, placeholder: 'Option A', autocomplete: 'off' });
      const b = h('input', { class: 'input', type: 'text', maxlength: 140, placeholder: 'Option B', autocomplete: 'off' });
      const anon = h('input', { type: 'checkbox' });
      const btn = h('button', { class: 'btn block', type: 'submit' }, 'Ajouter le dilemme');
      const count = h('p', { class: 'hint', 'data-tpcount': '' });
      const form = h('form', { class: 'stack', onsubmit: async e => {
        e.preventDefault();
        if (!a.value.trim() || !b.value.trim()) return toast('Remplis les deux options.');
        btn.disabled = true;
        try {
          await api(`/rooms/${ctx.code}/tp-add`, { token: ctx.token, a: a.value, b: b.value, anon: anon.checked });
          a.value = ''; b.value = '';
          toast(S && S.phase === 'lobby' ? 'Ajouté ! Il sortira pendant la partie.' : 'Ajouté ! Il tombera dans les prochaines questions.');
          a.focus();
        } catch (err) { toast(err.message); }
        btn.disabled = false;
      } },
        h('div', { class: 'tp-pair' }, a, h('span', { class: 'or small' }, 'ou'), b),
        h('label', { class: 'toggle' }, anon, 'Rester anonyme'),
        btn, count);
      tpEl = h('details', { class: 'card tp-add' },
        h('summary', {}, '✍️ Proposer ton propre dilemme'),
        form);
    }
    const n = S.tpUserCount || 0;
    tpEl.querySelector('[data-tpcount]').textContent = n
      ? `${n} dilemme${n > 1 ? 's' : ''} proposé${n > 1 ? 's' : ''} par le groupe. Tout le monde peut en ajouter, même pendant la partie.`
      : 'Tout le monde peut en ajouter, même pendant la partie. Il sortira dans les questions suivantes.';
    return tpEl;
  }

  // --- classement du groupe sur toute la session ---
  function boardCard(title = 'Classement du groupe') {
    const B = S.board;
    if (!B || !B.rows.some(r => r.pts > 0)) return null;
    let rank = 0, prev = null;
    return h('div', { class: 'card board' },
      h('div', { class: 'players-head' }, h('h3', {}, title),
        h('span', {}, `${B.games} jeu${B.games > 1 ? 'x' : ''} terminé${B.games > 1 ? 's' : ''}`)),
      h('ul', { class: 'record' }, B.rows.map((r, i) => {
        if (r.pts !== prev) { rank = i + 1; prev = r.pts; }
        const medal = r.pts > 0 ? ({ 1: '🥇', 2: '🥈', 3: '🥉' }[rank] || String(rank)) : String(rank);
        return h('li', { class: r.here ? '' : 'gone' },
          h('span', { class: 'rank' }, medal), avatar(r), 
          h('span', { class: 'rname' }, r.name, r.id === S.you ? ' (toi)' : '', r.here ? '' : ' (parti)'),
          r.wins ? h('span', { class: 'wins', title: 'Jeux gagnés' }, '🏆'.repeat(Math.min(r.wins, 3)) + (r.wins > 3 ? `×${r.wins}` : '')) : h('span', {}),
          h('span', { class: 'pts' }, `${r.pts} pt${r.pts > 1 ? 's' : ''}`, r.live ? h('small', {}, ` dont ${r.live} en cours`) : null));
      })),
      h('p', { class: 'hint' }, REV ? 'Les points de toutes les séries s\'additionnent tant que vous restez dans le même groupe.' : 'Les points de tous les jeux s\'additionnent tant que vous restez dans le même groupe. Tu préfères ne rapporte pas de points.'));
  }

  // ================== OUTILS ==================
  const byId = id => S.players.find(p => p.id === id);
  const nameOf = id => (byId(id) || { name: 'Un fantôme' }).name;
  let clockOffset = 0; // serveur - client

  // Garde le serveur éveillé sur les hébergeurs gratuits (veille après 15 min sans requête)
  setInterval(() => { if (live) fetch('/api/config').catch(() => {}); }, 4 * 60 * 1000);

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
        h('li', {}, h('b', {}, 'Contestation. '), 'La personne désignée peut contester (sauf si tout le monde a voté pour elle, et dès 4 joueurs). Un tribunal s\'ouvre : un juge au hasard, un procureur qui a voté pour elle, un·e avocat·e qui n\'a pas voté pour elle, et le public. Le juge vaut 5 points, chaque membre du public 1.'),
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

  function scoreList(scores, highlight = [], amounts = {}) {
    const rows = S.players.map(p => ({ p, pts: scores[p.id] || 0 })).sort((a, b) => b.pts - a.pts);
    let rank = 0, prev = null;
    return h('ul', { class: 'record' }, rows.map((r, i) => {
      if (r.pts !== prev) { rank = i + 1; prev = r.pts; }
      const medal = r.pts > 0 ? ({ 1: '🥇', 2: '🥈', 3: '🥉' }[rank] || String(rank)) : String(rank);
      return h('li', { class: highlight.includes(r.p.id) ? 'gain' : '' },
        h('span', { class: 'rank' }, medal), avatar(r.p), h('span', { class: 'rname' }, r.p.name, r.p.id === S.you ? ' (toi)' : ''),
        highlight.includes(r.p.id) ? h('span', { class: 'plus' }, `+${amounts[r.p.id] || 1}`) : h('span', {}),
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
        q.revote ? h('div', { class: 'revote-banner' }, '🔁 ', h('b', {}, qName(q.excludedId)), ' a été acquitté·e ! Choisissez un nouveau coupable. Cette fois, pas de contestation possible.') : null,
        h('h2', { class: 'q-title qdn-q' }, 'Qui de nous ', h('em', {}, q.current.text), ' ?'),
        h('div', { class: 'target-grid' + (S.myVote ? ' has-vote' : '') }, S.players.filter(p => (p.connected || S.myVote === p.id) && p.id !== q.excludedId).map(p =>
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
    else if (winners.length === 1) headline = q.result.revote ? `Nouveau coupable : ${qName(winners[0])} !` : `C'est ${qName(winners[0])} !`;
    else headline = `Égalité : ${winners.map(qName).join(' et ')}`;
    return h('div', { class: 'room' },
      h('div', { class: 'card stack center-text qdn-result' },
        h('p', { class: 'hint' }, 'Qui de nous ', q.current.text, ' ?'),
        winners.length === 1 ? h('span', { class: 'avatar winner-av', style: `background:${colorFor(winners[0])}` }, qName(winners[0])[0].toUpperCase()) : null,
        h('div', { class: 'verdict' }, headline),
        max ? h('p', { class: 'hint' }, `${max} vote${max > 1 ? 's' : ''} sur ${total}`) : null,
        h('p', { class: 'hint' }, q.current.surprise ? 'Proposition surprise' : `Proposition de ${qName(q.current.authorId)}`),
      ),
      contestBlock(),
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
              q.remaining ? `Question suivante (${q.remaining} restante${q.remaining > 1 ? 's' : ''})` : 'Voir le classement final 🏆'),
            q.remaining ? h('button', { class: 'btn ghost', onclick: () => act('close') }, 'Terminer maintenant') : null)
        : h('div', { class: 'waiting' }, h('div', { class: 'spinner' }), h('span', { class: 'dots' }, 'L\'hôte va passer à la suite')),
    );
  }

  // ================== TRIBUNAL DE CONTESTATION (Qui de nous ?) ==================
  const COURT_ROLES = {
    juge: { emoji: '⚖️', label: 'Juge', hint: c => `Tu présides. Fais parler chacun, puis clos les débats. Ton vote vaut ${c.judgeWeight} points !` },
    procureur: { emoji: '👉', label: 'Procureur', hint: () => 'Tu as voté pour l\'accusé·e : prouve que le groupe avait raison !' },
    avocat: { emoji: '🛡️', label: 'Avocat·e', hint: () => 'Tu n\'as pas voté pour l\'accusé·e : défends-le·la et fais annuler la désignation !' },
    accuse: { emoji: '😰', label: 'Accusé·e', hint: () => 'Défends-toi ! Si tu es acquitté·e, la majorité perd son point et toi et ton avocat·e en gagnez un.' },
    public: { emoji: '👥', label: 'Public', hint: () => 'Commente les débats. Au vote, ta voix vaut 1 point.' },
  };
  function courtRole(c, id) {
    if (id === c.judgeId) return 'juge';
    if (id === c.procId) return 'procureur';
    if (id === c.avocatId) return 'avocat';
    if (id === c.accusedId) return 'accuse';
    return 'public';
  }

  function courtIntro() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const c = S.qdn.court;
    document.getElementById('court-intro')?.remove();
    const el = h('div', { id: 'court-intro', 'aria-hidden': 'true' },
      h('div', { class: 'door left' }), h('div', { class: 'door right' }),
      h('div', { class: 'ci-content' },
        h('div', { class: 'ci-gavel' }, '🔨'),
        h('div', { class: 'ci-title' }, 'OBJECTION !'),
        h('div', { class: 'ci-sub' }, `${qName(c.accusedId)} conteste le verdict`),
        h('div', { class: 'ci-sub2' }, 'Le tribunal se réunit…')));
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3400); // l'animation ne bloque jamais le jeu (pointer-events: none)
  }

  function contestBlock() {
    const q = S.qdn, ct = q.result.contest || {};
    const accusedId = q.result.winners.length === 1 ? q.result.winners[0] : null;
    if (!accusedId) return null;
    const mine = accusedId === S.you;
    if (!ct.possible) {
      return h('div', { class: 'card contest-card off' }, h('span', {}, '⚖️ '), h('span', {}, mine ? ct.reason : `${qName(accusedId)} ne peut pas contester : ${(ct.reason || '').replace(/^Tout le monde a voté pour toi : /, 'unanimité, ').replace(' !', '.')}`));
    }
    if (mine) {
      return h('div', { class: 'card contest-card' },
        h('div', { class: 'stack' },
          h('h3', {}, 'Tu n\'es pas d\'accord ?'),
          h('p', { class: 'hint' }, 'Conteste : un tribunal s\'ouvre. Si tu es acquitté·e, ceux qui ont voté pour toi perdent leur point, et toi et ton avocat·e gagnez +1. Sinon, le procureur gagne +1.')),
        h('button', { class: 'btn contest-btn', onclick: () => act('contest') }, '⚖️ CONTESTER !'));
    }
    return h('div', { class: 'card contest-card' }, h('span', { class: 'dots' }, `⚖️ ${qName(accusedId)} peut contester devant le tribunal`));
  }

  function bigAvatar(p, size) {
    return h('span', { class: 'avatar', style: `background:${colorFor(p.id)};width:${size}px;height:${size}px;font-size:${Math.round(size * 0.45)}px` }, (p.name[0] || '?').toUpperCase());
  }

  function buildCourt(key) {
    const scene = h('div', { class: 'court-scene' });
    const stageBar = h('div', { class: 'court-stagebar' });
    const panel = h('div', { class: 'court-panel' });
    const list = h('div', { class: 'chat-list' });
    const input = h('input', { class: 'input', maxlength: 300, autocomplete: 'off', enterkeyhint: 'send', placeholder: 'Prends la parole…' });
    const form = h('form', { class: 'chat-form', onsubmit: async e => {
      e.preventDefault();
      const text = input.value.trim(); if (!text) return;
      try { await api(`/rooms/${ctx.code}/court-chat`, { token: ctx.token, text }); input.value = ''; stick = true; }
      catch (x) { toast(x.message); }
    } }, input, h('button', { class: 'btn accent small', type: 'submit' }, 'Envoyer'));
    const chat = h('div', { class: 'card chat court-chatbox' }, h('h3', {}, '💬 Les débats'), list, form);
    let lastId = 0, stick = true;
    list.addEventListener('scroll', () => { stick = list.scrollHeight - list.scrollTop - list.clientHeight < 60; });

    const el = h('div', { class: 'room courtroom' }, stageBar, scene, h('div', { class: 'court-bottom' }, panel, chat));

    function lastMsg(id) {
      const c = S.qdn.court;
      for (let i = c.chat.length - 1; i >= 0; i--) {
        const m = c.chat[i];
        if (m.pid === id) return Date.now() + clockOffset - m.ts < 8000 ? m.text : null;
      }
      return null;
    }

    function character(id, size, plate) {
      const c = S.qdn.court;
      const p = byId(id) || { id: id || 'x', name: '???', connected: false };
      const said = lastMsg(id);
      const voted = c.stage === 'vote' && c.votedIds.includes(id);
      const vote = c.votes ? c.votes[id] : null;
      return h('div', { class: 'char' + (id === S.you ? ' me' : '') + (p.connected === false ? ' off' : '') },
        said ? h('div', { class: 'bubble-say' }, said.length > 90 ? said.slice(0, 88) + '…' : said) : null,
        h('div', { class: 'char-av' }, bigAvatar(p, size), voted ? h('span', { class: 'char-badge' }, '✓') : null,
          vote ? h('span', { class: 'char-badge ' + vote }, vote === 'coupable' ? '🔨' : '🕊') : null),
        h('span', { class: 'char-name' }, p.name + (id === S.you ? ' (toi)' : '')),
        plate ? h('span', { class: 'plate' }, plate) : null);
    }

    function renderScene() {
      const c = S.qdn.court;
      const pub = S.players.filter(p => ![c.judgeId, c.procId, c.avocatId, c.accusedId].includes(p.id) && p.connected);
      scene.replaceChildren(
        h('div', { class: 'bench' },
          h('div', { class: 'bench-seal' }, '⚖'),
          character(c.judgeId, 70, `⚖️ Juge · vote ×${c.judgeWeight}`),
          h('div', { class: 'bench-front' }, h('span', { class: 'gavel' }, '🔨'))),
        h('div', { class: 'floor' },
          h('div', { class: 'desk proc' }, character(c.procId, 56, '👉 Procureur'), h('div', { class: 'desk-top' })),
          h('div', { class: 'bar' },
            character(c.accusedId, 64, '😰 À la barre'),
            h('div', { class: 'bar-rail' }),
            h('p', { class: 'bar-charge' }, 'Qui de nous ', h('b', {}, S.qdn.current.text), ' ?')),
          h('div', { class: 'desk avocat' }, character(c.avocatId, 56, '🛡️ Avocat·e'), h('div', { class: 'desk-top' }))),
        h('div', { class: 'balustrade' }),
        h('div', { class: 'gallery' },
          h('span', { class: 'label' }, `👥 Public · ${pub.length} voix à 1 point`),
          h('div', { class: 'gallery-row' }, pub.length ? pub.map(p => character(p.id, 40)) : h('span', { class: 'hint' }, 'Personne dans le public'))),
      );
    }

    function tickTimer() {
      const c = S.qdn.court;
      const t = stageBar.querySelector('.timer');
      if (!t) return;
      if (!c.endsAt) { t.hidden = true; return; }
      const left = Math.max(0, Math.ceil((c.endsAt - (Date.now() + clockOffset)) / 1000));
      t.hidden = false;
      t.textContent = `⏱ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
      t.classList.toggle('urgent', left <= 15);
    }

    function renderPanel() {
      const c = S.qdn.court;
      const role = courtRole(c, S.you);
      const R = COURT_ROLES[role];
      const judgeAbsent = !(byId(c.judgeId) || {}).connected;
      const canDrive = S.you === c.judgeId || (S.hostId === S.you && judgeAbsent);
      const steps = [['debat', 'Débats'], ['vote', 'Vote'], ['verdict', 'Verdict']];
      const idx = steps.findIndex(s => s[0] === c.stage);
      stageBar.replaceChildren(
        h('div', { class: 'stepper' }, steps.map(([k, l], i) => h('span', { class: 'step' + (i < idx ? ' done' : '') + (i === idx ? ' now' : '') }, h('i', {}, String(i + 1)), l))),
        h('div', { class: 'court-meta' }, h('span', { class: 'my-role' }, `Ton rôle : ${R.emoji} ${R.label}`), h('span', { class: 'timer' })));
      const parts = [];
      if (c.stage !== 'verdict') parts.push(h('div', { class: 'card role-card role-' + role }, h('b', {}, `${R.emoji} Tu es ${R.label.toLowerCase()}`), h('span', {}, R.hint(c))));
      if (c.stage === 'debat') {
        if (canDrive) parts.push(h('button', { class: 'btn accent block', onclick: () => act('court-next') }, '🗳 Clore les débats et passer au vote'));
        else parts.push(h('p', { class: 'hint' }, `Le juge ${qName(c.judgeId)} ouvrira le vote. Sinon, il s'ouvre à la fin du temps.`));
      } else if (c.stage === 'vote') {
        const voter = c.voterIds.includes(S.you);
        const w = S.you === c.judgeId ? c.judgeWeight : 1;
        parts.push(h('div', { class: 'card stack center-text' },
          h('h3', {}, voter ? `Ton vote (vaut ${w} point${w > 1 ? 's' : ''})` : 'Le juge et le public votent…'),
          voter ? h('div', { class: 'jury' + (S.myCourtVote ? ' has-vote' : '') },
            h('button', { class: 'jury-btn guilty' + (S.myCourtVote === 'coupable' ? ' on' : ''), onclick: () => { S.myCourtVote = 'coupable'; act('court-ballot', { choice: 'coupable' }); update(); } }, h('span', {}, '🔨'), 'Coupable'),
            h('button', { class: 'jury-btn innocent' + (S.myCourtVote === 'innocent' ? ' on' : ''), onclick: () => { S.myCourtVote = 'innocent'; act('court-ballot', { choice: 'innocent' }); update(); } }, h('span', {}, '🕊'), 'Non coupable')) : null,
          h('p', { class: 'vote-status' }, `${c.votedIds.length}/${c.voterIds.length} ont voté · votes secrets jusqu'au verdict`),
          canDrive ? h('button', { class: 'btn ghost small', onclick: () => act('court-next') }, 'Clore le vote maintenant') : null));
      } else {
        const r = c.result;
        const changes = Object.entries(r.changes || {});
        parts.push(h('div', { class: 'card verdict-card ' + (r.guilty ? 'guilty' : 'innocent') },
          h('div', { class: 'stamp' }, r.guilty ? 'Coupable' : 'Acquitté·e'),
          h('p', { class: 'verdict-sub' }, r.guilty ? `La désignation de ${qName(c.accusedId)} est confirmée.` : `La désignation de ${qName(c.accusedId)} est annulée !`),
          h('div', { class: 'tally' },
            h('div', { class: 'tg' }, h('b', {}, String(r.guiltyPts)), 'pts coupable'),
            h('div', { class: 'ti' }, h('b', {}, String(r.innocentPts)), 'pts non coupable')),
          h('p', { class: 'hint' }, `Juge : ${r.judgeVote ? (r.judgeVote === 'coupable' ? '🔨 coupable' : '🕊 non coupable') + ` (×${c.judgeWeight})` : 'n\'a pas voté'} · Public : ${r.pubG} coupable, ${r.pubI} non coupable${r.guiltyPts === r.innocentPts ? ' · égalité : le doute profite à l\'accusé·e' : ''}`),
          changes.length ? h('div', { class: 'chips', style: 'justify-content:center' }, changes.map(([id, n]) => h('span', { class: 'pt-chip ' + (n > 0 ? 'up' : 'down') }, `${qName(id)} ${n > 0 ? '+' : ''}${n}`))) : null));
        parts.push(h('div', { class: 'card' }, h('div', { class: 'players-head' }, h('h3', {}, 'Scores')), scoreList(S.qdn.scores, changes.filter(([, n]) => n > 0).map(([id]) => id), Object.fromEntries(changes))));
        const canRevote = !r.guilty && (S.hostId === S.you || S.you === c.judgeId);
        if (!r.guilty) parts.push(h('div', { class: 'card stack revote-card' },
          h('b', {}, `🔁 ${qName(c.accusedId)} est acquitté·e… alors qui de nous ${S.qdn.current.text} ?`),
          h('span', { class: 'hint' }, `Nouveau vote sans ${qName(c.accusedId)}. Le nouveau coupable ne pourra pas contester.`),
          canRevote ? h('button', { class: 'btn contest-btn', onclick: () => act('revote') }, '🔁 Désigner un nouveau coupable')
            : h('span', { class: 'hint' }, 'L\'hôte ou le juge peut lancer le nouveau vote.')));
        parts.push(S.hostId === S.you
          ? h('div', { class: 'bar-actions' }, h('button', { class: 'btn ' + (r.guilty ? 'accent' : 'ghost'), style: 'min-width:240px', onclick: () => act('next') },
              S.qdn.remaining ? `Question suivante (${S.qdn.remaining} restante${S.qdn.remaining > 1 ? 's' : ''})` : 'Voir le classement final 🏆'))
          : h('div', { class: 'waiting' }, h('div', { class: 'spinner' }), h('span', { class: 'dots' }, 'L\'hôte va passer à la suite')));
      }
      panel.replaceChildren(...parts);
    }

    function update() {
      const c = S.qdn.court;
      renderScene();
      renderPanel();
      tickTimer();
      const fresh = c.chat.filter(m => m.id > lastId);
      if (fresh.length) {
        fresh.forEach(m => {
          if (!m.pid) { list.append(h('div', { class: 'msg system' }, m.text)); return; }
          const p = byId(m.pid) || { id: m.pid, name: '???' };
          const R = COURT_ROLES[courtRole(c, m.pid)];
          list.append(h('div', { class: 'msg court-' + courtRole(c, m.pid) + (m.pid === S.you ? ' mine' : '') },
            avatar(p), h('div', { class: 'bubble' }, h('span', { class: 'who' }, `${p.name} · ${R.emoji} ${R.label}`), h('span', { class: 'txt' }, m.text))));
        });
        lastId = fresh[fresh.length - 1].id;
        if (stick) requestAnimationFrame(() => { list.scrollTop = list.scrollHeight; });
      }
      form.style.display = c.stage === 'verdict' ? 'none' : '';
    }

    function tick() { if (S && S.qdn && S.qdn.court) { tickTimer(); renderScene(); } }
    return { key, el, update, tick };
  }
  setInterval(() => { if (courtView && S && S.phase === 'qcourt') courtView.tick(); }, 1000);

  // ================== MISSION SECRÈTE ==================
  let msEl = null;
  let msSeenDrawn = 0;
  const fmtDur = ms => { const s = Math.max(0, Math.floor(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

  function msRules() {
    const P = (S.ms && S.ms.points) || { order: [10, 8, 6, 5, 4], min: 3, fire: 2 };
    return h('div', { class: 'card rules' },
      h('h3', {}, 'Comment ça marche'),
      h('ol', {},
        h('li', {}, h('b', {}, 'Défis. '), 'Chacun écrit en secret un défi à réaliser discrètement pendant le cours.'),
        h('li', {}, h('b', {}, 'Tirage. '), 'Les défis sont distribués au hasard (jamais le sien) et révélés un par un : tout le monde sait qui doit faire quoi.'),
        h('li', {}, h('b', {}, 'Mission. '), 'Quand tu as réussi, clique « J\'ai réussi ! ». Il faut que la moitié des autres joueurs valident.'),
        h('li', {}, h('b', {}, 'Points. '), `Plus tu es rapide, plus tu gagnes : ${P.order.join(', ')} puis ${P.min} pts. Chaque 🔥 « trop bien fait » = +${P.fire} pts.`),
      ));
  }

  function renderMWrite(isHost) {
    lobbyEl = null;
    const M = S.ms, me = S.msMe || {};
    const online = S.players.filter(p => p.connected);
    const done = online.filter(p => M.writtenIds.includes(p.id)).length;
    if (!msEl || msEl._key !== 'write') {
      const ta = h('textarea', { class: 'input', rows: 3, maxlength: 180, placeholder: 'ex : Faire dire « banane » au prof sans qu\'il comprenne pourquoi' });
      if (me.myDefi) ta.value = me.myDefi;
      const send = h('button', { class: 'btn accent', type: 'submit' }, 'Envoyer mon défi');
      msEl = h('form', { class: 'stack', onsubmit: async e => {
        e.preventDefault();
        try { await api(`/rooms/${ctx.code}/ms-write`, { token: ctx.token, text: ta.value }); toast('Défi enregistré 🤫'); } catch (x) { toast(x.message); }
      } }, ta, send);
      msEl._key = 'write'; msEl._send = send;
      ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); msEl.requestSubmit(); } });
    }
    msEl._send.textContent = me.myDefi ? 'Modifier mon défi' : 'Envoyer mon défi';
    return h('div', { class: 'room' },
      h('div', { class: 'card stack ms-write' },
        h('span', { class: 'eyebrow' }, '🤫 Top secret'),
        h('h2', { class: 'q-title', style: 'text-align:left;font-size:clamp(26px,5vw,42px)' }, 'Écris un défi pour le cours'),
        h('p', { class: 'hint' }, 'Il sera donné à quelqu\'un d\'autre. Il doit être faisable discrètement pendant l\'heure… mais pas trop facile !'),
        msEl,
        me.myDefi ? h('p', { class: 'ok-note' }, '✓ Défi enregistré. Tu peux encore le modifier.') : null,
        h('div', { class: 'progress' }, h('div', { style: `width:${online.length ? (done / online.length) * 100 : 0}%` })),
        h('p', { class: 'vote-status' }, `${done}/${online.length} défis écrits · le tirage démarre quand tout le monde a fini`)),
      playersCard(true),
      isHost ? h('div', { class: 'bar-actions' }, h('button', { class: 'btn ghost small', onclick: () => act('ms-go') }, 'Lancer le tirage sans attendre (défis surprise pour les retardataires)')) : null);
  }

  function missionCard(x, opts = {}) {
    const p = byId(x.pid) || { id: x.pid, name: '???' };
    return h('div', { class: 'ms-card' + (opts.isNew ? ' reveal-new' : '') + (x.pid === S.you ? ' mine' : '') },
      h('div', { class: 'ms-who' }, bigAvatarSimple(p, 46), h('div', {}, h('span', { class: 'label' }, 'Mission de'), h('b', {}, p.name + (x.pid === S.you ? ' (toi)' : '')))),
      h('p', { class: 'ms-text' }, '« ', x.text, ' »'));
  }

  function renderMDraw(isHost) {
    lobbyEl = null;
    const M = S.ms;
    const fresh = M.drawn > msSeenDrawn ? M.drawn - 1 : -1;
    msSeenDrawn = M.drawn;
    const all = M.drawn >= M.total;
    const order = M.order || M.missions.map(x => x.pid);
    return h('div', { class: 'room' },
      h('div', { class: 'draw-head' },
        h('h2', { class: 'q-title', style: 'text-align:left;font-size:clamp(26px,5vw,40px)' }, all ? 'Tout le monde a sa mission' : 'Tirage des missions'),
        h('p', { class: 'vote-status', style: 'text-align:left' }, all ? 'Lisez bien qui doit faire quoi. Vous pourrez valider les missions des autres.' : `${M.drawn} sur ${M.total} révélées. La suivante arrive dans quelques secondes.`)),
      h('ol', { class: 'draw-list' }, order.map((pid, i) => {
        const x = M.missions[i];
        const p = byId(pid) || { id: pid, name: '???' };
        const state = x ? (i === fresh ? 'now' : 'done') : (i === M.drawn ? 'next' : 'wait');
        return h('li', { class: 'draw-slot ' + state + (pid === S.you ? ' mine' : '') },
          bigAvatarSimple(p, 40),
          h('span', { class: 'ds-name' }, p.name + (pid === S.you ? ' (toi)' : '')),
          h('span', { class: 'ds-text' }, x ? h('mark', {}, x.text) : (i === M.drawn ? 'tirage en cours…' : '?')));
      })),
      isHost
        ? h('div', { class: 'bar-actions' }, all
            ? h('button', { class: 'btn accent', style: 'min-width:260px', onclick: () => act('ms-go') }, 'Lancer les missions et le chrono')
            : h('button', { class: 'btn ghost small', onclick: () => act('ms-go') }, 'Tout révéler d\'un coup'))
        : h('div', { class: 'waiting' }, h('div', { class: 'spinner' }), h('span', { class: 'dots' }, all ? 'L\'hôte va lancer le chrono' : 'Tirage en cours')));
  }

  function statusChip(x) {
    if (x.status === 'done') return h('span', { class: 'ms-chip done' }, `✅ #${x.rank} en ${fmtDur(x.doneAt - S.ms.startAt)}`);
    if (x.status === 'pending') return h('span', { class: 'ms-chip pending' }, `⏳ à valider ${x.yesIds.length}/${x.need}`);
    return h('span', { class: 'ms-chip' }, x.fails ? `🔄 en cours (${x.fails} refus)` : '🕵️ en cours');
  }

  function judgeButtons(x) {
    if (x.pid === S.you) return null;
    const yes = x.yesIds.includes(S.you), no = x.noIds.includes(S.you), fire = x.fireIds.includes(S.you);
    return h('div', { class: 'ms-judge' },
      x.status === 'pending' ? h('button', { class: 'jbtn yes' + (yes ? ' on' : ''), onclick: () => act('ms-judge', { pid: x.pid, vote: 'yes' }) }, '✅ Validé') : null,
      x.status === 'pending' ? h('button', { class: 'jbtn no' + (no ? ' on' : ''), onclick: () => act('ms-judge', { pid: x.pid, vote: 'no' }) }, '❌ Pas fait') : null,
      h('button', { class: 'jbtn fire' + (fire ? ' on' : ''), onclick: () => act('ms-judge', { pid: x.pid, vote: 'fire' }) }, `🔥 Trop bien fait${x.fireIds.length ? ' · ' + x.fireIds.length : ''}`));
  }

  function renderMPlay(isHost) {
    lobbyEl = null;
    const M = S.ms;
    const mine = M.missions.find(x => x.pid === S.you);
    const pending = M.missions.filter(x => x.status === 'pending' && x.pid !== S.you);
    let myCard = null;
    if (mine) {
      let action;
      if (mine.status === 'en-cours') action = h('button', { class: 'btn claim-btn', onclick: () => act('ms-claim') }, '✅ J\'ai réussi !');
      else if (mine.status === 'pending') action = h('div', { class: 'stack center-text' },
        h('p', { class: 'vote-status' }, `⏳ En attente : ${mine.yesIds.length}/${mine.need} validations · ${mine.noIds.length} contestation(s)`),
        h('button', { class: 'btn ghost small', onclick: () => act('ms-cancel') }, 'Annuler (pas encore fait)'));
      else action = h('div', { class: 'stack center-text' },
        h('div', { class: 'verdict' }, `🏆 Mission réussie ! #${mine.rank}`),
        h('p', { class: 'hint' }, `en ${fmtDur(mine.doneAt - M.startAt)} · ${mine.points.speed} pts vitesse + ${mine.points.fire} pts 🔥 = ${mine.points.total} pts`));
      myCard = h('div', { class: 'card stack my-mission ' + mine.status },
        h('span', { class: 'label' }, '🤫 Ta mission'),
        h('p', { class: 'ms-text big' }, '« ', mine.text, ' »'),
        action);
    }
    const ranking = Object.entries(M.scores).map(([id, n]) => ({ id, n })).sort((a, b) => b.n - a.n);
    return h('div', { class: 'room' },
      h('div', { class: 'card ms-clock' }, h('span', { class: 'label' }, 'Chrono'), h('b', { 'data-since': String(M.startAt) }, '0:00'),
        h('span', { class: 'hint' }, `${M.missions.filter(x => x.status === 'done').length}/${M.total} missions réussies`)),
      myCard,
      pending.length ? h('div', { class: 'card stack pending-card' },
        h('h3', {}, `🔔 À valider (${pending.length})`),
        pending.map(x => h('div', { class: 'ms-row pend' },
          missionCard(x), statusChip(x), judgeButtons(x)))) : null,
      h('div', { class: 'card stack' }, h('h3', {}, '🗂 Toutes les missions'),
        M.missions.map(x => h('div', { class: 'ms-row ' + x.status },
          h('div', { class: 'ms-line' }, avatar(byId(x.pid) || { id: x.pid, name: '?' }), h('b', {}, qName(x.pid)), statusChip(x),
            x.status === 'done' ? h('span', { class: 'ms-pts' }, `${x.points.total} pts`) : null),
          h('p', { class: 'ms-text' }, x.text),
          x.status === 'done' ? judgeButtons(x) : null))),
      h('div', { class: 'card' }, h('div', { class: 'players-head' }, h('h3', {}, 'Classement en direct')),
        h('ul', { class: 'record' }, ranking.map((r, i) => h('li', {},
          h('span', { class: 'rank' }, r.n && i < 3 ? ['🥇', '🥈', '🥉'][i] : String(i + 1)), avatar(byId(r.id) || { id: r.id, name: '?' }),
          h('span', { class: 'rname' }, qName(r.id) + (r.id === S.you ? ' (toi)' : '')), h('span', {}), h('span', { class: 'pts' }, `${r.n} pts`))))),
      isHost ? h('div', { class: 'bar-actions' }, h('button', { class: 'btn accent', onclick: () => { if (confirm('Terminer la partie et afficher le classement final ?')) act('finish'); } }, '🔔 Fin du cours : classement final')) : null);
  }

  function msFinal() {
    const F = S.final || {};
    const missions = F.missions || [];
    const scores = F.scores || {};
    const parts = [podium(scores)];
    parts.push(h('div', { class: 'card' }, h('div', { class: 'players-head' }, h('h3', {}, 'Classement'), h('span', {}, 'vitesse + 🔥')), scoreList(scores)));
    parts.push(h('div', { class: 'card stack' }, h('h3', {}, 'Les missions… et qui les avait écrites'),
      h('ul', { class: 'other-charges' }, missions.slice().sort((a, b) => (a.rank || 99) - (b.rank || 99)).map(x => h('li', { class: x.status === 'done' ? 'win' : '' },
        h('span', { class: 'txt' }, h('b', {}, `${qName(x.pid)} — ${x.status === 'done' ? `✅ #${x.rank} en ${fmtDur(x.doneAt - F.startAt)} · ${x.points.total} pts${x.fireIds.length ? ` (🔥×${x.fireIds.length})` : ''}` : '❌ ratée'}`)),
        h('span', { class: 'by' }, `« ${x.text} » — écrit par ${x.surprise ? 'le jeu (défi surprise)' : qName(x.authorId)}`))))));
    return parts;
  }

  // chrono qui monte (éléments data-since)
  setInterval(() => {
    document.querySelectorAll('[data-since]').forEach(el => { el.textContent = fmtDur(Date.now() + clockOffset - Number(el.dataset.since)); });
  }, 500);

  // ================== AGENTS SECRETS ==================
  const CN_NAMES = { r: 'Rouge', b: 'Bleue' };
  const CN_MODES = [['auto', 'Auto'], ['equipes', 'Deux équipes'], ['fantome', 'Contre le fantôme'], ['duo', 'Duo croisé']];
  const cnModeFor = n => n <= 2 ? 'duo' : n === 3 ? 'fantome' : 'equipes';
  const CN_MODE_TXT = {
    equipes: 'Rouge contre bleue. Chaque équipe a un capitaine qui voit la carte secrète. Il faut 4 joueurs ou plus.',
    fantome: 'Une seule équipe contre le site. À chaque tour, le fantôme retrouve un de ses agents : soyez plus rapides. Dès 2 joueurs.',
    duo: 'À 2 seulement. Chacun voit une carte différente et fait deviner ses mots à l\'autre. 15 agents à trouver ensemble en 9 tours.',
  };
  let cnEl = null;
  const cnClueKey = () => `${S.code}:${S.cn.words ? S.cn.words[0] : ''}:${(S.cn.log || []).length}`;

  function cnLobby(isHost) {
    const C = S.cn || {};
    const set = C.set || { mode: 'auto', mute: true };
    const online = S.players.filter(p => p.connected);
    const eff = set.mode === 'auto' ? cnModeFor(online.length) : set.mode;
    const myTeam = (C.teams || {})[S.you];
    const caps = C.caps || {};
    const teamCol = t => h('div', { class: `cn-team cn-${t}` },
      h('h4', {}, t === 'r' ? '🔴 Équipe rouge' : '🔵 Équipe bleue'),
      h('ul', {}, online.filter(p => (C.teams || {})[p.id] === t).map(p => h('li', {}, avatar(p), h('span', {}, p.name, p.id === S.you ? ' (toi)' : ''), caps[t] === p.id ? h('span', { class: 'cn-crown', title: 'Capitaine' }, '👑') : null))),
      h('div', { class: 'cn-team-actions' },
        myTeam !== t ? h('button', { class: 'btn small', onclick: () => act('cn-team', { team: t }) }, 'Rejoindre') : null,
        myTeam === t && caps[t] !== S.you ? h('button', { class: 'btn ghost small', onclick: () => act('cn-team', { team: t, captain: true }) }, '👑 Être capitaine') : null,
        myTeam === t && caps[t] === S.you ? h('button', { class: 'btn ghost small', onclick: () => act('cn-team', { team: t, captain: false }) }, 'Ne plus être capitaine') : null));
    const none = online.filter(p => !['r', 'b'].includes((C.teams || {})[p.id]));
    return h('div', { class: 'card stack' },
      h('h3', {}, 'La mission'),
      isHost ? h('div', { class: 'rev-chips' }, CN_MODES.map(([k, l]) => h('button', { type: 'button', class: 'rev-chip' + (set.mode === k ? ' on' : ''), onclick: () => act('settings', { cnMode: k }) }, l))) : null,
      h('p', {}, h('b', {}, { equipes: 'Deux équipes', fantome: 'Contre le fantôme', duo: 'Duo croisé' }[eff]), set.mode === 'auto' ? ` (choisi selon le nombre de joueurs)` : '', ' : ', CN_MODE_TXT[eff]),
      eff === 'equipes' ? h('div', { class: 'cn-teams' }, teamCol('r'), teamCol('b')) : null,
      eff === 'equipes' && none.length ? h('p', { class: 'hint' }, `Sans équipe : ${none.map(p => p.name).join(', ')}. Ils seront placés automatiquement.`) : null,
      eff === 'fantome' ? h('p', { class: 'hint' }, caps.r && online.some(p => p.id === caps.r) && (C.teams || {})[caps.r] === 'r' ? `Capitaine : ${(byId(caps.r) || {}).name}.` : 'Le capitaine sera tiré au sort.', ' ',
        caps.r !== S.you ? h('button', { class: 'btn ghost small', onclick: () => act('cn-team', { team: 'r', captain: true }) }, '👑 Être capitaine') : null) : null,
      eff === 'equipes' && isHost ? h('button', { class: 'btn ghost small', onclick: () => act('settings', { cnShuffle: true }) }, '🎲 Équipes au hasard') : null,
      isHost && eff !== 'duo' ? h('label', { class: 'toggle' }, h('input', { type: 'checkbox', checked: !!set.mute, onchange: e => act('settings', { cnMute: e.target.checked }) }), 'Les capitaines n\'ont pas le droit d\'écrire dans le chat pendant la partie') : null,
      h('details', { class: 'cn-rules' }, h('summary', {}, 'Les règles'),
        h('ul', {},
          h('li', {}, 'Le capitaine donne un seul mot et un nombre, par exemple « Plage 3 » : trois mots de la grille ont un lien avec « plage ».'),
          h('li', {}, 'L\'équipe touche les mots qu\'elle pense être les siens. Un mot est retourné quand la majorité de l\'équipe est d\'accord.'),
          h('li', {}, 'Bon mot : on continue (jusqu\'au nombre annoncé + 1). Mot neutre ou de l\'autre équipe : le tour s\'arrête.'),
          h('li', {}, 'L\'assassin fait perdre immédiatement.'),
          h('li', {}, 'L\'indice ne peut pas être un mot de la grille, ni le contenir.'))));
  }

  function cnTileCls(C, me, i) {
    const cls = ['cn-tile'];
    if (C.mode === 'duo') {
      if (C.found[i]) cls.push('found');
      else {
        if (C.neutral.A.includes(i)) cls.push('nA');
        if (C.neutral.B.includes(i)) cls.push('nB');
        if (C.neutral.A.includes(i) && C.neutral.B.includes(i)) cls.push('dead');
        if (me && me.key) cls.push('k-' + me.key[i]);
      }
    } else {
      const r = C.revealed[i];
      if (r) cls.push('rev', 'c-' + r);
      else if (me && me.key) cls.push('k-' + me.key[i]);
    }
    return cls;
  }

  function cnGrid(C, me, canVote) {
    return h('div', { class: 'cn-grid' + (canVote ? ' voting' : '') }, C.words.map((w, i) => {
      const voters = (C.votes[i] || []).map(id => byId(id)).filter(Boolean);
      const cls = cnTileCls(C, me, i);
      const open = C.mode === 'duo' ? !C.found[i] && !C.neutral[C.giverSide].includes(i) : !C.revealed[i];
      const mine = canVote && open && (C.votes[i] || []).includes(S.you);
      if (mine) cls.push('my-vote');
      return h('button', { class: cls.join(' '), disabled: !(canVote && open) || null,
        onclick: () => act('cn-vote', { idx: i }) },
        h('span', { class: 'cn-word' + (w.length >= 9 ? ' long' : '') }, w),
        voters.length ? h('span', { class: 'cn-voters' }, voters.map(p => avatar(p))) : null,
        C.mode === 'duo' && !C.found[i] && (C.neutral.A.includes(i) || C.neutral.B.includes(i))
          ? h('span', { class: 'cn-nmark', title: 'Neutre pour' }, ['A', 'B'].filter(sd => C.neutral[sd].includes(i)).map(sd => (byId(C.sides[sd]) || { name: '?' }).name[0]).join('')) : null);
    }));
  }

  function cnClueForm() {
    if (!cnEl) {
      const word = h('input', { class: 'input', maxlength: 30, placeholder: 'Ton indice (un seul mot)', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'send' });
      let n = 1;
      const nums = h('div', { class: 'rev-chips cn-nums' });
      const drawNums = () => nums.replaceChildren(...[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(v => h('button', { type: 'button', class: 'rev-chip' + (n === v ? ' on' : ''), onclick: () => { n = v; drawNums(); } }, v === 0 ? '∞' : String(v))));
      drawNums();
      const send = h('button', { class: 'btn accent block', type: 'submit' }, 'Donner l\'indice');
      cnEl = h('form', { class: 'stack cn-clue-form', onsubmit: async e => {
        e.preventDefault();
        const w = word.value.trim();
        if (!w) return toast('Écris ton indice.');
        if (/\s/.test(w)) return toast('Un seul mot pour l\'indice.');
        send.disabled = true;
        try { await api(`/rooms/${ctx.code}/cn-clue`, { token: ctx.token, word: w, n }); word.value = ''; }
        catch (err) { toast(err.message); }
        send.disabled = false;
      } }, h('label', { class: 'label' }, 'À toi de donner l\'indice'), word, h('span', { class: 'label' }, 'Combien de mots ?'), nums, send);
      cnEl._key = cnClueKey();
    }
    return cnEl;
  }

  function cnStatus(C) {
    if (C.mode === 'duo') return h('div', { class: 'cn-status' },
      h('span', { class: 'cn-pill duo' }, `🕶️ ${C.foundCount}/${C.total} agents`),
      h('span', { class: 'cn-pill' + (C.tokens <= 2 ? ' warn' : '') }, `⏳ ${C.tokens} tour${C.tokens > 1 ? 's' : ''}`));
    if (C.mode === 'fantome') return h('div', { class: 'cn-status' },
      h('span', { class: 'cn-pill c-r' }, `Vous : ${C.left.r} à trouver`),
      h('span', { class: 'cn-pill ghost' }, `👻 Fantôme : ${C.left.b}`));
    return h('div', { class: 'cn-status' },
      h('span', { class: 'cn-pill c-r' + (C.turn === 'r' ? ' turn' : '') }, `🔴 ${C.left.r}`),
      h('span', { class: 'cn-turn' }, `Au tour de l'équipe ${C.turn === 'r' ? 'rouge' : 'bleue'}`),
      h('span', { class: 'cn-pill c-b' + (C.turn === 'b' ? ' turn' : '') }, `🔵 ${C.left.b}`));
  }

  function cnLog(C) {
    const items = (C.log || []).slice().reverse();
    if (!items.length) return null;
    const who = id => (byId(id) || { name: '?' }).name;
    const colTxt = c => ({ r: '🔴', b: '🔵', n: '⚪', x: '💀', g: '🟢' }[c] || '');
    return h('div', { class: 'card stack' }, h('h3', {}, 'Journal de mission'),
      h('ol', { class: 'cn-log' }, items.map(e => e.ghost
        ? h('li', { class: 'ghost' }, `👻 Le fantôme retrouve « ${e.word} »`)
        : h('li', {}, h('b', {}, `${C.mode === 'equipes' ? (e.team === 'r' ? '🔴 ' : '🔵 ') : ''}${who(e.by)} : `), h('span', { class: 'cn-cluew' }, `${e.word} · ${e.n === 0 ? '∞' : e.n}`),
            e.picks.length ? h('span', { class: 'cn-picks' }, ' → ', e.picks.map(pk => `${colTxt(pk.col)} ${pk.word}`).join(', ')) : null,
            e.stopped ? h('span', { class: 'hint' }, ' (stop)') : null))));
  }

  function renderCn(isHost) {
    lobbyEl = null;
    const C = S.cn, me = S.cnMe;
    const amGiver = C.giver === S.you;
    const amGuesser = (C.guessers || []).includes(S.you);
    const canVote = C.step === 'guess' && amGuesser;
    const giverName = (byId(C.giver) || { name: '?' }).name;
    let banner;
    if (C.step === 'clue') banner = amGiver ? cnClueForm() : h('div', { class: 'cn-wait' }, h('div', { class: 'spinner' }),
      h('span', {}, C.mode === 'duo' ? `${giverName} cherche un indice pour toi…` : `${giverName}, capitaine ${C.mode === 'equipes' ? (C.turn === 'r' ? 'rouge' : 'bleu') : ''}, cherche un indice…`));
    else {
      const left = C.clue.left;
      banner = h('div', { class: 'cn-clue' },
        h('span', { class: 'label' }, `Indice de ${giverName}`),
        h('div', { class: 'cn-clue-word' }, C.clue.word, h('span', {}, ` · ${C.clue.n === 0 ? '∞' : C.clue.n}`)),
        C.mode !== 'duo' && left !== null && Number.isFinite(left) ? h('p', { class: 'hint' }, `Encore ${left} essai${left > 1 ? 's' : ''} maximum`) : null,
        canVote ? h('p', { class: 'hint' }, C.need > 1 ? `Touche un mot. Il est retourné quand ${C.need} joueurs de l'équipe sont d'accord.` : 'Touche un mot pour le retourner.') :
          amGiver ? h('p', { class: 'hint' }, C.mode === 'duo' ? 'Ton partenaire devine. Les couleurs sont celles de ta carte.' : 'Ton équipe devine. Tu ne peux rien dire 🤐') :
          h('p', { class: 'hint' }, C.mode === 'equipes' ? `L'équipe ${C.turn === 'r' ? 'rouge' : 'bleue'} devine…` : 'Ça devine…'));
    }
    const passVoters = (C.votes.pass || []).map(id => byId(id)).filter(Boolean);
    const roleTxt = C.mode === 'duo' ? 'Tu vois ta propre carte : 🟢 tes agents à faire deviner, 💀 tes assassins.'
      : me && me.captain ? 'Tu es capitaine : tu vois la carte secrète.' : me && me.team ? `Tu es dans l'équipe ${me.team === 'r' ? 'rouge' : 'bleue'}.` : '';
    const teamsPanel = C.mode === 'equipes' ? h('div', { class: 'cn-teams compact' }, ['r', 'b'].map(t => h('div', { class: `cn-team cn-${t}` },
      h('h4', {}, t === 'r' ? '🔴 Rouge' : '🔵 Bleue'),
      h('ul', {}, Object.keys(C.gteams).filter(id => C.gteams[id] === t).map(id => byId(id)).filter(Boolean).map(p => h('li', { class: p.connected ? '' : 'off' }, avatar(p), h('span', {}, p.name), C.gcaps[t] === p.id ? h('span', { class: 'cn-crown' }, '👑') : null)))))) : null;
    return h('div', { class: 'room' },
      h('div', { class: 'card stack cn-board' },
        cnStatus(C),
        banner,
        cnGrid(C, C.mode === 'duo' ? me : me && me.captain ? me : null, canVote),
        canVote ? h('button', { class: 'btn ghost', onclick: () => act('cn-vote', { pass: true }) },
          `✋ On s'arrête là${passVoters.length ? ` (${passVoters.length}/${C.need})` : ''}`) : null,
        roleTxt ? h('p', { class: 'hint' }, roleTxt) : null),
      teamsPanel,
      cnLog(C));
  }

  function cnFinal() {
    const F = S.final, out = [];
    if (!F || !F.words) return [emptyFinal('Aucune mission jouée.')];
    const won = F.mode === 'duo' ? F.winner === 'coop' : F.mode === 'fantome' ? F.winner === 'r' : null;
    const title = F.mode === 'equipes' ? `L'équipe ${F.winner === 'r' ? 'rouge' : 'bleue'} gagne !` : won ? 'Mission réussie !' : 'Mission échouée';
    out.push(h('div', { class: 'card stack center-text cn-end ' + (F.mode === 'equipes' ? 'c-' + F.winner : won ? 'win' : 'lose') },
      h('div', { class: 'big-emoji' }, F.mode === 'equipes' ? (F.winner === 'r' ? '🔴' : '🔵') : won ? '🕶️' : '💀'),
      h('h2', { class: 'q-title' }, title), h('p', {}, F.reason || '')));
    // la carte complète
    const tiles = F.words.map((w, i) => {
      let cls = 'cn-tile rev ';
      let sub = null;
      if (F.mode === 'duo') {
        const a = F.keys.A[i], b = F.keys.B[i];
        cls += F.found[i] ? 'found' : (a === 'x' || b === 'x') ? 'c-x' : (a === 'g' || b === 'g') ? 'missed' : 'c-n';
        const nm = sd => (byId(F.sides[sd]) || { name: '?' }).name;
        const tag = sd => ({ g: '🟢', x: '💀', n: '' }[F.keys[sd][i]]);
        sub = h('span', { class: 'cn-sub' }, [tag('A') ? `${nm('A')[0]}${tag('A')}` : '', tag('B') ? `${nm('B')[0]}${tag('B')}` : ''].filter(Boolean).join(' '));
      } else cls += 'c-' + F.key[i] + (F.revealed[i] ? '' : ' late');
      return h('div', { class: cls }, h('span', { class: 'cn-word' }, w), sub);
    });
    out.push(h('div', { class: 'card stack' }, h('h3', {}, 'La carte secrète'), h('div', { class: 'cn-grid' }, tiles),
      F.mode !== 'duo' ? h('p', { class: 'hint' }, 'Les cases pâles n\'avaient pas été retournées.') : h('p', { class: 'hint' }, 'Sous chaque mot : ce qu\'il était pour chacun (initiale + 🟢 agent ou 💀 assassin).')));
    const L = cnLog(F); if (L) out.push(L);
    if (F.scores && Object.keys(F.scores).length) out.push(h('div', { class: 'card' }, h('div', { class: 'players-head' }, h('h3', {}, 'Points'), h('span', {}, '+1 par mission gagnée')), scoreList(F.scores)));
    return out;
  }

  // ================== RÉVISIONS (Fini les bêtises) ==================
  const REV_SUBJECTS = window.REV_SUBJECTS || [];
  const revCatalog = () => (window.RevEngine ? window.RevEngine.catalog(REV_SUBJECTS) : []);
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];
  const COUNTS = [5, 10, 20, 30, 50];
  const TYPES = [['mix', 'Mélange'], ['qcm', 'QCM'], ['vf', 'Vrai / faux']];

  function revSettingsDefault() {
    const c = revCatalog()[0];
    return { subject: c ? c.key : null, parts: c ? c.parts.map(p => p.key) : [], count: 10, types: 'mix' };
  }
  function revLoad() {
    const s = store.get('rev:set'), d = revSettingsDefault();
    const subj = revCatalog().find(x => s && x.key === s.subject);
    if (!subj) return d;
    const parts = (s.parts || []).filter(k => subj.parts.some(p => p.key === k));
    return { subject: subj.key, parts: parts.length ? parts : subj.parts.map(p => p.key), count: s.count || 10, types: s.types || 'mix' };
  }

  // sélecteur réutilisé (accueil solo/groupe et réglages de l'hôte)
  function revPicker(set, onChange, opts = {}) {
    const cat = opts.catalog || revCatalog();
    const subj = cat.find(x => x.key === set.subject) || cat[0];
    const chip = (on, label, onclick, extra = {}) => h('button', { type: 'button', class: 'rev-chip' + (on ? ' on' : ''), 'aria-pressed': on ? 'true' : 'false', onclick, ...extra }, label);
    const customCount = h('input', { class: 'input rev-count', type: 'number', min: 1, max: 100, inputmode: 'numeric', value: COUNTS.includes(set.count) ? '' : set.count, placeholder: 'Autre',
      onchange: e => { const n = Math.max(1, Math.min(100, parseInt(e.target.value, 10) || 0)); if (n) onChange({ ...set, count: n }); } });
    const nParts = subj ? subj.parts.filter(p => set.parts.includes(p.key)).reduce((a, p) => a + p.n, 0) : 0;
    return h('div', { class: 'stack rev-picker' },
      cat.length > 1 ? h('div', { class: 'stack' }, h('span', { class: 'label' }, 'Matière'),
        h('div', { class: 'rev-chips' }, cat.map(x => chip(x.key === subj.key, `${x.emoji} ${x.label}`, () => onChange({ ...set, subject: x.key, parts: x.parts.map(p => p.key) }))))) : null,
      subj ? h('div', { class: 'stack' }, h('span', { class: 'label' }, `${subj.emoji} ${subj.label} : quelles parties ?`),
        h('div', { class: 'rev-chips' }, subj.parts.map(p => chip(set.parts.includes(p.key), `${p.emoji} ${p.label.replace(/^Psychologie /, '')}`, () => {
          const on = set.parts.includes(p.key);
          const parts = on ? set.parts.filter(k => k !== p.key) : [...set.parts, p.key];
          onChange({ ...set, parts: subj.parts.map(x => x.key).filter(k => parts.includes(k)) });
        }))),
        !set.parts.length ? h('p', { class: 'error' }, 'Choisis au moins une partie.') : h('p', { class: 'hint' }, `${nParts} questions et notions disponibles.`)) : null,
      h('div', { class: 'stack' }, h('span', { class: 'label' }, 'Nombre de questions'),
        h('div', { class: 'rev-chips' }, COUNTS.map(n => chip(set.count === n, String(n), () => onChange({ ...set, count: n }))), customCount)),
      h('div', { class: 'stack' }, h('span', { class: 'label' }, 'Type de questions'),
        h('div', { class: 'rev-chips' }, TYPES.map(([k, l]) => chip(set.types === k, l, () => onChange({ ...set, types: k }))))),
      opts.extra || null);
  }

  function viewRevHome() {
    let set = revLoad();
    const last = store.get('ss:last');
    const lastSession = last && store.get(sessionKey(last));
    const name = h('input', { class: 'input', maxlength: 20, placeholder: 'Ton prénom ou pseudo', value: store.get('ss:name') || '', autocomplete: 'nickname', 'aria-label': 'Pseudo' });
    const joinCode = h('input', { class: 'input code', maxlength: 5, placeholder: 'CODE', autocapitalize: 'characters', autocomplete: 'off', spellcheck: 'false', 'aria-label': 'Code du groupe' });
    joinCode.addEventListener('input', () => { joinCode.value = normCode(joinCode.value); });
    const pickerBox = h('div', {});
    const draw = () => pickerBox.replaceChildren(revPicker(set, ns => { set = ns; store.set('rev:set', set); draw(); }));
    draw();
    const soloBtn = h('button', { class: 'btn accent block', onclick: () => {
      if (!set.parts.length) return toast('Choisis au moins une partie.');
      store.set('rev:set', set); location.hash = '#/solo';
    } }, 'Réviser seul');
    const groupBtn = h('button', { class: 'btn block', onclick: async () => {
      if (!set.parts.length) return toast('Choisis au moins une partie.');
      const n = name.value.trim(); if (!n) { name.focus(); return toast('Écris ton pseudo pour créer un groupe.'); }
      groupBtn.disabled = true;
      try {
        const r = await api('/rooms', { name: n, game: 'revision' });
        store.set('ss:name', n); store.set('rev:set', set);
        store.set(sessionKey(r.code), { token: r.token, playerId: r.playerId });
        await api(`/rooms/${r.code}/settings`, { token: r.token, rv: set }).catch(() => {});
        location.hash = '#/salon/' + r.code;
      } catch (err) { toast(err.message); groupBtn.disabled = false; }
    } }, 'Réviser en groupe');
    const joinBar = h('form', { class: 'join-bar', onsubmit: e => {
      e.preventDefault(); const c = normCode(joinCode.value);
      if (c.length !== 5) return toast('Le code fait 5 caractères.');
      if (name.value.trim()) store.set('ss:name', name.value.trim());
      location.hash = '#/salon/' + c;
    } }, joinCode, h('button', { class: 'btn', type: 'submit' }, 'Rejoindre'));
    $app.replaceChildren(...[
      lastSession ? h('a', { class: 'resume', href: '#/salon/' + last },
        h('span', { class: 'resume-dot' }), h('span', {}, h('b', {}, 'Revenir à mon groupe'), h('small', {}, `Groupe ${last}`))) : null,
      h('section', { class: 'hero' },
        h('h1', {}, 'Fini les bêtises'),
        h('p', { class: 'rev-sub' }, 'QCM et vrai/faux sur vos cours. Seul pour s\'entraîner, ou en groupe avec les points de tout le monde.')),
      h('div', { class: 'card stack' }, h('h3', {}, 'Ce que tu révises'), pickerBox),
      h('div', { class: 'card stack' }, h('h3', {}, 'C\'est parti'),
        soloBtn,
        h('div', { class: 'rev-or' }, h('span', {}, 'ou à plusieurs')),
        name, groupBtn,
        h('p', { class: 'hint' }, 'Tu crées le groupe et tu partages le code. Chacun répond sur son téléphone.')),
      h('div', { class: 'card stack' }, h('h3', {}, 'Rejoindre un groupe'), joinBar),
    ].filter(Boolean));
  }

  // --- solo : tout se passe dans le navigateur ---
  let solo = null;
  function viewSolo(retry) {
    const set = revLoad();
    if (!window.RevEngine || !set.parts.length) { location.hash = '#/'; return; }
    try {
      const quiz = retry ? window.RevEngine.shuffle(retry, Math.random).map(q => reshuffleQ(q)) : window.RevEngine.buildQuiz(REV_SUBJECTS, set);
      solo = { quiz, i: 0, picks: [], set };
    } catch (e) { toast(e.message); location.hash = '#/'; return; }
    drawSolo();
  }
  function reshuffleQ(q) {
    if (q.kind !== 'qcm') return { ...q };
    const order = window.RevEngine.shuffle(q.options.map((_, i) => i), Math.random);
    return { ...q, options: order.map(i => q.options[i]), answer: order.indexOf(q.answer) };
  }
  function questionCard(q, { n, total, chosen, reveal, onPick, picksBy, endsAt }) {
    const locked = chosen !== null && chosen !== undefined;
    return h('div', { class: 'card stack rev-q' + (q.long ? ' long' : '') },
      h('div', { class: 'players-head' }, h('span', { class: 'pu-chip' }, `${q.partEmoji} ${q.partLabel.replace(/^Psychologie /, '')}`),
        h('span', {}, endsAt ? h('span', { class: 'timer', 'data-ends': String(endsAt) }, '⏱') : `${n}/${total}`)),
      h('div', { class: 'progress' }, h('div', { style: `width:${((n - (reveal ? 0 : 1)) / total) * 100}%` })),
      h('h2', { class: 'rev-prompt' }, q.prompt),
      q.quote ? h('blockquote', { class: 'rev-quote' }, q.quote) : null,
      h('div', { class: 'rev-opts' + (q.kind === 'vf' ? ' vf' : '') }, q.options.map((o, i) => {
        const cls = ['rev-opt'];
        if (reveal) { if (i === reveal.answer) cls.push('good'); else if (i === chosen) cls.push('bad'); else cls.push('dim'); }
        else if (i === chosen) cls.push('picked');
        return h('button', { class: cls.join(' '), disabled: (locked || reveal) ? true : null, onclick: () => onPick(i) },
          q.kind === 'qcm' ? h('span', { class: 'rev-letter' }, LETTERS[i]) : null,
          h('span', { class: 'rev-text' }, o),
          reveal && picksBy && picksBy[i] && picksBy[i].length ? h('span', { class: 'rev-who' }, picksBy[i].map(p => avatar(p))) : null,
          reveal && i === reveal.answer ? h('span', { class: 'rev-mark' }, '✓') : reveal && i === chosen ? h('span', { class: 'rev-mark' }, '✗') : null);
      })),
      reveal ? h('div', { class: 'rev-explain ' + (chosen === reveal.answer ? 'ok' : 'ko') },
        h('b', {}, chosen === reveal.answer ? 'Bonne réponse !' : chosen === null || chosen === undefined ? 'Pas de réponse.' : 'Raté.'),
        h('p', {}, reveal.explain)) : null);
  }
  function drawSolo() {
    const { quiz, i, picks } = solo;
    if (i >= quiz.length) return drawSoloEnd();
    const q = quiz[i], chosen = picks[i];
    const reveal = chosen !== undefined ? { answer: q.answer, explain: q.explain } : null;
    const ok = picks.filter((p, k) => p === quiz[k].answer).length;
    const next = h('button', { class: 'btn accent block', onclick: () => { solo.i += 1; drawSolo(); window.scrollTo(0, 0); } }, i + 1 < quiz.length ? 'Question suivante' : 'Voir mon résultat');
    $app.replaceChildren(h('div', { class: 'room' },
      h('div', { class: 'room-head' }, h('div', { class: 'title' }, h('span', {}, `Révision solo · ${ok} bonne${ok > 1 ? 's' : ''} réponse${ok > 1 ? 's' : ''}`), h('h1', {}, `Question ${i + 1}/${quiz.length}`)),
        h('div', { class: 'head-actions' }, h('button', { class: 'btn ghost small', onclick: () => { solo.i = quiz.length; drawSolo(); } }, '🏁 Terminer'))),
      questionCard(q, { n: i + 1, total: quiz.length, chosen, reveal, onPick: k => { if (solo.picks[i] === undefined) { solo.picks[i] = k; drawSolo(); } } }),
      reveal ? next : null));
    if (reveal) next.focus({ preventScroll: true });
  }
  function pctMsg(p) { return p >= 90 ? 'Excellent, tu maîtrises.' : p >= 75 ? 'Très bien, encore quelques détails.' : p >= 50 ? 'Pas mal, mais il faut revoir certaines notions.' : 'Il faut retravailler ce chapitre.'; }
  function drawSoloEnd() {
    const { quiz, picks } = solo;
    const asked = quiz.filter((_, k) => picks[k] !== undefined);
    const okList = quiz.filter((q, k) => picks[k] === q.answer);
    const wrong = quiz.map((q, k) => ({ q, k })).filter(({ q, k }) => picks[k] !== undefined && picks[k] !== q.answer);
    const pct = asked.length ? Math.round((okList.length / asked.length) * 100) : 0;
    $app.replaceChildren(h('div', { class: 'room' },
      h('div', { class: 'card stack center-text rev-result' },
        h('p', { class: 'pu-lead' }, 'Ton résultat'),
        h('div', { class: 'rev-pct', style: `--p:${pct}` }, h('span', {}, `${pct} %`)),
        h('p', {}, h('b', {}, `${okList.length} bonne${okList.length > 1 ? 's' : ''} réponse${okList.length > 1 ? 's' : ''} sur ${asked.length}`)),
        h('p', { class: 'hint' }, pctMsg(pct))),
      h('div', { class: 'bar-actions' },
        wrong.length ? h('button', { class: 'btn accent', onclick: () => { viewSolo(wrong.map(w => w.q)); window.scrollTo(0, 0); } }, `Refaire mes erreurs (${wrong.length})`) : null,
        h('button', { class: wrong.length ? 'btn' : 'btn accent', onclick: () => { viewSolo(); window.scrollTo(0, 0); } }, 'Nouvelle série'),
        h('a', { class: 'btn ghost', href: '#/' }, 'Changer de chapitres')),
      wrong.length ? h('div', { class: 'card stack' }, h('h3', {}, 'À revoir'),
        h('ol', { class: 'rev-errors' }, wrong.map(({ q, k }) => h('li', {},
          h('p', { class: 'rev-e-q' }, q.prompt, q.quote ? h('span', {}, ` « ${q.quote} »`) : null),
          h('p', {}, h('span', { class: 'bad-t' }, '✗ ', q.options[picks[k]])),
          h('p', {}, h('span', { class: 'good-t' }, '✓ ', q.options[q.answer])),
          h('p', { class: 'hint' }, q.explain))))) : null));
  }

  // --- groupe ---
  function rvSettingsCard(isHost) {
    const R = S.rv || {};
    const set = R.set || {};
    const cat = R.catalog || [];
    const subj = cat.find(x => x.key === set.subject);
    if (!isHost) {
      return h('div', { class: 'card stack' }, h('h3', {}, 'Au programme'),
        h('p', {}, subj ? `${subj.emoji} ${subj.label} : ` : '', subj ? subj.parts.filter(p => (set.parts || []).includes(p.key)).map(p => p.label.replace(/^Psychologie /, '')).join(', ') : ''),
        h('p', { class: 'hint' }, `${set.count} questions · ${(TYPES.find(t => t[0] === set.types) || [])[1] || ''} · ${set.timer ? `${set.timer} s par question` : 'sans chrono'}`),
        h('p', { class: 'hint' }, 'L\'hôte choisit les réglages. Un point par bonne réponse.'));
    }
    const timer = h('div', { class: 'stack' }, h('span', { class: 'label' }, 'Temps par question'),
      h('div', { class: 'rev-chips' }, [[0, 'Sans chrono'], [20, '20 s'], [30, '30 s'], [45, '45 s'], [60, '60 s'], [90, '90 s']].map(([v, l]) =>
        h('button', { type: 'button', class: 'rev-chip' + (set.timer === v ? ' on' : ''), onclick: () => act('settings', { rv: { timer: v } }) }, l))));
    return h('div', { class: 'card stack' }, h('h3', {}, 'Réglages de la révision'),
      revPicker(set, ns => act('settings', { rv: ns }), { catalog: cat, extra: timer }),
      h('p', { class: 'hint' }, 'Tout le monde reçoit la même question. Après chaque question : la bonne réponse, l\'explication et les points. Un point par bonne réponse.'));
  }
  function renderRvQ(isHost) {
    lobbyEl = null;
    const R = S.rv, me = S.rvMe || {};
    if (!R.q) return h('div', { class: 'waiting' }, h('div', { class: 'spinner' }), 'Préparation…');
    const online = S.players.filter(p => p.connected);
    const done = R.answeredIds.length;
    const chosen = me.answer;
    return h('div', { class: 'room' },
      questionCard(R.q, { n: R.n, total: R.total, chosen, reveal: null, endsAt: R.endsAt, onPick: k => { if (S.rvMe && S.rvMe.answer === null) { S.rvMe.answer = k; renderRoom(); act('rv-answer', { choice: k }); } } }),
      h('p', { class: 'vote-status' }, chosen !== null && chosen !== undefined ? `Réponse envoyée. ${done}/${online.length} ont répondu.` : `${done}/${online.length} ont répondu`),
      isHost && done < online.length ? h('div', { class: 'bar-actions' }, h('button', { class: 'btn ghost small', onclick: () => act('close') }, 'Révéler sans attendre')) : null);
  }
  function renderRvR(isHost) {
    lobbyEl = null;
    const R = S.rv, me = S.rvMe || {};
    const picksBy = R.q.options.map((_, i) => Object.entries(R.reveal.picks || {}).filter(([, k]) => k === i).map(([pid]) => byId(pid) || { id: pid, name: '?' }));
    const winners = Object.entries(R.reveal.picks || {}).filter(([, k]) => k === R.reveal.answer).map(([pid]) => pid);
    return h('div', { class: 'room' },
      questionCard(R.q, { n: R.n, total: R.total, chosen: me.answer, reveal: R.reveal, picksBy }),
      h('div', { class: 'card' }, h('div', { class: 'players-head' }, h('h3', {}, 'Points'), h('span', {}, `${winners.length} bonne${winners.length > 1 ? 's' : ''} réponse${winners.length > 1 ? 's' : ''}`)),
        scoreList(R.scores, winners, Object.fromEntries(winners.map(id => [id, 1])))),
      isHost
        ? h('div', { class: 'bar-actions' }, h('button', { class: 'btn accent', style: 'min-width:240px', onclick: () => act('next') }, R.n < R.total ? 'Question suivante' : 'Voir les résultats'))
        : h('div', { class: 'waiting' }, h('div', { class: 'spinner' }), h('span', { class: 'dots' }, 'L\'hôte passe à la suite')));
  }
  function rvFinal() {
    const F = S.final || {}, out = [];
    const rows = F.rows || [];
    if (!rows.length) return [emptyFinal('Aucune question jouée.')];
    const me = rows.find(r => r.id === S.you);
    if (me) out.push(h('div', { class: 'card stack center-text rev-result' },
      h('p', { class: 'pu-lead' }, 'Ton résultat'),
      h('div', { class: 'rev-pct', style: `--p:${me.pct}` }, h('span', {}, `${me.pct} %`)),
      h('p', {}, h('b', {}, `${me.ok} bonne${me.ok > 1 ? 's' : ''} réponse${me.ok > 1 ? 's' : ''} sur ${me.n}`)),
      h('p', { class: 'hint' }, pctMsg(me.pct))));
    out.push(h('div', { class: 'card stack' }, h('h3', {}, 'Classement'),
      h('ol', { class: 'pu-rank' }, rows.map((r, i) => h('li', { class: r.id === S.you ? 'me' : '' },
        h('span', { class: 'pu-emo' }, ['🥇', '🥈', '🥉'][i] || String(i + 1)), avatar(r),
        h('span', { class: 'rname' }, h('b', {}, r.name), r.id === S.you ? ' (toi)' : '', h('small', {}, `${r.ok}/${r.n} bonnes réponses`)),
        h('span', { class: 'pu-score', style: `background:hsl(${Math.round(r.pct * 1.2)},70%,85%)` }, `${r.pct} %`))))));
    return out;
  }

  // ================== ORIENTATION POLITIQUE ==================
  const PO_ANS = [[2, 'Tout à fait d\'accord'], [1, 'Plutôt d\'accord'], [0, 'Sans avis'], [-1, 'Plutôt pas d\'accord'], [-2, 'Pas du tout d\'accord']];
  const PO_SHORT = { 'Gauche radicale': 'GR', 'Gauche': 'G', 'Centre-gauche': 'CG', 'Centre': 'C', 'Centre-droit': 'CD', 'Droite': 'D', 'Droite radicale': 'DR' };
  const PO_COLORS = ['#9e1f14', '#d7301f', '#ee9a8f', '#d6d9e4', '#93a6ec', '#2340c9', '#142673'];
  const poIdx = label => Object.keys(PO_SHORT).indexOf(label);
  // chaque palier occupe 1/7 de la barre : la position suit les seuils (-100, -60, -30, -10, 10, 30, 60, 100)
  const PO_CUTS = [-100, -60, -30, -10, 10, 30, 60, 100];
  const poPct = sc => {
    const v = Math.max(-100, Math.min(100, sc));
    let i = 0; while (i < 6 && v > PO_CUTS[i + 1]) i++;
    return ((i + (v - PO_CUTS[i]) / (PO_CUTS[i + 1] - PO_CUTS[i])) / 7) * 100;
  };
  const poScoreTxt = sc => sc === 0 ? '0' : sc < 0 ? `${-sc} à gauche` : `${sc} à droite`;

  function poRules() {
    const P = S.po || {};
    return h('div', { class: 'card stack rules' },
      h('h3', {}, 'Comment ça marche'),
      h('ol', {},
        h('li', {}, `${P.total} affirmations, de « pas du tout d'accord » à « tout à fait d'accord ». Tu réponds en secret, à ton rythme.`),
        h('li', {}, 'Dans chaque thème, la moitié des affirmations sont des positions de gauche et l\'autre moitié de droite. Le test ne pousse d\'aucun côté.'),
        h('li', {}, 'À la fin : ta place sur une barre de la gauche radicale à la droite radicale, ton détail par thème, et la position de tout le groupe.')),
      h('p', { class: 'pu-cats' }, (P.themes || []).map(t => h('span', { class: 'pu-chip' }, `${t.emoji} ${t.label}`))),
      h('p', { class: 'hint' }, 'Une seule barre gauche-droite simplifie forcément : le détail par thème compte autant que le résultat global.'));
  }

  let poAns = null, poKey = null, poBack = null;
  function renderPoQ(isHost) {
    lobbyEl = null;
    const P = S.po, n = P.total;
    const key = `${S.code}:${n}:${P.qs.map(q => q.t.length).join('')}`;
    if (poKey !== key) { poKey = key; poAns = new Array(n).fill(null); poBack = null; }
    ((S.poMe && S.poMe.answers) || []).forEach((x, i) => { if (x !== null && poAns[i] === null) poAns[i] = x; });
    const answered = poAns.filter(x => x !== null).length;
    const idx = poBack !== null ? poBack : poAns.indexOf(null);
    const online = S.players.filter(p => p.connected);
    const doneCount = online.filter(p => (P.progress[p.id] || 0) === n).length;
    if (idx === -1) {
      return h('div', { class: 'room' },
        h('div', { class: 'card stack center-text' },
          h('div', { class: 'big-emoji' }, '🗳️'),
          h('h2', { class: 'q-title' }, 'Test terminé'),
          h('p', { class: 'hint' }, 'Les résultats s\'afficheront quand tout le monde aura fini.'),
          h('button', { class: 'btn ghost small', onclick: () => { poBack = n - 1; renderRoom(); } }, 'Revoir ma dernière réponse')),
        h('div', { class: 'card stack' },
          h('div', { class: 'players-head' }, h('h3', {}, 'Avancement'), h('span', {}, `${doneCount}/${online.length} ont fini`)),
          h('ul', { class: 'pu-progress' }, online.map(p => {
            const c = P.progress[p.id] || 0;
            return h('li', {}, avatar(p), h('span', { class: 'rname' }, p.name, p.id === S.you ? ' (toi)' : ''),
              h('div', { class: 'progress' }, h('div', { style: `width:${(c / n) * 100}%` })), h('small', {}, c === n ? '✓' : `${c}/${n}`));
          }))),
        isHost && doneCount < online.length ? h('div', { class: 'bar-actions' }, h('button', { class: 'btn ghost small', onclick: () => act('close') }, 'Voir les résultats sans attendre')) : null);
    }
    const q = P.qs[idx];
    const th = P.themes.find(t => t.key === q.theme) || { emoji: '', label: '' };
    const answer = v => {
      poAns[idx] = v;
      poBack = poBack !== null && poBack < n - 1 && poAns[poBack + 1] !== null ? poBack + 1 : null;
      renderRoom();
      act('po-answer', { i: idx, v });
    };
    return h('div', { class: 'room' },
      h('div', { class: 'card stack pu-card' },
        h('div', { class: 'players-head' }, h('span', { class: 'pu-chip' }, `${th.emoji} ${th.label}`), h('span', {}, `${idx + 1}/${n}`)),
        h('div', { class: 'progress' }, h('div', { style: `width:${(answered / n) * 100}%` })),
        h('h2', { class: 'po-q' }, q.t),
        h('div', { class: 'po-btns' }, PO_ANS.map(([v, label]) =>
          h('button', { class: `btn po-a po-a${v + 2}` + (poAns[idx] === v ? ' on' : ''), onclick: () => answer(v) }, label))),
        idx > 0 ? h('button', { class: 'btn ghost small', onclick: () => { poBack = idx - 1; renderRoom(); } }, 'Affirmation précédente') : null),
      h('p', { class: 'vote-status' }, `${doneCount}/${online.length} ont fini`));
  }

  // barre gauche-droite à 7 paliers, avec un repère par joueur
  function poBar(rows, levels, opts = {}) {
    const lanes = [];
    const marks = rows.slice().sort((a, b) => (a.id === S.you) - (b.id === S.you)).map(r => {
      const x = poPct(r.score);
      let lane = 0;
      while ((lanes[lane] || []).some(o => Math.abs(o - x) < 9)) lane++;
      (lanes[lane] = lanes[lane] || []).push(x);
      return { r, x, lane };
    });
    const nl = Math.max(1, lanes.length);
    return h('div', { class: 'po-bar-wrap' + (opts.small ? ' small' : '') },
      h('div', { class: 'po-marks', style: `height:${nl * 38}px` }, marks.map(({ r, x, lane }) =>
        h('div', { class: 'po-mark' + (r.id === S.you ? ' me' : ''), style: `left:${x}%;bottom:${lane * 38}px`, title: `${r.name} : ${r.level}` },
          avatar(r), h('i', {})))),
      h('div', { class: 'po-bar' }, levels.map((l, i) => h('span', { style: `background:${PO_COLORS[i]}` }))),
      h('div', { class: 'po-labels' }, levels.map(l => h('span', {}, l))));
  }

  function poFinal() {
    const F = S.final, out = [];
    if (!F.rows.length) return [h('div', { class: 'card' }, h('p', { class: 'hint' }, 'Personne n\'a répondu.'))];
    const me = F.rows.find(r => r.id === S.you);
    if (me) {
      out.push(h('div', { class: 'card stack po-me' },
        h('p', { class: 'pu-lead' }, 'Ta position'),
        h('h2', { class: 'po-level', style: `color:${poIdx(me.level) === 3 ? 'var(--ink)' : PO_COLORS[poIdx(me.level)]}` }, me.level),
        h('p', { class: 'hint' }, `Score : ${poScoreTxt(me.score)} (sur une échelle de 100 à gauche à 100 à droite)${me.complete ? '' : ' · test pas terminé'}`),
        poBar([me], F.levels),
        h('h3', {}, 'Thème par thème'),
        h('ul', { class: 'po-themes' }, F.themes.map(t => {
          const v = me.per[t.key];
          if (v === null) return null;
          return h('li', {},
            h('span', { class: 'po-th' }, `${t.emoji} ${t.label}`),
            h('div', { class: 'po-mini' }, h('div', { class: 'po-mini-bar' }, F.levels.map((l, i) => h('span', { style: `background:${PO_COLORS[i]}` }))),
              h('i', { style: `left:${poPct(v)}%` })),
            h('b', {}, me.levels[t.key]));
        }).filter(Boolean))));
    }
    if (F.rows.length > 1) {
      out.push(h('div', { class: 'card stack' }, h('h3', {}, 'Le groupe sur la barre'), poBar(F.rows, F.levels),
        h('ol', { class: 'po-list' }, F.rows.map(r => h('li', { class: r.id === S.you ? 'me' : '' },
          avatar(r), h('span', { class: 'rname' }, r.name, r.id === S.you ? ' (toi)' : ''),
          h('span', { class: 'po-tag', style: `background:${PO_COLORS[poIdx(r.level)]};color:${[2, 3, 4].includes(poIdx(r.level)) ? 'var(--ink)' : '#fff'}` }, r.level))))));
      out.push(h('div', { class: 'card stack' }, h('h3', {}, 'Le groupe par thème'),
        h('div', { class: 'pu-table-wrap' }, h('table', { class: 'pu-table po-table' },
          h('thead', {}, h('tr', {}, h('th', {}, ''), F.themes.map(t => h('th', { title: t.label }, h('span', {}, t.emoji), h('small', {}, t.label.split(' ')[0]))), h('th', {}, h('span', {}, '🧭'), h('small', {}, 'Global')))),
          h('tbody', {}, F.rows.map(r => h('tr', { class: r.id === S.you ? 'me' : '' },
            h('th', {}, r.name),
            F.themes.map(t => { const l = r.levels[t.key]; const i = poIdx(l); return h('td', { title: l || '', style: l ? `background:${PO_COLORS[i]};color:${[2, 3, 4].includes(i) ? 'var(--ink)' : '#fff'}` : '' }, l ? PO_SHORT[l] : '–'); }),
            h('td', { class: 'tot', style: `background:${PO_COLORS[poIdx(r.level)]};color:${[2, 3, 4].includes(poIdx(r.level)) ? 'var(--ink)' : '#fff'}` }, PO_SHORT[r.level])))))),
        h('p', { class: 'hint po-legend' }, Object.entries(PO_SHORT).map(([l, s]) => `${s} = ${l}`).join(' · '))));
    }
    if (F.close && F.far) {
      const nm = id => (F.rows.find(r => r.id === id) || {}).name;
      out.push(h('div', { class: 'card stack' }, h('h3', {}, 'Les duos'),
        h('ul', { class: 'pu-ext po-duos' },
          h('li', {}, h('span', {}, '👯 Jumeaux politiques'), h('b', {}, `${nm(F.close.a)} et ${nm(F.close.b)}`)),
          h('li', {}, h('span', {}, '🍽️ Repas de famille tendu'), h('b', {}, `${nm(F.far.a)} et ${nm(F.far.b)}`)))));
    }
    return out;
  }

  // ================== TEST DE PURETÉ ==================
  const PU_TITLES = [[90, 'Ange', '😇'], [75, 'Enfant sage', '🙂'], [55, 'Dans la norme', '😏'], [35, 'Sulfureux', '😈'], [15, 'Dossier sensible', '🚨'], [0, 'Démon', '👹']];
  const puTitle = sc => PU_TITLES.find(([min]) => sc >= min);
  const puColor = sc => `hsl(${Math.round(sc * 1.25)}, 70%, ${88 - Math.abs(sc - 50) * 0.08}%)`;

  function puRules(isHost) {
    const P = S.pu || {};
    const nq = (P.cats || []).reduce((a, c) => a + c.n, 0);
    return h('div', { class: 'card stack rules' },
      h('h3', {}, 'Comment ça marche'),
      h('ol', {},
        h('li', {}, `${nq} questions « As-tu déjà… ? ». Tu réponds oui ou non, en secret, à ton rythme.`),
        h('li', {}, 'Chaque catégorie donne un score de pureté sur 100 (100 = ange, 0 = démon). Les questions les plus lourdes comptent plus.'),
        h('li', {}, 'Ton score final est la moyenne des catégories. On compare tout le groupe à la fin.'),
        h('li', {}, 'Personne ne voit tes réponses, seulement tes scores. Quelques stats anonymes du groupe s\'affichent à la fin.')),
      h('p', { class: 'pu-cats' }, (P.cats || []).map(c => h('span', { class: 'pu-chip' }, `${c.emoji} ${c.label}`))),
      isHost
        ? h('label', { class: 'toggle' }, h('input', { type: 'checkbox', checked: !!P.adult, onchange: e => act('settings', { puAdult: e.target.checked }) }),
            'Tout le monde dans le groupe a 18 ans ou plus (ajoute la catégorie 🔥 Sexe)')
        : !P.adult ? h('p', { class: 'hint' }, 'La catégorie 🔥 Sexe s\'ajoute seulement si l\'hôte confirme que tout le monde a 18 ans ou plus.') : null);
  }

  let puAns = null, puKey = null, puBack = null;
  function renderPuQ(isHost) {
    lobbyEl = null;
    const P = S.pu, n = P.total;
    const key = `${S.code}:${n}:${P.qs.map(q => q.t.length).join('')}`;
    if (puKey !== key) { puKey = key; puAns = new Array(n).fill(null); puBack = null; }
    const server = (S.puMe && S.puMe.answers) || [];
    server.forEach((x, i) => { if (x !== null && puAns[i] === null) puAns[i] = x; });
    const answered = puAns.filter(x => x !== null).length;
    let idx = puBack !== null ? puBack : puAns.indexOf(null);
    const online = S.players.filter(p => p.connected);
    if (idx === -1) {
      const doneCount = online.filter(p => (P.progress[p.id] || 0) === n).length;
      return h('div', { class: 'room' },
        h('div', { class: 'card stack center-text' },
          h('div', { class: 'big-emoji' }, '🤐'),
          h('h2', { class: 'q-title' }, 'Test terminé'),
          h('p', { class: 'hint' }, 'Ton score s\'affichera quand tout le monde aura fini.'),
          h('button', { class: 'btn ghost small', onclick: () => { puBack = n - 1; renderRoom(); } }, 'Revoir ma dernière réponse')),
        h('div', { class: 'card stack' },
          h('div', { class: 'players-head' }, h('h3', {}, 'Avancement'), h('span', {}, `${doneCount}/${online.length} ont fini`)),
          h('ul', { class: 'pu-progress' }, online.map(p => {
            const c = P.progress[p.id] || 0;
            return h('li', {}, avatar(p), h('span', { class: 'rname' }, p.name, p.id === S.you ? ' (toi)' : ''),
              h('div', { class: 'progress' }, h('div', { style: `width:${(c / n) * 100}%` })), h('small', {}, c === n ? '✓' : `${c}/${n}`));
          }))),
        isHost && doneCount < online.length ? h('div', { class: 'bar-actions' }, h('button', { class: 'btn ghost small', onclick: () => act('close') }, 'Voir les résultats sans attendre')) : null);
    }
    const q = P.qs[idx];
    const cat = P.cats.find(c => c.key === q.cat) || { emoji: '', label: '' };
    const answer = yes => {
      puAns[idx] = yes;
      const next = puBack !== null && puBack < n - 1 && puAns[puBack + 1] !== null ? puBack + 1 : null;
      puBack = next;
      renderRoom();
      act('pu-answer', { i: idx, yes });
    };
    return h('div', { class: 'room' },
      h('div', { class: 'card stack pu-card' },
        h('div', { class: 'players-head' }, h('span', { class: 'pu-chip' }, `${cat.emoji} ${cat.label}`), h('span', {}, `${idx + 1}/${n}`)),
        h('div', { class: 'progress' }, h('div', { style: `width:${(answered / n) * 100}%` })),
        h('p', { class: 'pu-lead' }, 'As-tu déjà…'),
        h('h2', { class: 'pu-q' }, q.t, ' ?'),
        h('div', { class: 'pu-btns' },
          h('button', { class: 'btn pu-yes' + (puAns[idx] === true ? ' on' : ''), onclick: () => answer(true) }, 'Oui'),
          h('button', { class: 'btn pu-no' + (puAns[idx] === false ? ' on' : ''), onclick: () => answer(false) }, 'Non')),
        idx > 0 ? h('button', { class: 'btn ghost small', onclick: () => { puBack = idx - 1; renderRoom(); } }, 'Question précédente') : null,
        h('p', { class: 'hint center-text' }, 'Réponses secrètes : les autres ne verront que tes scores.')),
      h('p', { class: 'vote-status' }, `${online.filter(p => (P.progress[p.id] || 0) === n).length}/${online.length} ont fini`));
  }

  function puFinal() {
    const F = S.final, out = [];
    if (!F.rows.length) return [h('div', { class: 'card' }, h('p', { class: 'hint' }, 'Personne n\'a répondu.'))];
    out.push(h('div', { class: 'card stack' }, h('h3', {}, 'Classement de pureté'),
      h('ol', { class: 'pu-rank' }, F.rows.map(r => {
        const [, title, emo] = puTitle(r.score);
        return h('li', { class: r.id === S.you ? 'me' : '' },
          h('span', { class: 'pu-emo' }, emo), avatar(r),
          h('span', { class: 'rname' }, h('b', {}, r.name), r.id === S.you ? ' (toi)' : '', h('small', {}, title + (r.complete ? '' : ' · pas fini'))),
          h('span', { class: 'pu-score', style: `background:${puColor(r.score)}` }, String(r.score)));
      }))));
    out.push(h('div', { class: 'card stack' }, h('h3', {}, 'Score par catégorie'),
      h('div', { class: 'pu-table-wrap' }, h('table', { class: 'pu-table' },
        h('thead', {}, h('tr', {}, h('th', {}, ''), F.cats.map(c => h('th', { title: c.label }, h('span', {}, c.emoji), h('small', {}, c.label))), h('th', {}, h('span', {}, '∑'), h('small', {}, 'Total')))),
        h('tbody', {}, F.rows.map(r => h('tr', { class: r.id === S.you ? 'me' : '' },
          h('th', {}, r.name),
          F.cats.map(c => { const v = r.per[c.key]; return h('td', { style: v === null ? '' : `background:${puColor(v)}` }, v === null ? '–' : String(v)); }),
          h('td', { class: 'tot', style: `background:${puColor(r.score)}` }, String(r.score)))))))));
    if (F.rows.length > 1) out.push(h('div', { class: 'card stack' }, h('h3', {}, 'Les extrêmes'),
      h('ul', { class: 'pu-ext' }, F.cats.map(c => {
        const r = F.rows.filter(x => x.per[c.key] !== null).sort((a, b) => b.per[c.key] - a.per[c.key]);
        if (r.length < 2) return null;
        return h('li', {}, h('span', { class: 'pu-chip' }, `${c.emoji} ${c.label}`),
          h('span', {}, '😇 ', h('b', {}, r[0].name), ` (${r[0].per[c.key]})`),
          h('span', {}, '👹 ', h('b', {}, r[r.length - 1].name), ` (${r[r.length - 1].per[c.key]})`));
      }).filter(Boolean))));
    if (F.stats.length) out.push(h('div', { class: 'card stack' }, h('h3', {}, 'Dans le groupe…'),
      h('p', { class: 'hint' }, 'Stats anonymes, sans dire qui.'),
      h('ul', { class: 'pu-stats' }, F.stats.map(x => h('li', {},
        h('b', {}, x.yes === x.n ? 'Tout le monde' : `${x.yes} sur ${x.n}`), x.yes === x.n ? ' a déjà ' : x.yes > 1 ? ' ont déjà ' : ' a déjà ', x.t)))));
    return out;
  }

  // ================== LE MÈME ==================
  let mmEl = null;

  function mmRules() {
    return h('div', { class: 'card rules' },
      h('h3', {}, 'Comment ça marche'),
      h('ol', {},
        h('li', {}, h('b', {}, 'Photos. '), 'Avant de commencer, chacun peut envoyer jusqu\'à 3 photos (la tête du prof, une photo de classe…). C\'est facultatif : des mèmes connus complètent au hasard.'),
        h('li', {}, h('b', {}, 'Légendes. '), 'Une image tombe. Chacun écrit sa légende en secret.'),
        h('li', {}, h('b', {}, 'Vote. '), 'Les légendes s\'affichent sans nom. Chacun vote pour la plus drôle (pas la sienne).'),
        h('li', {}, h('b', {}, 'Points. '), 'La légende la plus votée gagne 5 points, la 2ᵉ 3 points, la 3ᵉ 1 point. Les autres rien.'),
      ));
  }
  function mmSettings() {
    const M = S.mm || {};
    return h('div', { class: 'card stack' }, h('h3', {}, 'Réglages'),
      h('label', { class: 'toggle' }, h('input', { type: 'checkbox', checked: !!M.famous, onchange: e => act('settings', { mmFamous: e.target.checked }) }),
        `Compléter avec des mèmes connus${M.famousCount ? ` (${M.famousCount} au hasard)` : ''}`),
      h('label', { class: 'field-row' }, 'Nombre de manches',
        h('select', { class: 'input small-select', onchange: e => act('settings', { mmRounds: Number(e.target.value) }) },
          [3, 5, 6, 8, 10, 12, 15].map(n => h('option', { value: n, selected: M.rounds === n || null }, String(n))))),
      h('p', { class: 'hint' }, 'Si le groupe envoie plus de photos que de manches, toutes les photos passent quand même.'));
  }

  function memeFrame(src, caption, opts = {}) {
    const cap = h('div', { class: 'meme-cap' + (caption ? '' : ' empty') }, caption || opts.placeholder || '');
    const img = h('img', { src, alt: opts.alt || 'Image du mème', loading: 'lazy', decoding: 'async',
      onerror: e => { e.target.replaceWith(h('div', { class: 'meme-broken' }, 'Image indisponible')); } });
    const el = h('div', { class: 'meme' }, img, cap);
    el._cap = cap;
    return el;
  }

  // réduit la photo dans le navigateur avant l'envoi (max 1080 px, JPEG)
  async function shrinkImage(file) {
    if (!/^image\//.test(file.type)) throw new Error('Choisis une image.');
    const url = URL.createObjectURL(file);
    try {
      const img = await new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ko(new Error('Image illisible.')); i.src = url; });
      const scale = Math.min(1, 1080 / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(img.naturalWidth * scale)); c.height = Math.max(1, Math.round(img.naturalHeight * scale));
      const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
      for (const q of [0.82, 0.7, 0.55, 0.4]) {
        const d = c.toDataURL('image/jpeg', q);
        if (d.length * 0.75 < 880 * 1024) return d;
      }
      throw new Error('Photo trop lourde.');
    } finally { URL.revokeObjectURL(url); }
  }

  function renderMmUp(isHost) {
    lobbyEl = null;
    const M = S.mm, me = S.mmMe || {};
    const mine = me.myUploads || [];
    const amReady = M.readyIds.includes(S.you);
    const online = S.players.filter(p => p.connected);
    const readyCount = online.filter(p => M.readyIds.includes(p.id)).length;
    const input = h('input', { type: 'file', accept: 'image/*', hidden: true, onchange: async e => {
      const f = e.target.files[0]; e.target.value = '';
      if (!f) return;
      pick.disabled = true; pick.textContent = 'Envoi…';
      try { const data = await shrinkImage(f); await api(`/rooms/${ctx.code}/mm-upload`, { token: ctx.token, data }); toast('Photo ajoutée !'); }
      catch (err) { toast(err.message); }
      pick.disabled = false; pick.textContent = '📷 Ajouter une photo';
    } });
    const pick = h('button', { class: 'btn block', disabled: mine.length >= 3 || null, onclick: () => input.click() }, mine.length >= 3 ? '3 photos max' : '📷 Ajouter une photo');
    const fam = M.famous && M.famousCount;
    return h('div', { class: 'room' },
      h('div', { class: 'card stack' },
        h('h2', { class: 'q-title', style: 'font-size:clamp(26px,5vw,42px);text-align:left' }, 'Ajoute tes photos'),
        h('p', { class: 'hint' }, fam ? 'Facultatif. Jusqu\'à 3 photos par joueur, elles restent secrètes jusqu\'à leur tirage. Des mèmes connus complètent les manches.'
          : 'Jusqu\'à 3 photos par joueur, elles restent secrètes jusqu\'à leur tirage.'),
        M.error ? h('p', { class: 'banner' }, M.error) : null,
        mine.length ? h('div', { class: 'my-photos' }, mine.map(u => h('div', { class: 'thumb' },
          h('img', { src: u.src, alt: 'Ta photo' }),
          h('button', { class: 'del', 'aria-label': 'Retirer la photo', onclick: () => act('mm-del', { id: u.id }) }, '✕')))) : null,
        input, pick,
        h('div', { class: 'prop-count' }, h('b', {}, String(M.uploadCount)), ` photo${M.uploadCount > 1 ? 's' : ''} du groupe`, fam ? ' + mèmes connus' : ''),
        h('button', { class: 'btn block ' + (amReady ? 'ghost' : 'accent'), onclick: () => act('mm-ready', { ready: !amReady }) }, amReady ? '✓ Prêt (cliquer pour ajouter encore)' : 'Je suis prêt'),
        h('p', { class: 'vote-status' }, `${readyCount}/${online.length} prêts`)),
      playersCard(true),
      isHost ? h('div', { class: 'bar-actions' }, h('button', { class: 'btn ghost small', onclick: () => act('close') }, 'Commencer sans attendre')) : null);
  }

  function mmHead() {
    const M = S.mm;
    return h('div', { class: 'players-head' }, h('span', { class: 'label' }, `Mème ${S.round}/${M.total}`),
      M.endsAt ? h('span', { class: 'timer', 'data-ends': String(M.endsAt) }, '⏱') : null);
  }

  function renderMmCap(isHost) {
    lobbyEl = null;
    const M = S.mm, me = S.mmMe || {};
    const online = S.players.filter(p => p.connected);
    const done = M.capIds.length;
    if (!mmEl) {
      const frame = memeFrame(M.image.src, me.myCap, { placeholder: 'Ta légende ici' });
      const field = h('textarea', { class: 'input', rows: 2, maxlength: 120, placeholder: 'Écris ta légende…' });
      if (me.myCap) field.value = me.myCap;
      field.addEventListener('input', () => { frame._cap.textContent = field.value || 'Ta légende ici'; frame._cap.classList.toggle('empty', !field.value); });
      const send = h('button', { class: 'btn accent block', type: 'submit' }, 'Envoyer ma légende');
      const form = h('form', { class: 'stack', onsubmit: async e => {
        e.preventDefault();
        const text = field.value.trim(); if (!text) return toast('Écris une légende.');
        send.disabled = true;
        try { await api(`/rooms/${ctx.code}/mm-cap`, { token: ctx.token, text }); } catch (x) { toast(x.message); }
        send.disabled = false;
      } }, field, send);
      field.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); } });
      mmEl = h('div', { class: 'stack' }, frame, form);
      mmEl._key = `mmcap:${S.round}`; mmEl._send = send;
    }
    mmEl._send.textContent = me.myCap ? 'Modifier ma légende' : 'Envoyer ma légende';
    return h('div', { class: 'room' },
      h('div', { class: 'card stack' }, mmHead(), mmEl,
        me.myCap ? h('p', { class: 'ok-note' }, '✓ Légende envoyée (anonyme). Tu peux encore la modifier.') : null,
        h('div', { class: 'progress' }, h('div', { style: `width:${online.length ? (done / online.length) * 100 : 0}%` })),
        h('p', { class: 'vote-status' }, `${done}/${online.length} ont écrit leur légende`)),
      playersCard(true),
      isHost && done && done < online.length ? h('div', { class: 'bar-actions' }, h('button', { class: 'btn ghost small', onclick: () => act('close') }, 'Passer au vote sans attendre')) : null);
  }

  let mmPeek = null; // légende affichée sur l'image pendant le vote
  function renderMmVote(isHost) {
    lobbyEl = null;
    const M = S.mm, me = S.mmMe || {};
    const shown = M.list.find(a => a.id === (mmPeek || me.myVote));
    const frame = memeFrame(M.image.src, shown ? shown.text : '', { placeholder: 'Touche une légende pour la voir sur l\'image' });
    return h('div', { class: 'room' },
      h('div', { class: 'card stack' }, mmHead(), frame,
        h('p', { class: 'hint' }, 'Vote pour la légende la plus drôle. Les auteurs restent secrets jusqu\'à la fin du vote.')),
      h('div', { class: 'answers' }, M.list.map((a, i) => {
        const mine = a.id === me.myCapId;
        return h(mine ? 'div' : 'button', {
          class: 'answer' + (mine ? ' mine' : ' pickable') + (me.myVote === a.id ? ' voted' : ''),
          onmouseenter: () => { frame._cap.textContent = a.text; frame._cap.classList.remove('empty'); },
          onclick: mine ? () => { mmPeek = a.id; renderRoom(); } : () => { mmPeek = null; me.myVote = a.id; renderRoom(); act('mm-vote', { id: a.id }); },
        }, h('span', { class: 'ans-n' }, String(i + 1)), h('span', { class: 'ans-t' }, a.text),
          mine ? h('span', { class: 'ans-mine' }, 'ta légende') : h('span', { class: 'ans-cta' }, me.myVote === a.id ? '✓ ton vote' : 'Voter'));
      })),
      h('p', { class: 'vote-status' }, `${M.votedIds.length}/${M.voterCount} ont voté`),
      isHost && M.votedIds.length < M.voterCount ? h('div', { class: 'bar-actions' }, h('button', { class: 'btn ghost small', onclick: () => act('close') }, 'Révéler sans attendre')) : null);
  }

  function renderMmRes(isHost) {
    lobbyEl = null; mmPeek = null;
    const M = S.mm;
    const { counts, places, gains } = M.result;
    const voters = id => Object.entries(M.votes || {}).filter(([, a]) => a === id).map(([v]) => qName(v));
    const sorted = M.list.slice().sort((a, b) => (counts[b.id] || 0) - (counts[a.id] || 0));
    const firsts = M.list.filter(a => places[a.id] === 1);
    const g = Object.entries(gains);
    const medal = { 1: '🥇', 2: '🥈', 3: '🥉' };
    const credit = M.image.by ? `📸 Photo envoyée par ${qName(M.image.by)}` : M.image.name ? `Mème : ${M.image.name}` : null;
    return h('div', { class: 'room' },
      h('div', { class: 'card stack center-text' },
        memeFrame(M.image.src, firsts.length ? firsts[0].text : ''),
        h('div', { class: 'verdict' }, !firsts.length ? 'Aucun vote…' : firsts.length === 1 ? `${qName(firsts[0].pid)} gagne la manche !` : `Égalité : ${firsts.map(a => qName(a.pid)).join(' et ')}`),
        credit ? h('p', { class: 'hint' }, credit) : null),
      h('div', { class: 'card stack' }, h('h3', {}, 'Toutes les légendes… et leurs auteurs'),
        h('ul', { class: 'qbars' }, sorted.map(a => {
          const n = counts[a.id] || 0, p = byId(a.pid) || { id: a.pid, name: '???' }, pl = places[a.id];
          const pts = pl ? (M.points[pl - 1] || 0) : 0;
          return h('li', { class: pl === 1 ? 'win' : '' },
            h('div', { class: 'qbar-top' }, pl && pl <= 3 ? h('span', { class: 'mm-medal' }, medal[pl]) : avatar(p),
              h('span', {}, h('b', {}, p.name), ' : « ', a.text, ' »'),
              h('span', { class: 'n' }, pts ? `+${pts}` : String(n))),
            h('div', { class: 'qbar' }, h('div', { style: `width:${(n / Math.max(1, ...Object.values(counts))) * 100}%` })),
            n ? h('small', {}, `${n} vote${n > 1 ? 's' : ''} : `, voters(a.id).join(', ')) : h('small', {}, 'aucun vote'));
        }))),
      h('div', { class: 'card' }, h('div', { class: 'players-head' }, h('h3', {}, 'Scores'), h('span', {}, '5 · 3 · 1 points')), scoreList(M.scores, g.map(([id]) => id), Object.fromEntries(g))),
      isHost
        ? h('div', { class: 'bar-actions' }, h('button', { class: 'btn accent', style: 'min-width:240px', onclick: () => act('next') },
            M.remaining ? `Mème suivant (${M.remaining} restant${M.remaining > 1 ? 's' : ''})` : 'Voir le classement final 🏆'))
        : h('div', { class: 'waiting' }, h('div', { class: 'spinner' }), h('span', { class: 'dots' }, 'L\'hôte passe à la suite')));
  }

  // ================== RÉPONSES ANONYMES ==================
  let raEl = null;

  function raRules() {
    return h('div', { class: 'card rules' },
      h('h3', {}, 'Comment ça marche'),
      h('ol', {},
        h('li', {}, h('b', {}, 'Questions. '), 'Chacun écrit en secret les questions qu\'il veut poser au groupe, puis se déclare prêt.'),
        h('li', {}, h('b', {}, 'Réponses. '), 'Les questions tombent une par une. Tout le monde répond anonymement.'),
        h('li', {}, h('b', {}, 'Vote. '), 'Les réponses s\'affichent sans nom. Chacun vote pour la meilleure (pas la sienne).'),
        h('li', {}, h('b', {}, 'Révélation. '), 'On découvre qui a écrit quoi, et qui a posé la question. Chaque vote reçu = 1 point.'),
      ),
    );
  }
  function raSettings() {
    return h('div', { class: 'card stack' }, h('h3', {}, 'Réglages'),
      h('label', { class: 'toggle' }, h('input', { type: 'checkbox', checked: !!(S.ra || {}).surprises, onchange: e => act('settings', { raBase: e.target.checked }) }),
        'Ajouter 3 questions surprises (humour noir)'));
  }

  function raForm(key, { placeholder, button, action, multiline, initial, after }) {
    if (raEl && raEl._key === key) return raEl;
    const field = multiline ? h('textarea', { class: 'input', rows: 2, maxlength: 200, placeholder }) : h('input', { class: 'input', maxlength: 160, autocomplete: 'off', placeholder });
    if (initial) field.value = initial;
    const send = h('button', { class: 'btn accent small', type: 'submit' }, button);
    raEl = h('form', { class: multiline ? 'stack' : 'chat-form', onsubmit: async e => {
      e.preventDefault();
      const text = field.value.trim(); if (!text) return;
      send.disabled = true;
      try { await api(`/rooms/${ctx.code}/${action}`, { token: ctx.token, text }); if (after) after(field); }
      catch (x) { toast(x.message); }
      send.disabled = false;
    } }, field, send);
    if (multiline) field.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); raEl.requestSubmit(); } });
    raEl._key = key; raEl._send = send;
    return raEl;
  }

  function renderAWrite(isHost) {
    lobbyEl = null;
    const R = S.ra, me = S.raMe || {};
    const mine = me.myProps || [];
    const amReady = R.readyIds.includes(S.you);
    const online = S.players.filter(p => p.connected);
    const readyCount = online.filter(p => R.readyIds.includes(p.id)).length;
    const form = raForm('aw', { placeholder: 'ex : Quel est ton pire souvenir de soirée ?', button: 'Ajouter', action: 'ra-add', after: f => { f.value = ''; f.focus(); } });
    return h('div', { class: 'room' },
      h('div', { class: 'card stack' },
        h('h2', { class: 'q-title', style: 'font-size:clamp(26px,5vw,42px);text-align:left' }, 'Écris tes questions'),
        h('p', { class: 'hint' }, 'Elles restent secrètes jusqu\'à leur tirage. Tout le monde y répondra anonymement. Ajoutes-en autant que tu veux (10 max).'),
        form,
        mine.length ? h('ul', { class: 'my-props' }, mine.map(x => h('li', {}, h('span', {}, h('b', {}, x.text)),
          h('button', { class: 'del', 'aria-label': 'Supprimer', onclick: () => act('ra-del', { id: x.id }) }, '✕')))) : null,
        h('div', { class: 'prop-count' }, h('b', {}, String(R.propCount)), ` question${R.propCount > 1 ? 's' : ''} au total`, R.surprises ? ' + 3 surprises' : ''),
        h('button', { class: 'btn block ' + (amReady ? 'ghost' : 'accent'), onclick: () => act('ra-ready', { ready: !amReady }) }, amReady ? '✓ Prêt — cliquer pour modifier encore' : 'Je suis prêt'),
        h('p', { class: 'vote-status' }, `${readyCount}/${online.length} prêts`)),
      playersCard(true),
      isHost ? h('div', { class: 'bar-actions' }, h('button', { class: 'btn ghost small', onclick: () => act('close') }, 'Commencer sans attendre')) : null);
  }

  function raQuestionCard(extra) {
    const R = S.ra;
    return h('div', { class: 'card stack ra-question' },
      h('div', { class: 'players-head' }, h('span', { class: 'label' }, `Question ${S.round}/${R.total}`), R.endsAt ? h('span', { class: 'timer', 'data-ends': String(R.endsAt) }, '⏱') : null),
      h('h2', { class: 'q-title ra-q' }, R.question),
      extra || null);
  }

  function renderAAnswer(isHost) {
    lobbyEl = null;
    const R = S.ra, me = S.raMe || {};
    const online = S.players.filter(p => p.connected);
    const done = R.answeredIds.length;
    const form = raForm(`aa:${S.round}`, { placeholder: 'Ta réponse (anonyme)…', button: 'Envoyer', action: 'ra-answer', multiline: true, initial: me.myAnswer || '' });
    form._send.textContent = me.myAnswer ? 'Modifier ma réponse' : 'Envoyer ma réponse';
    return h('div', { class: 'room' },
      raQuestionCard(h('div', { class: 'stack' }, form,
        me.myAnswer ? h('p', { class: 'ok-note' }, '✓ Réponse envoyée (anonyme). Tu peux encore la modifier.') : null,
        h('div', { class: 'progress' }, h('div', { style: `width:${online.length ? (done / online.length) * 100 : 0}%` })),
        h('p', { class: 'vote-status' }, `${done}/${online.length} ont répondu`))),
      playersCard(true),
      isHost && done && done < online.length ? h('div', { class: 'bar-actions' }, h('button', { class: 'btn ghost small', onclick: () => act('close') }, 'Passer au vote sans attendre les retardataires')) : null);
  }

  function renderAVote(isHost) {
    lobbyEl = null;
    const R = S.ra, me = S.raMe || {};
    return h('div', { class: 'room' },
      raQuestionCard(h('p', { class: 'hint' }, 'Vote pour la meilleure réponse. Les auteurs restent secrets jusqu\'à la fin du vote.')),
      h('div', { class: 'answers' }, R.list.map((a, i) => {
        const mine = a.id === me.myAnswerId;
        return h(mine ? 'div' : 'button', {
          class: 'answer' + (mine ? ' mine' : ' pickable') + (me.myVote === a.id ? ' voted' : ''),
          onclick: mine ? null : () => { me.myVote = a.id; renderRoom(); act('ra-vote', { id: a.id }); },
        }, h('span', { class: 'ans-n' }, String(i + 1)), h('span', { class: 'ans-t' }, a.text),
          mine ? h('span', { class: 'ans-mine' }, 'ta réponse') : h('span', { class: 'ans-cta' }, me.myVote === a.id ? '✓ ton vote' : 'Voter'));
      })),
      h('p', { class: 'vote-status' }, `${R.votedIds.length}/${R.voterCount} ont voté`),
      isHost && R.votedIds.length < R.voterCount ? h('div', { class: 'bar-actions' }, h('button', { class: 'btn ghost small', onclick: () => act('close') }, 'Révéler sans attendre')) : null);
  }

  function renderAReveal(isHost) {
    lobbyEl = null;
    const R = S.ra;
    const { counts, gains, bestIds } = R.result;
    const voters = id => Object.entries(R.votes || {}).filter(([, a]) => a === id).map(([v]) => qName(v));
    const sorted = R.list.slice().sort((a, b) => (counts[b.id] || 0) - (counts[a.id] || 0));
    const best = R.list.filter(a => bestIds.includes(a.id));
    const g = Object.entries(gains);
    return h('div', { class: 'room' },
      h('div', { class: 'card stack center-text qdn-result' },
        h('p', { class: 'hint' }, R.question),
        best.length ? h('blockquote', { class: 'charge win-answer' }, '« ', best[0].text, ' »') : h('div', { class: 'verdict' }, 'Aucun vote…'),
        best.length ? h('div', { class: 'verdict' }, best.length === 1 ? `Écrit par ${qName(best[0].pid)} !` : `Égalité : ${best.map(a => qName(a.pid)).join(' et ')}`) : null,
        h('p', { class: 'hint' }, R.surpriseQ ? 'Question surprise' : `Question posée par ${qName(R.askerId)}`)),
      h('div', { class: 'card stack' }, h('h3', {}, 'Toutes les réponses… et leurs auteurs'),
        h('ul', { class: 'qbars' }, sorted.map(a => {
          const n = counts[a.id] || 0, p = byId(a.pid) || { id: a.pid, name: '???' };
          return h('li', { class: bestIds.includes(a.id) ? 'win' : '' },
            h('div', { class: 'qbar-top' }, avatar(p), h('span', {}, h('b', {}, p.name), ' : « ', a.text, ' »'), h('span', { class: 'n' }, String(n))),
            h('div', { class: 'qbar' }, h('div', { style: `width:${R.list.length ? (n / Math.max(1, ...Object.values(counts))) * 100 : 0}%` })),
            n ? h('small', {}, 'votes de ', voters(a.id).join(', ')) : h('small', {}, 'aucun vote'));
        }))),
      h('div', { class: 'card' }, h('div', { class: 'players-head' }, h('h3', {}, 'Scores'), h('span', {}, '1 vote reçu = 1 point')), scoreList(R.scores, g.map(([id]) => id), Object.fromEntries(g))),
      isHost
        ? h('div', { class: 'bar-actions' }, h('button', { class: 'btn accent', style: 'min-width:240px', onclick: () => act('next') },
            R.remaining ? `Question suivante (${R.remaining} restante${R.remaining > 1 ? 's' : ''})` : 'Voir le classement final 🏆'))
        : h('div', { class: 'waiting' }, h('div', { class: 'spinner' }), h('span', { class: 'dots' }, 'L\'hôte passe à la suite')));
  }

  // ================== L'IMPOSTEUR ==================
  let imEl = null;       // champ de saisie conservé (indice / devinette)
  let imSetEl = null;    // réglages de l'hôte conservés
  let imShowWord = false;
  let imWordRound = null;

  function imRules() {
    return h('div', { class: 'card rules' },
      h('h3', {}, 'Comment ça marche'),
      h('ol', {},
        h('li', {}, h('b', {}, 'Mot secret. '), 'Tout le monde reçoit le même mot… sauf l\'imposteur, qui reçoit un mot proche. Il ne sait pas qu\'il est l\'imposteur !'),
        h('li', {}, h('b', {}, 'Indices. '), 'Chacun à son tour donne un seul mot en lien avec son mot. Deux tours.'),
        h('li', {}, h('b', {}, 'Vote. '), 'Tout le monde vote pour démasquer l\'imposteur.'),
        h('li', {}, h('b', {}, 'Dernière chance. '), 'Démasqué, l\'imposteur peut encore deviner votre mot pour sauver la face.'),
        h('li', {}, h('b', {}, 'Points. '), '+1 pour chaque joueur qui a démasqué l\'imposteur · +3 pour l\'imposteur qui passe inaperçu · +2 s\'il devine le mot après avoir été démasqué.'),
      ),
    );
  }

  function imSettings() {
    const M = S.im || {};
    if (!imSetEl) {
      const ta = h('textarea', { class: 'input', placeholder: 'Une paire par ligne, séparée par « | »\nEx : Bière | Vin\nMon ex | Ma belle-mère' });
      const save = h('button', { class: 'btn small', type: 'button', onclick: async () => {
        const list = ta.value.split('\n').map(l => l.split('|').map(x => x.trim())).filter(x => x.length === 2 && x[0] && x[1]).map(([a, b]) => ({ a, b }));
        await act('settings', { imCustom: list });
        toast(list.length ? `${list.length} paire(s) perso ajoutée(s)` : 'Paires perso vidées');
      } }, 'Enregistrer mes paires');
      imSetEl = h('div', { class: 'card stack' },
        h('h3', {}, 'Réglages'),
        h('div', { class: 'stack', 'data-cats': true }),
        h('label', { class: 'toggle' }, h('input', { type: 'checkbox', 'data-blind': true, onchange: e => act('settings', { imBlind: e.target.checked }) }),
          '🙈 Mode « imposteur sans mot » : il ne reçoit rien et sait qu\'il doit bluffer'),
        h('details', { class: 'custom' }, h('summary', {}, '+ Ajouter vos propres paires de mots'),
          h('div', { class: 'stack' }, ta, h('div', { class: 'bar-actions', style: 'justify-content:space-between;align-items:center' }, h('p', { class: 'hint', 'data-count': true }), save))));
    }
    const cats = imSetEl.querySelector('[data-cats]');
    cats.replaceChildren(...Object.entries(M.catLabels || {}).map(([k, label]) =>
      h('label', { class: 'toggle' }, h('input', { type: 'checkbox', checked: !!(M.cats || {})[k], onchange: e => act('settings', { imCats: { [k]: e.target.checked } }) }), label)));
    imSetEl.querySelector('[data-blind]').checked = !!M.blindSetting;
    imSetEl.querySelector('[data-count]').textContent = `${M.customCount || 0} paire(s) perso enregistrée(s)`;
    return imSetEl;
  }

  function timerChip(endsAt) {
    return endsAt ? h('span', { class: 'timer', 'data-ends': String(endsAt) }, '⏱') : null;
  }

  function wordCard() {
    const me = S.imMe || {};
    if (imWordRound !== S.round) { imWordRound = S.round; imShowWord = false; }
    if (me.knowsImpostor) {
      return h('div', { class: 'card word-card impostor' },
        h('span', { class: 'label' }, 'Ton rôle'),
        h('div', { class: 'secret-word' }, '🕵️ Tu es l\'imposteur'),
        h('p', { class: 'hint' }, 'Tu n\'as pas de mot. Écoute les indices des autres et bluffe !'));
    }
    return h('div', { class: 'card word-card' },
      h('span', { class: 'label' }, 'Ton mot secret'),
      h('div', { class: 'secret-word' + (imShowWord ? '' : ' hidden-word') }, imShowWord ? me.word : '••••••••'),
      h('button', { class: 'btn ghost small', onclick: () => { imShowWord = !imShowWord; renderRoom(); } }, imShowWord ? '🙈 Cacher' : '👁 Voir mon mot'),
      h('p', { class: 'hint' }, S.im.blind ? 'Si tu as un mot, tu n\'es pas l\'imposteur… mais lui sait qu\'il l\'est.' : 'Attention : tu es peut-être l\'imposteur sans le savoir !'));
  }

  function clueBoard(highlight) {
    const M = S.im;
    const ids = M.order.filter(id => byId(id));
    return h('div', { class: 'card stack' },
      h('div', { class: 'players-head' }, h('h3', {}, '🗒 Les indices'), h('span', {}, `Tour ${Math.min(M.clueRound, M.clueRounds)}/${M.clueRounds}`)),
      h('ul', { class: 'clue-board' }, ids.map(id => {
        const p = byId(id);
        const mine = M.clues.filter(c => c.pid === id);
        return h('li', { class: (M.turnPid === id ? 'turn ' : '') + (highlight && highlight.includes(id) ? 'imp' : '') },
          avatar(p), h('span', { class: 'cb-name' }, p.name + (id === S.you ? ' (toi)' : '')),
          h('span', { class: 'cb-clues' }, mine.map(c => h('span', { class: 'clue' + (c.auto ? ' auto' : '') }, c.text)),
            M.turnPid === id ? h('span', { class: 'clue typing' }, '✍️…') : null));
      })));
  }

  function renderIClue(isHost) {
    lobbyEl = null;
    const M = S.im;
    const myTurn = M.turnPid === S.you;
    let action;
    if (myTurn) {
      if (!imEl || imEl._key !== `clue:${S.round}:${M.clueRound}`) {
        const inp = h('input', { class: 'input', maxlength: 30, autocomplete: 'off', enterkeyhint: 'send', placeholder: 'Un seul mot…' });
        imEl = h('form', { class: 'chat-form', onsubmit: async e => {
          e.preventDefault();
          const text = inp.value.trim(); if (!text) return;
          try { await api(`/rooms/${ctx.code}/iclue`, { token: ctx.token, text }); inp.value = ''; } catch (x) { toast(x.message); }
        } }, inp, h('button', { class: 'btn accent small', type: 'submit' }, 'Valider'));
        imEl._key = `clue:${S.round}:${M.clueRound}`;
        setTimeout(() => inp.focus(), 50);
      }
      action = h('div', { class: 'card stack my-turn' },
        h('div', { class: 'players-head' }, h('h3', {}, '✍️ À toi ! Donne ton indice'), timerChip(M.endsAt)),
        imEl, h('p', { class: 'hint' }, 'Pas trop précis (l\'imposteur va comprendre), pas trop vague (on va te soupçonner).'));
    } else {
      const t = byId(M.turnPid);
      action = h('div', { class: 'card turn-card' }, t ? avatar(t) : null, h('span', { class: 'dots' }, `${t ? t.name : '…'} réfléchit à son indice`), timerChip(M.endsAt));
    }
    return h('div', { class: 'room' }, wordCard(), action, clueBoard(),
      isHost ? h('div', { class: 'bar-actions' }, h('button', { class: 'btn ghost small', onclick: () => act('close') }, 'Passer le tour de ce joueur')) : null);
  }

  function renderIVote(isHost) {
    lobbyEl = null;
    const M = S.im, me = S.imMe || {};
    const online = S.players.filter(p => p.connected);
    const voted = M.votedIds.length;
    return h('div', { class: 'room' },
      h('div', { class: 'card stack' },
        h('div', { class: 'players-head' }, h('h2', { class: 'q-title', style: 'text-align:left;font-size:clamp(26px,5vw,40px)' }, '🕵️ Qui est l\'imposteur ?'), timerChip(M.endsAt)),
        h('div', { class: 'target-grid' + (me.myVote ? ' has-vote' : '') }, S.players.filter(p => p.connected && p.id !== S.you).map(p =>
          h('button', { class: 'target' + (me.myVote === p.id ? ' on' : ''), onclick: () => { if (me.myVote !== p.id) { me.myVote = p.id; renderRoom(); act('ivote', { target: p.id }); } } },
            h('span', { class: 'avatar', style: `background:${colorFor(p.id)}` }, (p.name[0] || '?').toUpperCase()),
            h('span', {}, p.name),
            h('small', { class: 'hint' }, M.clues.filter(c => c.pid === p.id).map(c => c.text).join(' · '))))),
        h('div', { class: 'progress' }, h('div', { style: `width:${online.length ? (voted / online.length) * 100 : 0}%` })),
        h('p', { class: 'vote-status' }, `${voted}/${online.length} ont voté · votes secrets`)),
      wordCard(), clueBoard(),
      isHost && voted < online.length ? h('div', { class: 'bar-actions' }, h('button', { class: 'btn ghost small', onclick: () => act('close') }, 'Clore le vote maintenant')) : null);
  }

  function renderIGuess(isHost) {
    lobbyEl = null;
    const M = S.im;
    const amImp = M.impostorId === S.you;
    const imp = byId(M.impostorId) || { id: M.impostorId, name: '???' };
    let body;
    if (amImp) {
      if (!imEl || imEl._key !== `guess:${S.round}`) {
        const inp = h('input', { class: 'input', maxlength: 60, autocomplete: 'off', placeholder: 'Leur mot était…' });
        imEl = h('form', { class: 'chat-form', onsubmit: async e => {
          e.preventDefault();
          const text = inp.value.trim(); if (!text) return;
          try { await api(`/rooms/${ctx.code}/iguess`, { token: ctx.token, text }); } catch (x) { toast(x.message); }
        } }, inp, h('button', { class: 'btn accent small', type: 'submit' }, 'Deviner'));
        imEl._key = `guess:${S.round}`;
      }
      body = h('div', { class: 'card stack center-text unmask' },
        h('div', { class: 'big-emoji' }, '😱'),
        h('div', { class: 'verdict' }, 'Démasqué·e ! Tu étais l\'imposteur.'),
        h('p', { class: 'hint' }, `Ton mot était « ${(S.imMe || {}).word || 'aucun'} ». Dernière chance : devine le mot des autres pour gagner 2 points !`),
        imEl, timerChip(M.endsAt));
    } else {
      body = h('div', { class: 'card stack center-text unmask' },
        bigAvatarSimple(imp, 84),
        h('div', { class: 'verdict' }, `${imp.name} est démasqué·e !`),
        h('div', { class: 'waiting' }, h('div', { class: 'spinner' }), h('span', { class: 'dots' }, 'Il·elle tente de deviner votre mot')), timerChip(M.endsAt));
    }
    return h('div', { class: 'room' }, body, clueBoard([M.impostorId]));
  }

  function bigAvatarSimple(p, size) {
    return h('span', { class: 'avatar winner-av', style: `background:${colorFor(p.id)};width:${size}px;height:${size}px;font-size:${Math.round(size * 0.45)}px` }, (p.name[0] || '?').toUpperCase());
  }

  function renderIResult(isHost) {
    lobbyEl = null;
    const M = S.im;
    const imp = byId(M.impostorId) || { id: M.impostorId, name: '???' };
    const gains = Object.entries((M.result || {}).gains || {});
    const votesFor = id => Object.entries(M.votes || {}).filter(([, t]) => t === id).map(([v]) => qName(v));
    let sub;
    if (M.caught) sub = M.guessOk ? `Démasqué·e… mais a deviné « ${M.guess} » ! +2 points.` : M.guess ? `Démasqué·e, et a proposé « ${M.guess} »… raté !` : 'Démasqué·e, et n\'a rien trouvé.';
    else sub = M.top && M.top.length > 1 ? 'Égalité au vote : l\'imposteur s\'en sort ! +3 points.' : 'Personne ne l\'a vu venir. +3 points pour l\'imposteur !';
    return h('div', { class: 'room' },
      h('div', { class: 'card stack center-text unmask ' + (M.caught ? 'caught' : 'escaped') },
        h('span', { class: 'label' }, M.caught ? 'Imposteur démasqué' : 'L\'imposteur s\'en sort'),
        bigAvatarSimple(imp, 90),
        h('div', { class: 'verdict' }, `L'imposteur était ${imp.name} !`),
        h('p', { class: 'verdict-sub' }, sub),
        h('div', { class: 'word-reveal' },
          h('div', {}, h('span', { class: 'label' }, 'Votre mot'), h('b', {}, M.civilWord)),
          h('div', { class: 'imp' }, h('span', { class: 'label' }, 'Mot de l\'imposteur'), h('b', {}, M.impWord || 'aucun (mode aveugle)'))),
        gains.length ? h('div', { class: 'chips', style: 'justify-content:center' }, gains.map(([id, n]) => h('span', { class: 'pt-chip up' }, `${qName(id)} +${n}`))) : null),
      h('div', { class: 'card stack' }, h('h3', {}, '🗳 Les votes'),
        h('ul', { class: 'other-charges' }, S.players.filter(p => votesFor(p.id).length).sort((a, b) => votesFor(b.id).length - votesFor(a.id).length).map(p =>
          h('li', { class: p.id === M.impostorId ? 'win' : '' }, h('span', { class: 'txt' }, h('b', {}, `${p.name} — ${votesFor(p.id).length} vote(s)`), p.id === M.impostorId ? ' 🕵️' : ''), h('span', { class: 'by' }, 'par ' + votesFor(p.id).join(', ')))))),
      clueBoard([M.impostorId]),
      h('div', { class: 'card' }, h('div', { class: 'players-head' }, h('h3', {}, 'Scores')), scoreList(M.scores, gains.map(([id]) => id), Object.fromEntries(gains))),
      isHost
        ? h('div', { class: 'bar-actions' }, h('button', { class: 'btn accent', style: 'min-width:240px', onclick: () => act('next') }, 'Manche suivante'))
        : h('div', { class: 'waiting' }, h('div', { class: 'spinner' }), h('span', { class: 'dots' }, 'L\'hôte lance la manche suivante')));
  }

  // compte à rebours générique (éléments data-ends)
  setInterval(() => {
    document.querySelectorAll('[data-ends]').forEach(el => {
      const left = Math.max(0, Math.ceil((Number(el.dataset.ends) - (Date.now() + clockOffset)) / 1000));
      el.textContent = `⏱ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
      el.classList.toggle('urgent', left <= 10);
    });
  }, 300);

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
        ? h('div', { class: 'bar-actions' }, h('button', { class: 'btn accent', style: 'min-width:240px', onclick: () => act('next') }, 'Manche suivante'))
        : h('div', { class: 'waiting' }, h('div', { class: 'spinner' }), h('span', { class: 'dots' }, 'L\'hôte lance la manche suivante')),
    );
  }

  // ================== RÉSULTATS FINAUX (tous les jeux) ==================
  function finalActions(isHost) {
    return isHost
      ? h('div', { class: 'bar-actions' },
          h('button', { class: 'btn accent', onclick: () => act('start') }, 'Rejouer'),
          h('button', { class: 'btn ghost', onclick: () => act('lobby') }, REV ? 'Retour au groupe · changer de chapitres' : 'Retour au groupe · changer de jeu'))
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
    if (S.game === 'tu-preferes') {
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
    } else if (S.game === 'qui-de-nous') {
      parts.push(podium(F.scores || {}));
      parts.push(h('div', { class: 'card' }, h('div', { class: 'players-head' }, h('h3', {}, 'Classement')), scoreList(F.scores || {})));
      if ((F.history || []).length) parts.push(h('div', { class: 'card stack' }, h('h3', {}, 'Le verdict du groupe'),
        h('ul', { class: 'other-charges' }, F.history.map(x => h('li', {},
          h('span', { class: 'txt' }, 'Qui de nous ', h('b', {}, x.text), ' ?'),
          h('span', { class: 'by' }, (x.winners.length ? '→ ' + x.winners.map(qName).join(', ') : '→ personne') + (x.court === 'acquitté' ? ' · ⚖️ contesté et acquitté·e !' : x.court === 'confirmé' ? ' · ⚖️ contesté, condamnation confirmée' : '') + (x.newWinners ? ' → nouveau coupable : ' + (x.newWinners.map(qName).join(', ') || 'personne') : '')))))));
    } else if (S.game === 'purete') {
      parts.push(...puFinal());
    } else if (S.game === 'politique') {
      parts.push(...poFinal());
    } else if (S.game === 'revision') {
      parts.push(...rvFinal());
    } else if (S.game === 'codes') {
      parts.push(...cnFinal());
    } else if (S.game === 'meme') {
      parts.push(podium(F.scores || {}));
      parts.push(h('div', { class: 'card' }, h('div', { class: 'players-head' }, h('h3', {}, 'Classement'), h('span', {}, '5 · 3 · 1 points par manche')), scoreList(F.scores || {})));
      const best = (F.history || []).filter(x => x.best.length);
      if (best.length) parts.push(h('div', { class: 'card stack' }, h('h3', {}, 'Les mèmes gagnants'),
        h('div', { class: 'meme-grid' }, best.map(x => h('figure', {},
          memeFrame(x.image.src, x.best[0].text),
          h('figcaption', {}, x.best.map(b => qName(b.pid)).join(' & '), ` · ${x.best[0].votes} vote${x.best[0].votes > 1 ? 's' : ''}`))))));
    } else if (S.game === 'mission') {
      parts.push(...msFinal());
    } else if (S.game === 'reponses') {
      parts.push(podium(F.scores || {}));
      parts.push(h('div', { class: 'card' }, h('div', { class: 'players-head' }, h('h3', {}, 'Classement'), h('span', {}, 'votes reçus')), scoreList(F.scores || {})));
      if ((F.history || []).length) parts.push(h('div', { class: 'card stack' }, h('h3', {}, 'Les meilleures réponses'),
        h('ul', { class: 'other-charges' }, F.history.map(x => h('li', {},
          h('span', { class: 'by' }, `${x.askerId ? qName(x.askerId) : 'Surprise'} : ${x.question}`),
          h('span', { class: 'txt' }, x.best.length ? x.best.map(b => `« ${b.text} » — ${qName(b.pid)}`).join(' · ') : 'Aucun vote'))))));
    } else if (S.game === 'imposteur') {
      parts.push(podium(F.scores || {}));
      parts.push(h('div', { class: 'card' }, h('div', { class: 'players-head' }, h('h3', {}, 'Classement')), scoreList(F.scores || {})));
      if ((F.history || []).length) parts.push(h('div', { class: 'card stack' }, h('h3', {}, 'Les manches'),
        h('ul', { class: 'other-charges' }, F.history.map(x => h('li', { class: x.caught ? '' : 'win' },
          h('span', { class: 'txt' }, h('b', {}, `🕵️ ${qName(x.impostorId)} ${x.caught ? 'démasqué·e' : 's\'en est sorti·e'}`), x.guessOk ? ' (mais a deviné le mot)' : ''),
          h('span', { class: 'by' }, `« ${x.civilWord} » contre « ${x.impWord || 'aucun mot'} »`))))));
    } else if (S.game === 'meilleure-reponse') {
      parts.push(podium(F.scores || {}));
      parts.push(h('div', { class: 'card' }, h('div', { class: 'players-head' }, h('h3', {}, 'Classement')), scoreList(F.scores || {})));
      if ((F.history || []).length) parts.push(h('div', { class: 'card stack' }, h('h3', {}, 'Les meilleures réponses'),
        h('ul', { class: 'other-charges' }, F.history.map(x => h('li', {},
          h('span', { class: 'by' }, `${qName(x.askerId)} : « ${x.question} »`),
          h('span', { class: 'txt' }, h('b', {}, '« ' + x.answer + ' »'), ' — ' + qName(x.winnerId)))))));
    }
    return h('div', { class: 'room' }, ...parts, boardCard(), finalActions(isHost));
  }

  route();
})();
