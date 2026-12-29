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
    { id: 'conquete', title: 'Conquête Express', art: '🗺️', eyebrow: 'Stratégie',
      desc: 'Une carte avec des îles, des pièces à dépenser, des ordres secrets joués en même temps. Le dernier survivant gagne. De 2 à 6 joueurs.',
      long: 'Chaque manche, tu gagnes des pièces : soldats, forts, remparts, trébuchets, ports et bateaux. Commerce avec les autres ou attaque-les. Tout le monde donne ses ordres en secret et tout se résout d\'un coup, jusqu\'à ce qu\'il ne reste qu\'un joueur.' },
    { id: 'blackjack', title: 'Blackjack', art: '🃏', eyebrow: 'Casino',
      desc: 'Bats la banque sans dépasser 21. Sabot de 6 jeux, blackjack payé 3 pour 2, double, séparation, assurance. 1 000 € chacun.',
      long: 'Les vraies règles du casino : la banque tire jusqu\'à 16 et reste sur 17, le blackjack paie 3 pour 2, tu peux doubler, séparer tes paires ou t\'assurer. Les mains s\'enchaînent sans manches, le plus riche gagne.' },
    { id: 'roulette', title: 'Roulette', art: '🎰', eyebrow: 'Casino',
      desc: 'Une vraie roulette européenne : 1 000 € de jetons chacun, les vraies mises et les vrais gains. Le plus riche gagne.',
      long: 'Pose tes jetons sur le tapis : plein, cheval, carré, douzaine, rouge ou noir… La roue tourne en continu, sans manches, jusqu\'à ce que l\'hôte arrête. Argent fictif, émotions réelles.' },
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

  // ---------- chat du groupe + messages privés (fenêtre flottante, jamais reconstruite par les rendus) ----------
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
    const input = h('input', { class: 'input', maxlength: 300, placeholder: 'Écris au groupe…', autocomplete: 'off', enterkeyhint: 'send', 'aria-label': 'Message' });
    const send = h('button', { class: 'btn', type: 'submit', 'aria-label': 'Envoyer' }, 'Envoyer');
    const form = h('form', { class: 'chat-form', onsubmit: async e => {
      e.preventDefault();
      const text = input.value.trim(); if (!text) return;
      input.value = '';
      const body = { token: ctx.token, text };
      if (chat.conv !== 'all') body.to = chat.conv;
      try { await api(`/rooms/${ctx.code}/chat`, body); }
      catch (err) { input.value = input.value || text; toast(err.message); }
    } }, input, send);
    const badge = h('span', { class: 'chat-badge', hidden: true });
    const peek = h('button', { class: 'chat-peek', type: 'button', hidden: true, onclick: () => chatOpen(true, peek.dataset.conv || 'all') });
    const btn = h('button', { class: 'chat-btn', type: 'button', 'aria-label': 'Ouvrir le chat', onclick: () => chatOpen(!chat.open) }, '💬', badge);
    const title = h('b', {}, 'Chat du groupe');
    const tabs = h('div', { class: 'chat-tabs', role: 'tablist', 'aria-label': 'Conversations' });
    const panel = h('section', { class: 'chat-panel', hidden: true, 'aria-label': 'Chat' },
      h('header', {}, title, h('button', { class: 'chat-close', type: 'button', 'aria-label': 'Fermer le chat', onclick: () => chatOpen(false) }, '✕')),
      tabs, list, form);
    const root = h('div', { class: 'chat-root' }, peek, panel);
    document.body.append(root);
    document.body.classList.add('has-chat');
    let seen = store.get('chat:seen:' + ctx.code) || {};
    if (typeof seen === 'number') seen = { all: seen };
    chat = { code: ctx.code, root, list, input, badge, peek, panel, btn, title, tabs, open: false, conv: 'all', msgs: { all: [] }, lastPub: 0, lastDm: 0, seen, peekT: null };
    // clavier du téléphone : garder la fenêtre au-dessus
    if (window.visualViewport) {
      chat.onVV = () => { const vv = visualViewport; const off = Math.max(0, window.innerHeight - vv.height - vv.offsetTop); root.style.setProperty('--kb', off + 'px'); };
      visualViewport.addEventListener('resize', chat.onVV); visualViewport.addEventListener('scroll', chat.onVV);
    }
  }
  const chatPName = id => { const p = S && S.players.find(x => x.id === id); return p ? p.name : '?'; };
  function chatOpen(open, conv) {
    if (!chat) return;
    if (open && conv && conv !== chat.conv) chatSetConv(conv, true);
    chat.open = open;
    chat.panel.hidden = !open;
    chat.btn.classList.toggle('on', open);
    chat.btn.setAttribute('aria-label', open ? 'Fermer le chat' : 'Ouvrir le chat');
    if (open) {
      chat.peek.hidden = true;
      chatRenderTabs();
      chat.list.scrollTop = chat.list.scrollHeight;
      chatMarkSeen();
      chat.input.focus({ preventScroll: true });
    }
  }
  // ouvrir directement une conversation privée (utilisé aussi par les jeux)
  function chatOpenWith(pid) { chatSync(); chatOpen(true, pid); }
  function chatMsgEl(m) {
    const mine = m.pid === S.you;
    const t = new Date(m.at);
    return h('li', { class: mine ? 'me' : '' },
      mine ? null : avatar({ id: m.pid, name: m.name }),
      h('div', { class: 'chat-bubble' + (m.to ? ' dm' : '') },
        mine || m.to ? null : h('b', {}, m.name),
        h('p', {}, m.text),
        h('time', {}, `${String(t.getHours()).padStart(2, '0')}:${String(t.getMinutes()).padStart(2, '0')}`)));
  }
  function chatSetConv(conv, silent) {
    chat.conv = conv;
    chat.title.textContent = conv === 'all' ? 'Chat du groupe' : `🔒 Privé avec ${chatPName(conv)}`;
    chat.input.placeholder = conv === 'all' ? 'Écris au groupe…' : `Message privé à ${chatPName(conv)}…`;
    chat.list.replaceChildren(...(chat.msgs[conv] || []).map(chatMsgEl));
    if (!(chat.msgs[conv] || []).length) chat.list.dataset.empty = conv === 'all' ? '' : 'Seul·e ' + chatPName(conv) + ' verra tes messages.';
    chat.list.scrollTop = chat.list.scrollHeight;
    if (!silent) { chatMarkSeen(); chatRenderTabs(); chat.input.focus({ preventScroll: true }); }
  }
  const chatUnread = conv => (chat.msgs[conv] || []).filter(m => m.id > (chat.seen[conv] || 0) && m.pid !== S.you).length;
  function chatRenderTabs() {
    const others = S.players.filter(p => p.id !== S.you);
    const ids = ['all', ...others.map(p => p.id)];
    for (const k of Object.keys(chat.msgs)) if (!ids.includes(k)) ids.push(k);
    chat.tabs.replaceChildren(...ids.map(id => {
      const n = chat.conv === id && chat.open ? 0 : chatUnread(id);
      return h('button', { type: 'button', role: 'tab', class: 'chat-tab' + (chat.conv === id ? ' on' : ''), 'aria-selected': chat.conv === id ? 'true' : 'false', onclick: () => chatSetConv(id) },
        id === 'all' ? '👥 Groupe' : `🔒 ${chatPName(id)}`, n ? h('span', { class: 'chat-tdot' }, n > 9 ? '9+' : String(n)) : null);
    }));
  }
  function chatMarkSeen() {
    const arr = chat.msgs[chat.conv] || [];
    if (arr.length) chat.seen[chat.conv] = arr[arr.length - 1].id;
    store.set('chat:seen:' + chat.code, chat.seen);
    chatBadge();
  }
  function chatBadge() {
    const total = Object.keys(chat.msgs).reduce((a, c) => a + (chat.open && c === chat.conv ? 0 : chatUnread(c)), 0);
    chat.badge.hidden = !total; chat.badge.textContent = total > 9 ? '9+' : String(total);
    chat.btn.classList.toggle('dm-new', Object.keys(chat.msgs).some(c => c !== 'all' && chatUnread(c) && !(chat.open && c === chat.conv)));
  }
  function chatSync() {
    if (REV || !S) return;
    if (chat && chat.code !== S.code) chatDestroy();
    if (!chat) chatBuild();
    const pub = (S.chat || []).filter(m => m.id > chat.lastPub);
    const dm = (S.dm || []).filter(m => m.id > chat.lastDm);
    if (!pub.length && !dm.length) return;
    const first = chat.lastPub === 0 && chat.lastDm === 0;
    if (pub.length) chat.lastPub = pub[pub.length - 1].id;
    if (dm.length) chat.lastDm = dm[dm.length - 1].id;
    const fresh = [...pub, ...dm].sort((a, b) => a.id - b.id);
    const nearBottom = chat.list.scrollHeight - chat.list.scrollTop - chat.list.clientHeight < 60;
    for (const m of fresh) {
      const conv = m.to ? (m.pid === S.you ? m.to : m.pid) : 'all';
      (chat.msgs[conv] = chat.msgs[conv] || []).push(m);
      if (chat.msgs[conv].length > 150) chat.msgs[conv].shift();
      if (conv === chat.conv) chat.list.append(chatMsgEl(m));
    }
    while (chat.list.children.length > 150) chat.list.firstChild.remove();
    if (chat.open) {
      if (nearBottom || first) chat.list.scrollTop = chat.list.scrollHeight;
      chatMarkSeen(); chatRenderTabs();
    }
    chatBadge();
    if (first) return;
    const last = fresh.filter(m => m.pid !== S.you).pop();
    if (!last) return;
    const conv = last.to ? last.pid : 'all';
    if (chat.open && conv === chat.conv) return;
    chat.peek.replaceChildren(last.to ? h('b', {}, `✉️ ${last.name} (privé)`) : h('b', {}, last.name), ` ${last.text}`);
    chat.peek.dataset.conv = conv;
    chat.peek.classList.toggle('dm', !!last.to);
    chat.peek.hidden = false;
    if (last.to && navigator.vibrate) try { navigator.vibrate(60); } catch {}
    clearTimeout(chat.peekT); chat.peekT = setTimeout(() => { if (chat) chat.peek.hidden = true; }, last.to ? 5000 : 3500);
  }

  function route() {
    const hash = location.hash.replace(/^#/, '') || '/';
    const parts = hash.split('/').filter(Boolean);
    if (parts[0] !== 'salon') stopLive();
    $topRight.replaceChildren();
    window.scrollTo(0, 0);
    if (parts[0] === 'salon' && parts[1]) return viewRoom(normCode(parts[1]));
    if (REV && parts[0] === 'matiere' && parts[1]) {
      const subj = revCatalog().find(x => x.key === parts[1]);
      if (subj) store.set('rev:set', { ...revLoad(), subject: subj.key, parts: subj.parts.map(p => p.key) });
      history.replaceState(null, '', '#/');
      return viewRevHome();
    }
    if (REV) return parts[0] === 'solo' ? viewSolo() : parts[0] === 'artistes' ? viewArtists(parts[1] ? decodeURIComponent(parts[1]) : null) : parts[0] === 'notions' ? viewNotions(parts[1]) : viewRevHome();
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
    const DOODLE = { 'tu-preferes': '⚖️', 'qui-de-nous': '👉', 'meilleure-reponse': '🎤', imposteur: '🕵️', reponses: '🎭', mission: '🤫', meme: '🖼️', codes: '🕶️', conquete: '🗺️', roulette: '🎰', blackjack: '🃏', purete: '😇', politique: '🧭' };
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
  let cqView = null;
  let ruView = null;
  let bjView = null;      // table de blackjack (mise à jour sur place)      // table de roulette (mise à jour sur place)      // carte de Conquête Express (mise à jour sur place)
  let lastPhase = null;   // pour déclencher l'animation d'entrée au tribunal

  function phaseTitle() {
    if (S.phase === 'lobby') return 'Ton groupe';
    if (S.phase === 'final') return 'Résultats finaux';
    if (S.game === 'meilleure-reponse') return `Manche ${S.round}`;
    if (S.game === 'purete') return 'Test de pureté';
    if (S.game === 'politique') return 'Orientation politique';
    if (S.game === 'codes') return 'Agents Secrets';
    if (S.game === 'conquete') return S.cq && S.cq.round ? `Manche ${S.cq.round}` : 'Conquête Express';
    if (S.game === 'blackjack') return S.bj && S.bj.round ? `Blackjack · main ${S.bj.round}` : 'Blackjack';
    if (S.game === 'roulette') return S.ru && S.ru.spins ? `Roulette · tour ${S.ru.spins + (S.ru.stage === 'bet' ? 1 : 0)}` : 'Roulette';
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

    // Conquête Express : la carte reste en place (zoom, sélection) et se met à jour
    const inCq = S.game === 'conquete' && S.phase === 'cqplay' && S.cq && S.cq.zones;
    if (inCq) {
      const key = `${S.code}:${S.cq.players.join(',')}:${S.cq.size}`;
      if (cqView && cqView.key === key && shell && document.contains(cqView.el)) {
        shell.head.replaceWith(head); shell.banner.replaceWith(banner);
        shell = { head, banner };
        cqView.update();
        return;
      }
      cqView = buildCq(key);
    } else if (cqView) { cqView.destroy(); cqView = null; }
    // Roulette : la roue et le tapis restent en place (animation, jetons)
    const inRu = S.game === 'roulette' && S.phase === 'ruplay' && S.ru && S.ru.bank;
    if (inRu) {
      const key = `${S.code}:ru`;
      if (ruView && ruView.key === key && shell && document.contains(ruView.el)) {
        shell.head.replaceWith(head); shell.banner.replaceWith(banner);
        shell = { head, banner };
        ruView.update();
        return;
      }
      ruView = buildRu(key);
    } else if (ruView) { ruView.destroy(); ruView = null; }
    // Blackjack : la table reste en place (animations des cartes, mise en cours)
    const inBj = S.game === 'blackjack' && S.phase === 'bjplay' && S.bj && S.bj.bank;
    if (inBj) {
      const key = `${S.code}:bj`;
      if (bjView && bjView.key === key && shell && document.contains(bjView.el)) {
        shell.head.replaceWith(head); shell.banner.replaceWith(banner);
        shell = { head, banner };
        bjView.update();
        return;
      }
      bjView = buildBj(key);
    } else if (bjView) { bjView.destroy(); bjView = null; }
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
    else if (S.game === 'blackjack') body = bjView ? bjView.el : h('div', { class: 'waiting' }, h('div', { class: 'spinner' }), 'Ouverture de la table…');
    else if (S.game === 'roulette') body = ruView ? ruView.el : h('div', { class: 'waiting' }, h('div', { class: 'spinner' }), 'Ouverture de la table…');
    else if (S.game === 'conquete') body = cqView ? cqView.el : h('div', { class: 'waiting' }, h('div', { class: 'spinner' }), 'Préparation de la carte…');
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
    if (cqView) cqView.update(true);
    if (ruView) ruView.update();
    if (bjView) bjView.update();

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
    const w = { cqplay: 'sont prêts', cnplay: 'ont voté', rvq: 'ont répondu', polq: 'ont fini', pq: 'ont fini', mmup: 'prêts', mmcap: 'ont écrit', aw: 'prêts', aa: 'ont répondu', prompts: 'prêts', mwrite: 'ont écrit', janswer: 'ont répondu' }[S.phase];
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
    const cq = S.game === 'conquete';
    const ru = S.game === 'roulette';
    const bjk = S.game === 'blackjack';
    const canStart = ru || bjk ? online >= 1 : cq ? online >= 2 && online <= 6 : cn ? online >= 2 : rv ? online >= 1 && S.rv && S.rv.set.parts.length > 0 : pu || po ? online >= 1 : im || ra || ms || mm ? online >= 3 : qdn || jg ? online >= 2 : (Object.values(S.tpPacks || {}).some(p => p.on) || S.customCount);
    let label;
    if (bjk) label = `🃏 Ouvrir la table · ${online} joueur${online > 1 ? 's' : ''}`;
    else if (ru) label = `🎰 Ouvrir la table · ${online} joueur${online > 1 ? 's' : ''}`;
    else if (cq) label = online < 2 ? 'Il faut au moins 2 joueurs' : online > 6 ? '6 joueurs maximum' : `🗺️ Lancer la conquête · ${online} joueurs`;
    else if (cn) label = online < 2 ? 'Il faut au moins 2 joueurs' : `🕶️ Lancer la mission · ${online} joueurs`;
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
    if (qdn || jg || im || ra || ms || mm || pu || po || rv || cn || cq || ru || bjk) lobbyEl = null;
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
      cq ? cqLobby(isHost) : null,
      ru ? ruLobby(isHost) : null,
      bjk ? bjLobby(isHost) : null,
      isHost && !ms && !mm && !pu && !po && !rv && !cn && !cq && !ru && !bjk ? (ra ? raSettings() : im ? imSettings() : qdn ? qdnSettings() : jg ? null : hostSettings()) : null,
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
    }, h('span', { class: 'letter' }, key === 'a' ? 'Option A' : 'Option B'), ...tpArtBits(q, key), h('span', {}, q.kind === 'oeuvre' ? q[key].replace(/ — .*$/, '') : label), tpArtSub(q, key));

    return h('div', { class: 'room' },
      h('div', { class: 'card stack' },
        h('h2', { class: 'q-title' }, q.kind ? tpArtTitle(q) : 'Tu préfères…'),
        byLine(q),
        h('div', { class: `choices${S.myVote ? ' has-vote' : ''}${q.ia ? ' with-img' : ''}` }, choice('a', q.a), h('span', { class: 'or' }, 'OU'), choice('b', q.b)),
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
        ...tpArtBits(q, key),
        h('div', { class: 'opt' }, q.kind === 'oeuvre' ? label.replace(/ — .*$/, '') : label),
        tpArtSub(q, key),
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
      h('h2', { class: 'q-title', style: 'font-size:clamp(22px,4vw,34px)' }, q.kind ? tpArtTitle(q) : `Tu préfères ${lc(q.a)} ou ${lc(q.b)} ?`),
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

  // --- Tu préfères × histoire de l'art : photo des œuvres, sous-titre (artiste, mouvement, définition) ---
  function tpArtTitle(q) {
    return { oeuvre: 'Tu préfères quelle œuvre ?', artiste: 'Tu préfères quel artiste ?', mouvement: 'Tu préfères quel mouvement ?' }[q.kind] || 'Tu préfères…';
  }
  function tpArtBits(q, key) {
    const src = q['i' + key];
    if (!src) return [];
    const img = h('img', { class: 'tp-art-img', src, alt: q[key], loading: 'eager' });
    img.addEventListener('error', () => img.remove());
    return [img];
  }
  function tpArtSub(q, key) {
    const t = q['s' + key];
    return t ? h('small', { class: 'tp-art-sub' }, t) : null;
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

  // ================== CONQUÊTE EXPRESS ==================
  const CQ_COLORS = ['#d7301f', '#2340c9', '#138a4a', '#e08a00', '#7b3fbf', '#0e8c9c'];
  const CQ_CNAMES = ['rouge', 'bleu', 'vert', 'orange', 'violet', 'turquoise'];
  const SVGNS = 'http://www.w3.org/2000/svg';
  function sv(tag, attrs = {}, ...kids) {
    const el = document.createElementNS(SVGNS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (k === 'text') el.textContent = v;
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat()) if (c) el.append(c);
    return el;
  }
  // cartes : la classique + celles avec lacs et montagnes (conquete-cartes.js)
  const CQ_ALL = () => (window.CQ_ALLMAPS = window.CQ_ALLMAPS || { classique: { ...window.CQ_MAP, key: 'classique', title: 'Le Continent' }, ...(window.CQ_MAPS_EXTRA || {}) });
  const cqMapKey = () => {
    const c = S.cq || {}, F = S.final || {};
    const k = S.phase === 'final' && F.map ? F.map : c.map || (c.set && c.set.map) || F.map || 'classique';
    return CQ_ALL()[k] ? k : 'classique';
  };
  const cqMap = (k = cqMapKey()) => CQ_ALL()[k];
  function mixHex(a, b, t) {
    const pa = [1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map(i => parseInt(b.slice(i, i + 2), 16));
    return '#' + pa.map((x, i) => Math.round(x * t + pb[i] * (1 - t)).toString(16).padStart(2, '0')).join('');
  }
  const cqBoundsCache = {};
  function cqBounds(zoneIds) {
    const key = cqMapKey() + ':' + zoneIds.join(',');
    if (cqBoundsCache[key]) return cqBoundsCache[key];
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const id of zoneIds) for (const m of cqMap().zones[id].d.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)) {
      const x = +m[1], y = +m[2]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
    }
    return (cqBoundsCache[key] = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 });
  }
  const cqColor = (Q, pid) => pid == null || Q.colors[pid] === undefined ? null : CQ_COLORS[Q.colors[pid] % CQ_COLORS.length];
  const cqName = pid => pid == null ? 'Neutre' : ((byId(pid) || {}).name || '?');
  const cqZName = z => cqMap().zones[z].name;

  // frontières partagées (pour dessiner les remparts)
  const cqBorderD = {};
  const cqBorder = (a, b) => {
    const mk = cqMapKey();
    if (!cqBorderD[mk]) { const o = cqBorderD[mk] = {}; for (const [x, y, d] of cqMap().borders || []) o[`${Math.min(x, y)}-${Math.max(x, y)}`] = d; }
    return cqBorderD[mk][`${Math.min(a, b)}-${Math.max(a, b)}`];
  };
  // alliés (mode équipes)
  const cqAllyOf = (Q, a, b) => a != null && b != null && (a === b || (!!Q.team && Q.team[a] !== undefined && Q.team[a] === Q.team[b]));
  const CQ_TEAMS = ['A', 'B', 'C'];

  // --- petits dessins posés sur les cases (fort, port, champ, village), en coordonnées écran
  function cqStructSvg(kind, col, pending) {
    const g = sv('g', { class: 'cq-st cq-st-' + kind + (pending ? ' pending' : '') });
    const ink = '#3b2f22';
    if (kind === 'fort') {
      g.append(
        sv('path', { d: 'M-9,6 L-9,-7 L-10.5,-7 L-10.5,-10 L-8.5,-10 L-8.5,-8.5 L-7,-8.5 L-7,-10 L-5,-10 L-5,-8.5 L-3.5,-8.5 L-3.5,-10 L-1.5,-10 L-1.5,-7 L-3,-7 L-3,-3 L3,-3 L3,-7 L1.5,-7 L1.5,-10 L3.5,-10 L3.5,-8.5 L5,-8.5 L5,-10 L7,-10 L7,-8.5 L8.5,-8.5 L8.5,-10 L10.5,-10 L10.5,-7 L9,-7 L9,6 Z', fill: '#cdbb98', stroke: ink, 'stroke-width': 1.3, 'stroke-linejoin': 'round' }),
        sv('path', { d: 'M-3,6 L-3,1.5 A3,3 0 0 1 3,1.5 L3,6 Z', fill: ink }),
        sv('rect', { x: -7, y: -5.5, width: 1.6, height: 3, fill: ink }), sv('rect', { x: 5.4, y: -5.5, width: 1.6, height: 3, fill: ink }),
        sv('line', { x1: 0, y1: -3, x2: 0, y2: -14, stroke: ink, 'stroke-width': 1.2 }),
        sv('path', { d: 'M0,-14 L7,-12 L0,-10 Z', fill: col || '#8a8a8a', stroke: ink, 'stroke-width': .8 }));
    } else if (kind === 'port') {
      g.append(
        sv('path', { d: 'M-11,4 q2.75,-2 5.5,0 t5.5,0 t5.5,0 t5.5,0', fill: 'none', stroke: '#2f7fc0', 'stroke-width': 1.4, 'stroke-linecap': 'round' }),
        sv('rect', { x: -10, y: -1, width: 11, height: 3, rx: .6, fill: '#a5713f', stroke: ink, 'stroke-width': 1 }),
        sv('line', { x1: -8, y1: 2, x2: -8, y2: 6, stroke: ink, 'stroke-width': 1.2 }), sv('line', { x1: -1.5, y1: 2, x2: -1.5, y2: 6, stroke: ink, 'stroke-width': 1.2 }),
        sv('path', { d: 'M2,1 L11,1 L9,4 L4,4 Z', fill: '#7a4f2a', stroke: ink, 'stroke-width': 1 }),
        sv('line', { x1: 6.5, y1: 1, x2: 6.5, y2: -11, stroke: ink, 'stroke-width': 1.1 }),
        sv('path', { d: 'M6.5,-10 L6.5,-1 L1.5,-1 Z', fill: '#ffffff', stroke: ink, 'stroke-width': .9 }),
        sv('path', { d: 'M6.5,-11 L10.5,-9.8 L6.5,-8.6 Z', fill: col || '#8a8a8a' }));
    } else if (kind === 'champ') {
      g.append(
        sv('path', { d: 'M-10,5 L-6,-6 L10,-6 L6,5 Z', fill: '#e8c75a', stroke: ink, 'stroke-width': 1.2, 'stroke-linejoin': 'round' }),
        ...[-5, -1, 3, 7].map(x => sv('line', { x1: x - 1, y1: -5, x2: x - 5, y2: 4, stroke: '#b38a24', 'stroke-width': 1.2 })),
        sv('path', { d: 'M-1,-6 q0,-5 -3,-7 M-1,-6 q0,-5 3,-7 M-1,-6 L-1,-13', fill: 'none', stroke: '#4f8a2b', 'stroke-width': 1.3, 'stroke-linecap': 'round' }));
    } else if (kind === 'village') {
      const roof = col || '#c0533a';
      g.append(
        sv('rect', { x: -10, y: -3, width: 9, height: 8, fill: '#f3e7cf', stroke: ink, 'stroke-width': 1.1 }),
        sv('path', { d: 'M-11.5,-2.5 L-5.5,-9 L0.5,-2.5 Z', fill: roof, stroke: ink, 'stroke-width': 1.1, 'stroke-linejoin': 'round' }),
        sv('rect', { x: -6.8, y: 1, width: 2.6, height: 4, fill: ink }),
        sv('rect', { x: 1, y: -6, width: 9, height: 11, fill: '#efe0c2', stroke: ink, 'stroke-width': 1.1 }),
        sv('path', { d: 'M-0.5,-5.5 L5.5,-12.5 L11.5,-5.5 Z', fill: roof, stroke: ink, 'stroke-width': 1.1, 'stroke-linejoin': 'round' }),
        sv('rect', { x: 3, y: -3, width: 2.4, height: 2.4, fill: '#8fc0e0', stroke: ink, 'stroke-width': .7 }),
        sv('rect', { x: 6.4, y: 1, width: 2.4, height: 4, fill: ink }));
    }
    return g;
  }

  // dessin de la carte (utilisé en jeu, dans la salle d'attente et à la fin)
  function cqMapSvg({ active, interactive }) {
    const M = cqMap();
    const act = new Set(active);
    const defs = sv('defs', {},
      sv('pattern', { id: 'cq-hatch', width: 10, height: 10, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, sv('line', { x1: 0, y1: 0, x2: 0, y2: 10, stroke: '#a9a39a', 'stroke-width': 3 })),
      sv('pattern', { id: 'cq-fog', width: 18, height: 18, patternUnits: 'userSpaceOnUse' }, sv('rect', { width: 18, height: 18, fill: 'rgba(248,249,252,.5)' }), sv('circle', { cx: 9, cy: 9, r: 1.6, fill: 'rgba(120,130,160,.35)' })),
      sv('pattern', { id: 'cq-sea', width: 60, height: 30, patternUnits: 'userSpaceOnUse' }, sv('rect', { width: 60, height: 30, fill: '#cfe3f1' }), sv('path', { d: 'M0 18 q7.5 -6 15 0 t15 0', fill: 'none', stroke: '#b4d0e6', 'stroke-width': 1.5 })),
      sv('pattern', { id: 'cq-lake', width: 34, height: 18, patternUnits: 'userSpaceOnUse' }, sv('rect', { width: 34, height: 18, fill: '#a9d0ec' }), sv('path', { d: 'M3 10 q4 -4 8 0 t8 0', fill: 'none', stroke: '#e3f1fb', 'stroke-width': 1.4, 'stroke-linecap': 'round' })),
      sv('pattern', { id: 'cq-rock', width: 26, height: 26, patternUnits: 'userSpaceOnUse' }, sv('rect', { width: 26, height: 26, fill: '#b9aa92' }), sv('circle', { cx: 6, cy: 7, r: 1.6, fill: '#a49379' }), sv('circle', { cx: 18, cy: 16, r: 2, fill: '#a49379' }), sv('circle', { cx: 12, cy: 23, r: 1.2, fill: '#c9bca7' })),
      CQ_COLORS.map((c, i) => sv('marker', { id: `cq-ah${i}`, viewBox: '0 0 10 10', refX: 7, refY: 5, markerWidth: 4.5, markerHeight: 4.5, orient: 'auto-start-reverse' }, sv('path', { d: 'M1 1L9 5L1 9z', fill: c }))));
    const sea = sv('rect', { x: -1500, y: -1500, width: M.W + 3000, height: M.H + 3000, fill: 'url(#cq-sea)' });
    const zoneEls = {}, fogEls = {}, labelEls = {};
    const gz = sv('g', { class: 'cq-zones' });
    const gwild = sv('g', {});
    const gfog = sv('g', { class: 'cq-fogs' });
    for (const z of M.zones) {
      const on = act.has(z.id);
      const path = sv('path', { d: z.d, class: 'cq-zone' + (on ? '' : ' wild'), 'data-z': on ? z.id : null, fill: on ? M.regions[z.region].ground : '#d6d1c8' });
      zoneEls[z.id] = path; gz.append(path);
      if (!on) gwild.append(sv('path', { d: z.d, fill: 'url(#cq-hatch)', opacity: .5, 'pointer-events': 'none' }));
      else { const f = sv('path', { d: z.d, fill: 'url(#cq-fog)', 'pointer-events': 'none', class: 'cq-fog', style: 'display:none' }); fogEls[z.id] = f; gfog.append(f); }
    }
    // lacs et montagnes : infranchissables
    const gobs = sv('g', { class: 'cq-obstacles', 'pointer-events': 'none' });
    for (const o of M.obstacles || []) {
      if (o.k === 'lac') gobs.append(sv('path', { d: o.d, fill: 'url(#cq-lake)', stroke: '#5f97c2', 'stroke-width': 2.2, 'vector-effect': 'non-scaling-stroke', 'stroke-linejoin': 'round' }));
      else gobs.append(sv('path', { d: o.d, fill: 'url(#cq-rock)', stroke: '#6f604c', 'stroke-width': 2, 'vector-effect': 'non-scaling-stroke', 'stroke-linejoin': 'round' }));
    }
    for (const [x, y, sz] of M.peaks || []) {
      const w = sz, hh = sz * 1.25, sx = x + sz * 0.12;
      gobs.append(sv('g', {},
        sv('path', { d: `M${x - w},${y} L${sx},${y - hh} L${x + w},${y} Z`, fill: '#8c7b64' }),
        sv('path', { d: `M${sx},${y - hh} L${x + w},${y} L${x + w * 0.2},${y} Z`, fill: '#6b5c48' }),
        sv('path', { d: `M${sx},${y - hh} L${sx - w * 0.36},${y - hh * 0.64} L${sx - w * 0.12},${y - hh * 0.7} L${sx + w * 0.05},${y - hh * 0.6} L${sx + w * 0.3},${y - hh * 0.68} Z`, fill: '#f6f3ee' }),
        sv('path', { d: `M${x - w},${y} L${sx},${y - hh} L${x + w},${y}`, fill: 'none', stroke: '#4d4133', 'stroke-width': 1.2, 'vector-effect': 'non-scaling-stroke', 'stroke-linejoin': 'round' })));
    }
    for (const o of M.obstacles || []) {
      if (!o.name) continue;
      const pts = [...o.d.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)].map(m => [+m[1], +m[2]]);
      const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
      if (o.k === 'lac') gobs.append(sv('text', { x: cx, y: cy, 'text-anchor': 'middle', class: 'cq-oname lac', text: o.name }));
    }
    const gwalls = sv('g', { class: 'cq-walls', 'pointer-events': 'none' });
    const glanes = sv('g', { class: 'cq-lanes', 'pointer-events': 'none' });
    const gr = sv('g', { class: 'cq-rnames', 'pointer-events': 'none' });
    for (const r of M.regions) {
      if (r.nolabel) continue;
      const zs = r.zones.map(i => M.zones[i]);
      const x = zs.reduce((a, z) => a + z.x, 0) / zs.length, y = zs.reduce((a, z) => a + z.y, 0) / zs.length;
      const on = r.zones.every(i => act.has(i));
      gr.append(sv('text', { x, y: y - 4, 'text-anchor': 'middle', class: 'cq-rname' + (on ? '' : ' wild'), text: on ? r.name : 'Terres sauvages' }));
    }
    const garrows = sv('g', { class: 'cq-arrows', 'pointer-events': 'none' });
    const gfx = sv('g', { class: 'cq-fx', 'pointer-events': 'none' });
    const glab = sv('g', { class: 'cq-labels', 'pointer-events': 'none' });
    for (const z of M.zones) {
      if (!act.has(z.id)) continue;
      const badge = sv('circle', { r: 12, class: 'cq-badge' });
      const num = sv('text', { class: 'cq-num', 'text-anchor': 'middle', 'dominant-baseline': 'central', y: 0.5 });
      const plus = sv('text', { class: 'cq-plus', x: 13, y: -9 });
      const icons = sv('g', { class: 'cq-structs', transform: 'translate(0 -29)' });
      const units = sv('text', { class: 'cq-units', x: 15, y: 9 });
      const name = sv('text', { class: 'cq-zname', 'text-anchor': 'middle', y: 25, text: z.name });
      const g = sv('g', { transform: `translate(${z.x} ${z.y})` }, badge, num, plus, icons, units, name);
      labelEls[z.id] = { g, badge, num, plus, icons, units, name };
      glab.append(g);
    }
    const svg = sv('svg', { class: 'cq-svg' + (interactive ? ' live' : ''), xmlns: SVGNS, role: 'img', 'aria-label': 'Carte de Conquête Express' },
      defs, sea, gz, gwild, gobs, gwalls, gr, gfog, glanes, garrows, gfx, glab);
    const view = { x: 0, y: 0, w: M.W };
    let k = 1, lastH = null, lastW = null;
    function apply() {
      const cw = svg.clientWidth || 600, ch = svg.clientHeight || 400;
      const h = view.w * ch / cw;
      // si la taille de l'écran change, on garde le même centre
      if (lastH !== null && lastW === view.w && Math.abs(lastH - h) > 0.5) view.y += (lastH - h) / 2;
      lastH = h; lastW = view.w;
      svg.setAttribute('viewBox', `${view.x.toFixed(1)} ${view.y.toFixed(1)} ${view.w.toFixed(1)} ${h.toFixed(1)}`);
      k = view.w / cw;
      for (const [id, L] of Object.entries(labelEls)) {
        const z = M.zones[id];
        L.g.setAttribute('transform', `translate(${z.x} ${z.y}) scale(${k.toFixed(3)})`);
      }
      svg.classList.toggle('far', k > 1.7);
      const rects = [];
      const order = Object.keys(labelEls).map(Number).sort((a, b) => ((labelEls[b].first || 0) - (labelEls[a].first || 0)) || (labelEls[b].g.classList.contains('show') - labelEls[a].g.classList.contains('show')) || ((labelEls[b].prio || 0) - (labelEls[a].prio || 0)));
      for (const id of order) {
        const z = M.zones[id], L = labelEls[id];
        const sx = (z.x - view.x) / k, sy = (z.y - view.y) / k;
        const w = z.name.length * 5.6 + 6;
        const r = [sx - w / 2, sy + 18, sx + w / 2, sy + 31];
        const hit = rects.some(o => !(r[2] < o[0] || r[0] > o[2] || r[3] < o[1] || r[1] > o[3]));
        L.name.style.visibility = hit && !L.first ? 'hidden' : '';
        if (!hit || L.first) rects.push(r);
      }
      for (const b of garrows.querySelectorAll('[data-k]')) b.setAttribute('transform', `translate(${b.dataset.x} ${b.dataset.y}) scale(${k.toFixed(3)})`);
      for (const b of gwalls.querySelectorAll('[data-k]')) b.setAttribute('transform', `translate(${b.dataset.x} ${b.dataset.y}) scale(${k.toFixed(3)})`);
    }
    function fit(ids = active, pad = 24) {
      const b = cqBounds(ids);
      const cw = svg.clientWidth || 600, ch = svg.clientHeight || 400;
      const w = Math.max(b.w + pad * 2, (b.h + pad * 2) * cw / ch);
      view.w = w; view.x = b.x + b.w / 2 - w / 2; view.y = b.y + b.h / 2 - (w * ch / cw) / 2;
      apply();
    }
    return { svg, zoneEls, fogEls, labelEls, garrows, gfx, gwalls, glanes, view, apply, fit, getK: () => k, bounds: () => cqBounds(active), mapKey: cqMapKey() };
  }

  // P : ce que je vois (troops, treb, boats) ; extra.buy : mes achats pas encore validés
  function cqPaint(m, Q, P, vis, extra = {}) {
    const M = cqMap();
    const buy = extra.buy || { soldat: {}, treb: {}, fort: [], port: [], bateau: {}, mur: [], champ: [], village: [] };
    const forts = new Set(Q.forts || []), ports = new Set(Q.ports || []), fields = new Set(Q.fields || []), villages = new Set(Q.villages || []);
    for (const z of Q.zones) {
      const col = cqColor(Q, Q.owner[z]);
      m.zoneEls[z].setAttribute('fill', col ? mixHex(col, M.regions[M.zones[z].region].ground, 0.62) : M.regions[M.zones[z].region].ground);
      const L = m.labelEls[z];
      const seen = !vis || vis.has(z);
      const n = (P.troops || {})[z];
      const add = buy.soldat[z] || 0;
      L.num.textContent = seen && n !== undefined ? String(n + add) : '?';
      L.badge.setAttribute('fill', col || '#ffffff');
      L.badge.setAttribute('stroke', col ? '#ffffff' : '#5b6170');
      L.num.setAttribute('fill', col ? '#ffffff' : '#1a2140');
      L.plus.textContent = add ? `+${add}` : '';
      const has = { fort: forts.has(z), port: ports.has(z), champ: fields.has(z), village: villages.has(z) };
      const pend = { fort: buy.fort.includes(z), port: buy.port.includes(z), champ: (buy.champ || []).includes(z), village: (buy.village || []).includes(z) };
      const kinds = ['village', 'champ', 'fort', 'port'].filter(k => has[k] || pend[k]);
      const sig = kinds.map(k => k + (pend[k] && !has[k] ? '*' : '')).join(',') + '|' + (col || '');
      if (L.sig !== sig) {
        L.sig = sig;
        L.icons.replaceChildren(...kinds.map((k, i) => {
          const g = cqStructSvg(k, col, pend[k] && !has[k]);
          g.setAttribute('transform', `translate(${(i - (kinds.length - 1) / 2) * 29} 0) scale(1.35)`);
          return g;
        }));
      }
      const tr = ((P.treb || {})[z] || 0) + (buy.treb[z] || 0), bt = ((P.boats || {})[z] || 0) + (buy.bateau[z] || 0);
      L.units.textContent = seen ? [bt ? `⛵${bt}` : '', tr ? `🪨${tr}` : ''].filter(Boolean).join(' ') : '';
      L.prio = extra.me && Q.owner[z] === extra.me ? 1 : 0;
      if (m.fogEls[z]) m.fogEls[z].style.display = seen ? 'none' : '';
    }
    // remparts
    m.gwalls.replaceChildren();
    const k = m.getK ? m.getK() : 1;
    const drawWall = (key, pending) => {
      const [a, b] = key.split('>').map(Number);
      const d = cqBorder(a, b); if (!d) return;
      const pc = pending ? ' pending' : '';
      m.gwalls.append(sv('path', { d, class: 'cq-wall-shadow' + pc, 'vector-effect': 'non-scaling-stroke' }), sv('path', { d, class: 'cq-wall-base' + pc, 'vector-effect': 'non-scaling-stroke' }),
        sv('path', { d, class: 'cq-wall' + pc, 'vector-effect': 'non-scaling-stroke' }), sv('path', { d, class: 'cq-wall-top' + pc, 'vector-effect': 'non-scaling-stroke' }));
      // tours aux extrémités de la muraille
      for (const piece of d.split('M').filter(Boolean)) {
        const pts = [...piece.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)].map(mm => [+mm[1], +mm[2]]);
        if (pts.length < 2) continue;
        const ends = [pts[0], pts[pts.length - 1]];
        const mid = pts[Math.floor(pts.length / 2)];
        const len = pts.reduce((acc, p, i) => i ? acc + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0, 0);
        if (len > 70) ends.push(mid);
        for (const [x, y] of ends) m.gwalls.append(sv('g', { 'data-k': 1, 'data-x': x, 'data-y': y, transform: `translate(${x} ${y}) scale(${k.toFixed(3)})`, class: 'cq-tower' + pc },
          sv('rect', { x: -6.5, y: -6.5, width: 13, height: 13, rx: 2 }), sv('rect', { x: -3.4, y: -3.4, width: 6.8, height: 6.8, rx: 1, class: 'in' })));
      }
    };
    for (const k of Q.walls || []) drawWall(k, false);
    for (const r of buy.mur) for (const [a, b] of cqSegs(Q, r, extra.me)) drawWall(`${a}>${b}`, true);
  }
  // frontières d'une région où je touche un adversaire, sans rempart
  function cqSegs(Q, r, me = S.you) {
    const M = cqMap(), out = [];
    if (!M.sets[Q.size] || !M.sets[Q.size].includes(r)) return out;
    const walls = new Set(Q.walls || []);
    for (const z of M.regions[r].zones) {
      if (Q.owner[z] !== me) continue;
      for (const n of M.zones[z].nb) if (Q.zones.includes(n) && Q.owner[n] && !cqAllyOf(Q, Q.owner[n], me) && !walls.has(`${z}>${n}`)) out.push([z, n]);
    }
    return out;
  }

  function cqArrow(m, Q, mv, idx, pid, opts = {}) {
    const M = cqMap();
    const a = M.zones[mv.from], b = M.zones[mv.to];
    const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
    const sx = a.x + dx / len * 16, sy = a.y + dy / len * 16, ex = b.x - dx / len * 18, ey = b.y - dy / len * 18;
    const bend = mv.sea ? 0.22 : 0.16;
    const cx = (sx + ex) / 2 - dy / len * len * bend, cy = (sy + ey) / 2 + dx / len * len * bend;
    const ci = Q.colors[pid] % CQ_COLORS.length, col = CQ_COLORS[ci];
    const attack = Q.owner[mv.to] !== pid;
    const path = sv('path', { d: `M${sx},${sy} Q${cx},${cy} ${ex},${ey}`, fill: 'none', stroke: col, 'stroke-width': opts.w || 3.2, 'stroke-linecap': 'round', 'vector-effect': 'non-scaling-stroke', 'stroke-dasharray': mv.sea ? '2 6' : attack ? null : '6 5', 'marker-end': `url(#cq-ah${ci})`, class: opts.cls || '' });
    const mx = 0.25 * sx + 0.5 * cx + 0.25 * ex, my = 0.25 * sy + 0.5 * cy + 0.25 * ey;
    const label = opts.label || `${mv.sea ? '⛵' : ''}${mv.n}${mv.t ? `+🪨${mv.t}` : ''}`;
    const w = Math.max(24, label.length * 7 + 8);
    const tag = sv('g', { 'data-k': 1, 'data-x': mx, 'data-y': my, transform: `translate(${mx} ${my}) scale(${m.getK()})` },
      sv('rect', { x: -w / 2, y: -9, width: w, height: 18, rx: 9, fill: '#fff', stroke: col, 'stroke-width': 2 }),
      sv('text', { 'text-anchor': 'middle', 'dominant-baseline': 'central', y: 0.5, class: 'cq-anum', fill: col, text: label }));
    m.garrows.append(path, tag);
  }

  // texte d'un événement de résolution
  const CQ_BUILD = { port: ['⚓', 'construit un port à'], fort: ['🏰', 'construit un fort à'], treb: ['🪨', 'fabrique un trébuchet à'], bateau: ['⛵', 'construit un bateau à'], champ: ['🌾', 'plante un champ à'], village: ['🏘️', 'fonde un village à'] };
  function cqEvText(e, Q) {
    const me = S.you;
    const who = pid => pid === me ? 'Tu' : cqName(pid);
    if (e.t === 'attack') {
      const att = e.att.map(a => `${a.p === me ? 'toi' : cqName(a.p)} (${a.n})`).join(' et ');
      const defTxt = e.def == null ? 'les neutres' : e.def === me ? 'toi' : cqName(e.def);
      const won = e.win !== e.def;
      const sea = e.att.some(a => a.sea) ? '⛵ ' : '';
      const siege = (e.siege || []).length ? ` Les trébuchets détruisent ${e.siege.map(x => x === 'fort' ? 'le fort' : 'un rempart').join(' et ')}.` : '';
      return { icon: won ? '🚩' : '🛡️', z: e.z, from: e.att.flatMap(a => a.from), txt: sea + (won
        ? `${cqZName(e.z)} tombe : ${e.win === me ? 'tu la prends' : cqName(e.win) + ' la prend'} à ${defTxt}${e.dn !== undefined ? ` (${e.att.reduce((s, a) => s + a.n, 0)} contre ${e.dn})` : ''}.`
        : `${cqZName(e.z)} tient bon${e.fort ? ' grâce à son fort' : e.wall ? ' derrière ses remparts' : ''} face à ${att}.`) + siege };
    }
    if (e.t === 'clash') return { icon: '⚔️', z: e.a, from: [e.b], txt: `${who(e.pa)} et ${e.pb === me ? 'toi' : cqName(e.pb)} vous croisez entre ${cqZName(e.a)} et ${cqZName(e.b)} (${e.na} contre ${e.nb}).` };
    if (e.t === 'move') return { icon: e.sea ? '⛵' : '➡️', z: e.to, from: [e.from], txt: `${e.p === me ? 'Tes' : 'Des'} troupes arrivent à ${cqZName(e.to)}${e.sea ? ' par la mer' : ''} (+${e.n}${e.tr ? ` et ${e.tr} trébuchet${e.tr > 1 ? 's' : ''}` : ''}).` };
    if (e.t === 'build' && e.k === 'mur') return { icon: '🧱', z: e.z, txt: `${who(e.p)} ${e.p === me ? 'construis' : 'construit'} ${e.n} rempart${e.n > 1 ? 's' : ''} en ${cqMap().regions[e.r].name}.` };
    if (e.t === 'build' && CQ_BUILD[e.k]) { const [ic, v] = CQ_BUILD[e.k]; return { icon: ic, z: e.z, txt: `${who(e.p)} ${e.p === me ? v.replace('construit', 'construis').replace('fabrique', 'fabriques').replace('plante', 'plantes').replace('fonde', 'fondes') : v} ${cqZName(e.z)}${e.n > 1 ? ` (×${e.n})` : ''}.` }; }
    if (e.t === 'tradeEnd') {
      const pair = `${e.a === me ? 'toi' : cqName(e.a)} et ${e.b === me ? 'toi' : cqName(e.b)}`;
      return { icon: '💔', txt: `Fin de la route commerciale entre ${pair}${e.why === 'attaque' ? ' : il y a eu une attaque' : e.why === 'port' ? ' : un port est perdu' : ''}.` };
    }
    if (e.t === 'elim') return { icon: '💀', txt: `${e.p === me ? 'Tu es éliminé·e' : cqName(e.p) + ' est éliminé·e'} !` };
    return null;
  }

  function cqLobby(isHost) {
    const Q = S.cq || {};
    const set = Q.set || { size: 'auto', timer: 90, fog: true, spy: true, map: 'classique', mode: 'solo', win: 0 };
    const P = Q.price || { soldat: 2, treb: 8, fort: 10, mur: 2, port: 8, bateau: 5, champ: 5, village: 15 };
    const maps = Q.maps || Object.values(CQ_ALL()).map(m => ({ key: m.key, title: m.title }));
    const online = S.players.filter(p => p.connected).length;
    const size = set.size === 'auto' ? (online <= 2 ? 'petite' : online <= 4 ? 'moyenne' : 'grande') : set.size;
    const M = cqMap();
    const n = k => M.zones.filter(z => M.sets[k].includes(z.region)).length;
    const active = M.zones.filter(z => M.sets[size].includes(z.region)).map(z => z.id);
    const chip = (on, label, onclick) => h('button', { type: 'button', class: 'rev-chip' + (on ? ' on' : ''), disabled: !isHost || null, onclick }, label);
    const setCq = v => act('settings', { cq: v });
    const preview = cqMapSvg({ active, interactive: false });
    preview.svg.classList.add('cq-preview');
    requestAnimationFrame(() => { preview.fit(M.zones.map(z => z.id), 10); for (const L of Object.values(preview.labelEls)) L.g.style.display = 'none'; });
    const teamsOk = online >= 4 && online % 2 === 0;
    const mapHint = { classique: 'Un grand continent et ses îles.', lacs: 'De grands lacs au milieu des terres : il faut les contourner.', monts: 'Des chaînes de montagnes infranchissables, avec quelques cols.' };
    return h('div', { class: 'card stack' },
      h('h3', {}, 'La carte'),
      h('div', { class: 'rev-chips' }, maps.map(mp => chip((set.map || 'classique') === mp.key, mp.title, () => setCq({ map: mp.key })))),
      preview.svg,
      h('p', { class: 'hint' }, `${mapHint[set.map || 'classique'] || ''} ${active.length} zones en jeu, îles comprises (les terres hachurées ne sont pas jouées). 2 à 6 joueurs.`),
      h('div', { class: 'stack' }, h('span', { class: 'label' }, 'Mode de jeu'),
        h('div', { class: 'rev-chips' }, chip((set.mode || 'solo') === 'solo', 'Chacun pour soi', () => setCq({ mode: 'solo' })), chip(set.mode === 'equipes', '👥 Équipes de 2', () => setCq({ mode: 'equipes' }))),
        set.mode === 'equipes' ? h('p', { class: teamsOk ? 'hint' : 'cq-warn' }, teamsOk
          ? `Équipes tirées au sort au lancement (${online / 2} équipes de 2). Les alliés ne peuvent pas s'attaquer, voient la même chose et gagnent ensemble.`
          : `Le mode équipes se joue à 4 ou 6 joueurs (vous êtes ${online}).`) : null),
      h('div', { class: 'stack' }, h('span', { class: 'label' }, 'Victoire'),
        h('div', { class: 'rev-chips' }, [[0, 'Jusqu\'au dernier'], [50, '50 % de la carte'], [60, '60 %'], [75, '75 %']].map(([k, l]) => chip((set.win || 0) === k, l, () => setCq({ win: k })))),
        set.win ? h('p', { class: 'hint' }, `La partie s'arrête dès qu'un joueur${set.mode === 'equipes' ? ' ou une équipe' : ''} tient ${set.win} % des zones (${Math.ceil(active.length * set.win / 100)} sur ${active.length}).`) : null),
      h('div', { class: 'stack' }, h('span', { class: 'label' }, 'Taille de la carte'),
        h('div', { class: 'rev-chips' }, [['auto', 'Auto'], ['petite', `Petite · ${n('petite')}`], ['moyenne', `Moyenne · ${n('moyenne')}`], ['grande', `Grande · ${n('grande')}`]].map(([k, l]) => chip(set.size === k, l, () => setCq({ size: k }))))),
      h('div', { class: 'stack' }, h('span', { class: 'label' }, 'Temps par manche'),
        h('div', { class: 'rev-chips' }, [[45, '45 s'], [60, '60 s'], [90, '90 s'], [120, '2 min'], [0, 'Sans chrono']].map(([k, l]) => chip(set.timer === k, l, () => setCq({ timer: k }))))),
      h('label', { class: 'toggle' }, h('input', { type: 'checkbox', checked: !!set.fog, disabled: !isHost || null, onchange: e => setCq({ fog: e.target.checked }) }), 'Brouillard de guerre (on ne voit les troupes que près de ses zones et de ses ports)'),
      h('label', { class: 'toggle' }, h('input', { type: 'checkbox', checked: !!set.spy && !!set.fog, disabled: !isHost || !set.fog || null, onchange: e => setCq({ spy: e.target.checked }) }), '🔍 Espionner : révèle une zone cachée, 2 fois par partie'),
      !isHost ? h('p', { class: 'hint' }, 'L\'hôte choisit les réglages.') : null,
      h('details', { class: 'cn-rules' }, h('summary', {}, 'Les règles'),
        h('ul', {},
          h('li', {}, 'Chaque joueur commence sur le continent avec 2 zones de 5 soldats. Les autres zones sont neutres (2 soldats, 3 sur les îles).'),
          h('li', {}, 'À chaque manche, tu gagnes des pièces 🪙 : 4, plus 1 par zone, plus le double du bonus de chaque région que tu possèdes entièrement, plus tes routes commerciales. Les pièces non dépensées sont gardées.'),
          h('li', {}, `Boutique : 🪖 soldat ${P.soldat}🪙 · 🪨 trébuchet ${P.treb}🪙 · 🏰 fort ${P.fort}🪙 · 🧱 rempart ${P.mur}🪙 par frontière · ⚓ port ${P.port}🪙 · ⛵ bateau ${P.bateau}🪙 · 🌾 champ ${P.champ}🪙 · 🏘️ village ${P.village}🪙.`),
          h('li', {}, `🌾 Un champ rapporte +${Q.fieldGain || 1}🪙 à chaque manche. 🏘️ Un village recrute ${Q.villageGain || 3} soldats gratuits dans sa zone à chaque manche. Un seul de chaque par zone ; si la zone est prise, ils changent de propriétaire.`),
          h('li', {}, '🏔️ Les lacs et les montagnes sont infranchissables : on ne peut que les contourner.'),
          h('li', {}, '🏰 Un fort double la défense de sa zone. 🧱 Les remparts se posent sur une région : sur chaque frontière où un adversaire te touche. Une attaque qui passe par un rempart est plus difficile.'),
          h('li', {}, '🪨 Les trébuchets ne combattent pas les soldats, mais chacun détruit un fort ou un rempart avant l\'assaut. Ils doivent être accompagnés d\'au moins 1 soldat.'),
          h('li', {}, '⚓ Un port se construit sur n\'importe quelle zone au bord de la mer. Il permet de construire des ⛵ bateaux : chaque bateau transporte jusqu\'à 10 troupes vers les côtes proches (reliées en pointillés). Pour aller sur une île, il faut partir d\'une côte assez proche.'),
          h('li', {}, '🤝 Avec un port, tu peux proposer une route commerciale à un joueur qui a aussi un port : +3🪙 par manche pour chacun. Elle est rompue si l\'un attaque l\'autre ou perd son dernier port.'),
          h('li', {}, 'Tu donnes tes ordres en secret, puis tout se résout en même temps. Le défenseur est avantagé. Il faut toujours laisser 1 soldat dans une zone.'),
          h('li', {}, 'Sans objectif de victoire, la partie continue jusqu\'à ce qu\'il ne reste qu\'un joueur (ou une équipe). Points : 3 pour le gagnant, 2 et 1 pour les suivants ; en équipes, 3 pour chaque gagnant.'),
          h('li', {}, '👥 En équipes : les alliés ne peuvent pas s\'attaquer ni entrer chez l\'autre, voient ce que l\'autre voit, et peuvent attaquer la même zone ensemble (elle revient à celui qui a envoyé le plus de soldats).'))));
  }

  function buildCq(key) {
    const Q0 = S.cq;
    const m = cqMapSvg({ active: Q0.zones, interactive: true });
    const st = { sel: null, comp: null, info: null, trade: false, L: null, sendT: null, replayed: 0, replayT: null, playing: false, fitted: false, offersSeen: null };
    const hud = h('div', { class: 'cq-hud' });
    const caption = h('div', { class: 'cq-caption', hidden: true });
    const zoomBtns = h('div', { class: 'cq-zoom' },
      h('button', { type: 'button', 'aria-label': 'Zoomer', onclick: () => zoomBy(0.75) }, '+'),
      h('button', { type: 'button', 'aria-label': 'Dézoomer', onclick: () => zoomBy(1.33) }, '−'),
      h('button', { type: 'button', 'aria-label': 'Recentrer la carte', title: 'Recentrer', onclick: () => {
        const mine = Q().zones.filter(z => Q().owner[z] === S.you);
        if (window.innerWidth < 900 && mine.length) phoneView(mine); else if (mine.length && !st.wide) { st.wide = true; homeView(mine); } else { st.wide = false; m.fit(); }
      } }, '⌖'));
    const mapBox = h('div', { class: 'cq-mapbox' }, m.svg, zoomBtns, caption);
    const panel = h('div', { class: 'cq-panel' });
    const el = h('div', { class: 'cq-game' }, hud, h('div', { class: 'cq-main' }, mapBox, panel));

    // --- déplacement et zoom (doigts, souris, molette)
    const ptrs = new Map();
    let gest = null;
    function zoomAt(f, px, py) {
      const v = m.view, B = m.bounds();
      const cw = m.svg.clientWidth, ch = m.svg.clientHeight;
      const nw = Math.min(Math.max(v.w * f, 160), Math.max(B.w, B.h * cw / ch) * 1.5);
      const ux = v.x + px / cw * v.w, uy = v.y + py / ch * (v.w * ch / cw);
      v.x = ux - px / cw * nw; v.y = uy - py / ch * (nw * ch / cw); v.w = nw;
      clamp(); m.apply();
    }
    function zoomBy(f) { zoomAt(f, m.svg.clientWidth / 2, m.svg.clientHeight / 2); }
    function clamp() {
      const v = m.view, B = m.bounds(), cw = m.svg.clientWidth, ch = m.svg.clientHeight, vh = v.w * ch / cw;
      const mx = v.w * 0.5, my = vh * 0.5;
      v.x = Math.min(Math.max(v.x, B.x - mx), B.x + B.w - v.w + mx);
      v.y = Math.min(Math.max(v.y, B.y - my), B.y + B.h - vh + my);
    }
    m.svg.addEventListener('pointerdown', e => {
      m.svg.setPointerCapture(e.pointerId);
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const r = m.svg.getBoundingClientRect();
      if (ptrs.size === 1) gest = { type: 'pan', x0: e.clientX, y0: e.clientY, vx: m.view.x, vy: m.view.y, moved: false, target: e.target.closest && e.target.closest('[data-z]') };
      else if (ptrs.size === 2) {
        const [a, b] = [...ptrs.values()];
        gest = { type: 'pinch', d0: Math.hypot(a.x - b.x, a.y - b.y), w0: m.view.w, vx: m.view.x, vy: m.view.y, mx: (a.x + b.x) / 2 - r.left, my: (a.y + b.y) / 2 - r.top, moved: true };
      }
    });
    m.svg.addEventListener('pointermove', e => {
      if (!ptrs.has(e.pointerId) || !gest) return;
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const cw = m.svg.clientWidth, k = m.view.w / cw;
      if (gest.type === 'pan' && ptrs.size === 1) {
        const dx = e.clientX - gest.x0, dy = e.clientY - gest.y0;
        if (!gest.moved && Math.hypot(dx, dy) > 7) gest.moved = true;
        if (gest.moved) { m.view.x = gest.vx - dx * k; m.view.y = gest.vy - dy * k; clamp(); m.apply(); }
      } else if (gest.type === 'pinch' && ptrs.size === 2) {
        const [a, b] = [...ptrs.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y) || 1;
        m.view.w = gest.w0; m.view.x = gest.vx; m.view.y = gest.vy;
        zoomAt(gest.d0 / d, gest.mx, gest.my);
      }
    });
    const end = e => {
      if (!ptrs.has(e.pointerId)) return;
      ptrs.delete(e.pointerId);
      if (gest && gest.type === 'pan' && !gest.moved && e.type === 'pointerup') onTap(gest.target ? Number(gest.target.dataset.z) : null);
      if (ptrs.size === 0) gest = null;
      else if (ptrs.size === 1) { const [p] = [...ptrs.values()]; gest = { type: 'pan', x0: p.x, y0: p.y, vx: m.view.x, vy: m.view.y, moved: true }; }
    };
    m.svg.addEventListener('pointerup', end);
    m.svg.addEventListener('pointercancel', end);
    m.svg.addEventListener('wheel', e => { e.preventDefault(); const r = m.svg.getBoundingClientRect(); zoomAt(Math.pow(1.0016, e.deltaY), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
    const onResize = () => { if (document.contains(m.svg)) { clamp(); m.apply(); } };
    window.addEventListener('resize', onResize);

    // --- ordres locaux (envoyés au serveur au fur et à mesure)
    const me = () => S.cqMe || {};
    const Q = () => S.cq;
    const PR = () => Q().price;
    const mineSet = () => new Set(Q().zones.filter(z => Q().owner[z] === S.you));
    const emptyBuy = () => ({ soldat: {}, treb: {}, fort: [], port: [], bateau: {}, mur: [], champ: [], village: [] });
    const isAlly = z => { const o = Q().owner[z]; return o != null && o !== S.you && cqAllyOf(Q(), o, S.you); };
    const B = () => st.L.buy;
    const sum = o => Object.values(o).reduce((a, b) => a + b, 0);
    function buyCost() {
      const b = B(), P = PR();
      return sum(b.soldat) * P.soldat + sum(b.treb) * P.treb + sum(b.bateau) * P.bateau + b.fort.length * P.fort + b.port.length * P.port
        + (b.champ || []).length * P.champ + (b.village || []).length * P.village
        + b.mur.reduce((a, r) => a + cqSegs(Q(), r).length * P.mur, 0);
    }
    const coinsLeft = () => (me().coins || 0) - buyCost();
    const hasPort = z => Q().ports.includes(z) || B().port.includes(z);
    const boatsAt = z => ((me().boats || {})[z] || 0) + (B().bateau[z] || 0);
    const availS = (z, ex = -1) => (me().troops[z] || 0) + (B().soldat[z] || 0) - 1 - st.L.moves.reduce((a, mv, i) => a + (mv.from === z && i !== ex ? mv.n : 0), 0);
    const availT = (z, ex = -1) => ((me().treb || {})[z] || 0) + (B().treb[z] || 0) - st.L.moves.reduce((a, mv, i) => a + (mv.from === z && i !== ex ? (mv.t || 0) : 0), 0);
    const seaCap = (z, ex = -1) => boatsAt(z) * Q().boat - st.L.moves.reduce((a, mv, i) => a + (mv.from === z && mv.sea && i !== ex ? mv.n + (mv.t || 0) : 0), 0);
    function send(ready) {
      clearTimeout(st.sendT);
      const go = () => api(`/rooms/${ctx.code}/cq-orders`, { token: ctx.token, buy: st.L.buy, moves: st.L.moves, ready: !!st.L.ready })
        .catch(err => { toast(err.message); });
      if (ready !== undefined) { st.L.ready = ready; go(); } else st.sendT = setTimeout(go, 250);
    }
    // après une modification : on garde des ordres cohérents (troupes, bateaux)
    function fixMoves() {
      for (let i = st.L.moves.length - 1; i >= 0; i--) {
        const mv = st.L.moves[i];
        if (mv.sea && !hasPort(mv.from)) { st.L.moves.splice(i, 1); continue; }
        mv.n = Math.min(mv.n, Math.max(0, availS(mv.from, i)));
        mv.t = Math.min(mv.t || 0, Math.max(0, availT(mv.from, i)));
        if (mv.sea) { const cap = seaCap(mv.from, i); mv.n = Math.min(mv.n, cap); mv.t = Math.min(mv.t, cap - mv.n); }
        if (mv.n + mv.t < 1 || (mv.n < 1 && Q().owner[mv.to] !== S.you)) st.L.moves.splice(i, 1);
      }
    }
    function changed() { fixMoves(); if (st.L.ready) st.L.ready = false; send(); draw(); }
    function openComp(from, to, sea, idx = -1) {
      const cur = idx >= 0 ? st.L.moves[idx] : null;
      const maxN = Math.max(0, availS(from, idx)), maxT = Math.max(0, availT(from, idx));
      const cap = sea ? seaCap(from, idx) : Infinity;
      const own = Q().owner[to] === S.you;
      if (maxN < 1 && maxT < 1) { toast('Plus de troupes disponibles ici (il faut laisser 1 soldat).'); return; }
      if (sea && cap < 1) { toast(boatsAt(from) ? 'Tes bateaux sont pleins (10 places chacun).' : `Construis d'abord un bateau à ${cqZName(from)}.`); return; }
      const n0 = cur ? cur.n : Math.max(own ? 0 : 1, Math.min(cap, own ? Math.ceil(maxN / 2) : maxN));
      st.comp = { from, to, sea, idx, n: n0, t: cur ? cur.t || 0 : 0, maxN, maxT, cap };
      st.info = null; st.trade = false; draw();
    }
    function onTap(z) {
      if (st.playing) skipReplay();
      if (!me().playing || st.L.ready) {
        st.info = z; st.sel = null; st.comp = null; st.trade = false;
        if (st.L.ready && z != null && mineSet().has(z)) toast('Tes ordres sont validés. Touche « Modifier mes ordres » pour changer.');
        return draw();
      }
      const mine = mineSet(), M = cqMap();
      if (z == null) { st.sel = null; st.comp = null; st.info = null; return draw(); }
      if (st.sel != null && z !== st.sel && Q().zones.includes(z) && isAlly(z)) { toast(`${cqZName(z)} appartient à ton allié : pas d'attaque ni de passage.`); st.sel = null; st.info = z; return draw(); }
      if (st.sel != null && z !== st.sel && Q().zones.includes(z)) {
        const land = M.zones[st.sel].nb.includes(z);
        const sea = !land && hasPort(st.sel) && M.zones[st.sel].sea.includes(z);
        if (land || sea) {
          const idx = st.L.moves.findIndex(mv => mv.from === st.sel && mv.to === z && !!mv.sea === sea);
          return openComp(st.sel, z, sea, idx);
        }
      }
      st.trade = false;
      if (mine.has(z)) { st.sel = z; st.comp = null; st.info = null; }
      else { st.sel = null; st.comp = null; st.info = z; }
      draw();
    }

    // --- rejeu animé de la manche précédente
    function skipReplay() { clearTimeout(st.replayT); st.playing = false; caption.hidden = true; m.gfx.replaceChildren(); drawArrows(); }
    function replay() {
      const L = me().last;
      if (!L) return;
      const items = L.ev.map(e => cqEvText(e, Q())).filter(Boolean).slice(0, 16);
      if (!items.length) return;
      st.playing = true;
      let i = 0;
      const step = () => {
        if (!st.playing || i >= items.length) return skipReplay();
        const it = items[i++];
        m.gfx.replaceChildren(); m.garrows.replaceChildren();
        if (it.z != null) {
          const z = cqMap().zones[it.z];
          m.gfx.append(sv('circle', { cx: z.x, cy: z.y, r: 30, class: 'cq-pulse' }));
          for (const f of it.from || []) {
            const fz = cqMap().zones[f];
            m.gfx.append(sv('line', { x1: fz.x, y1: fz.y, x2: z.x, y2: z.y, class: 'cq-fxline', 'vector-effect': 'non-scaling-stroke' }));
          }
        }
        caption.replaceChildren(h('span', {}, `${it.icon} ${it.txt}`), h('button', { type: 'button', class: 'btn ghost small', onclick: skipReplay }, 'Passer'));
        caption.hidden = false;
        st.replayT = setTimeout(step, 1700);
      };
      step();
    }

    function drawArrows() {
      if (st.playing) return;
      m.garrows.replaceChildren();
      st.L.moves.forEach((mv, i) => cqArrow(m, Q(), mv, i, S.you));
      if (st.comp) cqArrow(m, Q(), { from: st.comp.from, to: st.comp.to, n: st.comp.n, t: st.comp.t, sea: st.comp.sea }, -1, S.you, { cls: 'cq-draft' });
    }

    // petite ligne de boutique : − n + ; ou bascule
    function shopRow(icon, label, price, count, { onMinus, onPlus, extra = [], toggle = null, note = null, disabled = false }) {
      const left = coinsLeft();
      if (toggle) {
        const on = toggle.on;
        return h('div', { class: 'cq-shop-row' + (on ? ' on' : '') },
          h('span', { class: 'cq-shop-ic', 'aria-hidden': 'true' }, icon),
          h('span', { class: 'cq-shop-lb' }, label, note ? h('small', {}, note) : null),
          h('button', { type: 'button', class: 'btn small' + (on ? ' ghost' : ''), disabled: (!on && (disabled || left < price)) || null, onclick: toggle.flip }, on ? 'Annuler' : `${price} 🪙`));
      }
      return h('div', { class: 'cq-shop-row' },
        h('span', { class: 'cq-shop-ic', 'aria-hidden': 'true' }, icon),
        h('span', { class: 'cq-shop-lb' }, label, h('small', {}, `${price} 🪙${note ? ` · ${note}` : ''}`)),
        h('div', { class: 'cq-shop-ctl' },
          h('button', { type: 'button', class: 'btn ghost small', disabled: !count || null, onclick: onMinus, 'aria-label': `Retirer : ${label}` }, '−'),
          h('span', { class: 'cq-shop-n' }, String(count)),
          h('button', { type: 'button', class: 'btn small', disabled: (disabled || left < price) || null, onclick: onPlus, 'aria-label': `Ajouter : ${label}` }, '+'),
          ...extra));
    }

    function draw() {
      const q = Q(), M = cqMap(), my = me(), P = PR(), b = B();
      const vis = my.visible ? new Set(my.visible) : null;
      cqPaint(m, q, my, vis, { buy: b, me: S.you });
      // sélection, cibles par la terre et par la mer
      const selPort = st.sel != null && hasPort(st.sel);
      const seaT = selPort ? M.zones[st.sel].sea.filter(z => q.zones.includes(z) && !isAlly(z)) : [];
      m.glanes.replaceChildren();
      for (const t of seaT) { const a = M.zones[st.sel], c = M.zones[t]; m.glanes.append(sv('line', { x1: a.x, y1: a.y, x2: c.x, y2: c.y, class: 'cq-lane', 'vector-effect': 'non-scaling-stroke' })); }
      for (const z of q.zones) {
        const zel = m.zoneEls[z];
        zel.classList.toggle('sel', z === st.sel || z === st.info);
        const tgt = st.sel != null && M.zones[st.sel].nb.includes(z) && !isAlly(z);
        const tsea = seaT.includes(z);
        zel.classList.toggle('tgt', tgt);
        zel.classList.toggle('tgt-sea', tsea);
        zel.classList.toggle('dim', st.sel != null && z !== st.sel && !tgt && !tsea);
        m.labelEls[z].g.classList.toggle('show', z === st.sel || tgt || tsea || z === st.info);
        m.labelEls[z].first = z === st.sel || z === st.info ? 1 : 0;
      }
      drawArrows();
      m.apply();
      // bandeau du haut
      const alive = q.players.filter(p => !q.eliminated.includes(p));
      hud.replaceChildren(...[
        h('span', { class: 'cq-round' }, `Manche ${q.round}`),
        q.endsAt ? h('span', { class: 'timer', 'data-ends': String(q.endsAt) }, '⏱') : null,
        h('div', { class: 'cq-players' }, q.players.map(pid => {
          const col = cqColor(q, pid), out = q.eliminated.includes(pid);
          const trade = q.trades.some(t => t.includes(pid) && t.includes(S.you));
          const tm = q.team ? q.team[pid] : undefined;
          return h('span', { class: 'cq-pl' + (pid === S.you ? ' me' : '') + (out ? ' out' : '') + (q.team && cqAllyOf(q, pid, S.you) && pid !== S.you ? ' ally' : ''), title: `${cqName(pid)} : ${q.counts[pid]} zones${tm !== undefined ? ` · équipe ${CQ_TEAMS[tm]}` : ''}` },
            tm !== undefined ? h('em', { class: 'cq-team t' + tm }, CQ_TEAMS[tm]) : null,
            h('i', { style: `background:${col}` }), h('b', {}, pid === S.you ? 'Toi' : cqName(pid)), h('small', {}, out ? '💀' : `${q.counts[pid]}`),
            trade ? h('em', { title: 'Route commerciale' }, '🤝') : null,
            !out && q.readyIds.includes(pid) ? h('em', {}, '✓') : null);
        })),
        q.team ? h('span', { class: 'cq-teamsum' }, Object.values(q.team).filter((t, i, a) => a.indexOf(t) === i).sort().map(t => {
          const n = q.players.filter(p => q.team[p] === t).reduce((a, p) => a + (q.counts[p] || 0), 0);
          return h('span', { class: 'cq-tsum t' + t }, `Équipe ${CQ_TEAMS[t]} : ${n}`);
        })) : null,
        q.gset && q.gset.win ? h('span', { class: 'cq-goal', title: 'Objectif de victoire' }, `🏁 ${Math.ceil(q.zones.length * q.gset.win / 100)} zones`) : null].filter(Boolean));
      // panneau
      const parts = [];
      const left = coinsLeft();
      if (!my.playing) {
        parts.push(h('div', { class: 'cq-box' }, h('b', {}, q.eliminated.includes(S.you) ? '💀 Tu es éliminé·e' : '👀 Tu regardes la partie'), h('p', { class: 'hint' }, 'Tu vois toute la carte. Tu peux toujours écrire dans le chat.')));
      } else {
        const inc = my.income || { total: 0 };
        const nIn = (my.offersIn || []).length;
        parts.push(h('div', { class: 'cq-stats' },
          h('span', { class: 'cq-chip coins' + (left > 0 ? ' hot' : ''), title: `Revenu : 4 de base + ${inc.zones} zones + ${inc.regions} régions + ${inc.trade} commerce + ${inc.fields || 0} champs${inc.recruits ? ` · villages : +${inc.recruits} soldats par manche` : ''}` }, `🪙 ${left}`, h('small', {}, ` +${inc.total}/manche`)),
          h('button', { type: 'button', class: 'cq-chip btn-chip' + (st.trade ? ' on' : '') + (nIn ? ' hot' : ''), onclick: () => { st.trade = !st.trade; st.sel = null; st.comp = null; st.info = null; draw(); } }, `🤝 Commerce${nIn ? ` (${nIn})` : ''}`),
          q.gset.fog && q.gset.spy ? h('span', { class: 'cq-chip' }, `🔍 ${my.spyLeft}`) : null));
      }
      if (st.trade && my.playing) parts.push(tradeBox());
      else if (st.comp) parts.push(compBox());
      else if (st.sel != null && my.playing) parts.push(shopBox(st.sel));
      else if (st.info != null) parts.push(infoBox(st.info));
      else if (my.playing && !st.L.ready) {
        parts.push(h('p', { class: 'hint cq-help' }, 'Touche une de tes zones pour acheter (soldats, fort, port…), puis une zone voisine pour attaquer ou déplacer.'));
      }
      const list = orderItems();
      if (list.length && my.playing) parts.push(h('ul', { class: 'cq-orders' }, list));
      if (my.playing) {
        const readyN = alive.filter(p => q.readyIds.includes(p)).length;
        parts.push(h('div', { class: 'cq-validate' },
          st.L.ready
            ? h('button', { type: 'button', class: 'btn block', onclick: () => send(false) }, '✏️ Modifier mes ordres')
            : h('button', { type: 'button', class: 'btn accent block', onclick: () => { st.sel = null; st.comp = null; st.trade = false; st.L.ready = true; send(true); draw(); } }, '✅ Valider mes ordres'),
          h('p', { class: 'vote-status' }, st.L.ready ? `Ordres envoyés. ${readyN}/${alive.length} prêts.` : `${readyN}/${alive.length} prêts${left > 0 ? ` · ${left} 🪙 gardées pour la suite` : ''}`)));
      }
      if (S.hostId === S.you && q.readyIds.length < alive.length) parts.push(h('button', { type: 'button', class: 'btn ghost small', onclick: () => act('close') }, 'Résoudre la manche sans attendre'));
      const L = my.last;
      if (L && L.ev.length) {
        const items = L.ev.map(e => cqEvText(e, q)).filter(Boolean);
        parts.push(h('details', { class: 'cq-last' }, h('summary', {}, `Manche ${L.round} : ce qui s'est passé`),
          h('ul', {}, items.map(it => h('li', {}, `${it.icon} ${it.txt}`))),
          h('button', { type: 'button', class: 'btn ghost small', onclick: replay }, '▶︎ Revoir l\'animation')));
      }
      panel.replaceChildren(...parts);
    }

    const closeBtn = fn => h('button', { type: 'button', class: 'cq-close', 'aria-label': 'Fermer', onclick: fn }, '✕');

    function shopBox(z) {
      const q = Q(), M = cqMap(), my = me(), P = PR(), b = B(), zz = M.zones[z];
      const sol = b.soldat[z] || 0, tr = b.treb[z] || 0, bt = b.bateau[z] || 0;
      const setCount = (k, n) => { n = Math.max(0, n); if (n) b[k][z] = n; else delete b[k][z]; changed(); };
      const maxAdd = price => Math.floor(coinsLeft() / price);
      const flip = (k, extra) => () => { const i = b[k].indexOf(z); if (i >= 0) b[k].splice(i, 1); else b[k].push(z); if (extra) extra(); changed(); };
      const rows = [];
      rows.push(shopRow('🪖', 'Soldats', P.soldat, sol, { onMinus: () => setCount('soldat', sol - 1), onPlus: () => setCount('soldat', sol + 1),
        extra: [h('button', { type: 'button', class: 'btn ghost small', disabled: maxAdd(P.soldat) < 1 || null, onclick: () => setCount('soldat', sol + maxAdd(P.soldat)) }, 'Max')] }));
      rows.push(shopRow('🪨', 'Trébuchets', P.treb, tr, { onMinus: () => setCount('treb', tr - 1), onPlus: () => setCount('treb', tr + 1), note: 'casse forts et remparts' }));
      if (!q.forts.includes(z)) rows.push(shopRow('🏰', 'Fort', P.fort, 0, { toggle: { on: b.fort.includes(z), flip: flip('fort') }, note: 'défense doublée' }));
      if (!(q.fields || []).includes(z)) rows.push(shopRow('🌾', 'Champ', P.champ, 0, { toggle: { on: b.champ.includes(z), flip: flip('champ') }, note: `+${q.fieldGain || 1} 🪙 par manche` }));
      if (!(q.villages || []).includes(z)) rows.push(shopRow('🏘️', 'Village', P.village, 0, { toggle: { on: b.village.includes(z), flip: flip('village') }, note: `+${q.villageGain || 3} soldats par manche` }));
      if (zz.coast && !q.ports.includes(z) && zz.sea.some(n => q.zones.includes(n))) rows.push(shopRow('⚓', 'Port', P.port, 0, { toggle: { on: b.port.includes(z), flip: flip('port', () => { if (!b.port.includes(z)) delete b.bateau[z]; }) }, note: 'bateaux et commerce' }));
      if (hasPort(z)) rows.push(shopRow('⛵', 'Bateaux', P.bateau, bt, { onMinus: () => setCount('bateau', bt - 1), onPlus: () => setCount('bateau', bt + 1), note: `${(my.boats || {})[z] || 0} au port · 10 places` }));
      const r = zz.region, segs = cqSegs(q, r), onW = b.mur.includes(r);
      if (segs.length) rows.push(shopRow('🧱', `Remparts : ${M.regions[r].name}`, segs.length * P.mur, 0, { toggle: { on: onW, flip: () => { const i = b.mur.indexOf(r); if (i >= 0) b.mur.splice(i, 1); else b.mur.push(r); changed(); } }, note: `${segs.length} frontière${segs.length > 1 ? 's' : ''} face à l'ennemi` }));
      const icons = [q.forts.includes(z) ? '🏰 fort' : '', q.ports.includes(z) ? '⚓ port' : '', (q.fields || []).includes(z) ? '🌾 champ' : '', (q.villages || []).includes(z) ? '🏘️ village' : ''].filter(Boolean).join(' · ');
      const nT = ((my.treb || {})[z] || 0) + tr;
      return h('div', { class: 'cq-box' },
        h('div', { class: 'cq-boxhead' }, h('b', {}, zz.name),
          h('span', { class: 'hint' }, `${(my.troops[z] || 0) + sol} soldats${sol ? ` (+${sol})` : ''}${nT ? ` · ${nT} 🪨` : ''}${icons ? ` · ${icons}` : ''}`),
          closeBtn(() => { st.sel = null; draw(); })),
        h('div', { class: 'cq-shop' }, rows),
        h('p', { class: 'hint' }, hasPort(z) ? 'Touche une zone voisine (bord jaune) ou une côte reliée en pointillés (⛵) pour envoyer des troupes.' : 'Touche une zone voisine (bord jaune) pour attaquer ou déplacer.'));
    }

    function compBox() {
      const q = Q(), my = me(), c = st.comp, attack = q.owner[c.to] !== S.you;
      const tv = my.troops[c.to];
      const setN = n => { c.n = Math.max(0, Math.min(c.maxN, n, c.cap - c.t)); draw(); };
      const setT = n => { c.t = Math.max(0, Math.min(c.maxT, n, c.cap - c.n)); draw(); };
      const capTxt = c.sea ? ` · ⛵ ${Math.min(c.cap, 999)} places` : '';
      const okN = attack ? c.n >= 1 : c.n + c.t >= 1;
      const title = c.sea ? (attack ? `⛵ Débarquer à ${cqZName(c.to)}` : `⛵ Transporter vers ${cqZName(c.to)}`) : attack ? `⚔️ Attaquer ${cqZName(c.to)}` : `➡️ Déplacer vers ${cqZName(c.to)}`;
      const defense = [q.forts.includes(c.to) ? '🏰 fort' : '', (q.walls || []).some(k => k === `${c.to}>${c.from}`) ? '🧱 rempart' : ''].filter(Boolean).join(' et ');
      const fullN = Math.min(c.maxN, c.cap - c.t);
      return h('div', { class: 'cq-box comp' },
        h('b', {}, title),
        h('p', { class: 'hint' }, `Depuis ${cqZName(c.from)}${capTxt}. ${attack ? `En face : ${tv === undefined ? '? soldats (cachés)' : `${tv} soldat${tv > 1 ? 's' : ''}`}${q.owner[c.to] == null ? ', neutre' : ` de ${cqName(q.owner[c.to])}`}${defense ? `, protégé par ${defense}` : ''}.` : ''}`),
        h('div', { class: 'cq-step' },
          h('span', { class: 'cq-step-lb' }, '🪖'),
          h('button', { type: 'button', class: 'btn', onclick: () => setN(c.n - 1), 'aria-label': 'Un soldat de moins' }, '−'),
          h('span', { class: 'cq-n' }, String(c.n)),
          h('button', { type: 'button', class: 'btn', onclick: () => setN(c.n + 1), 'aria-label': 'Un soldat de plus' }, '+')),
        h('div', { class: 'rev-chips' },
          h('button', { type: 'button', class: 'rev-chip', onclick: () => setN(1) }, '1'),
          h('button', { type: 'button', class: 'rev-chip', onclick: () => setN(Math.ceil(fullN / 2)) }, 'Moitié'),
          h('button', { type: 'button', class: 'rev-chip', onclick: () => setN(fullN) }, `Max (${fullN})`)),
        c.maxT > 0 ? h('div', { class: 'cq-step small' },
          h('span', { class: 'cq-step-lb' }, '🪨'),
          h('button', { type: 'button', class: 'btn', onclick: () => setT(c.t - 1), 'aria-label': 'Un trébuchet de moins' }, '−'),
          h('span', { class: 'cq-n' }, String(c.t)),
          h('button', { type: 'button', class: 'btn', onclick: () => setT(c.t + 1), 'aria-label': 'Un trébuchet de plus' }, '+')) : null,
        h('div', { class: 'cq-actions' },
          h('button', { type: 'button', class: 'btn accent', disabled: !okN || null, onclick: () => {
            const mv = { from: c.from, to: c.to, n: c.n, t: c.t }; if (c.sea) mv.sea = true;
            if (c.idx >= 0) st.L.moves[c.idx] = mv; else st.L.moves.push(mv);
            st.comp = null; changed();
          } }, attack ? `Attaquer avec ${c.n}` : `Envoyer ${c.n + c.t}`),
          c.idx >= 0 ? h('button', { type: 'button', class: 'btn ghost', onclick: () => { st.L.moves.splice(c.idx, 1); st.comp = null; changed(); } }, 'Supprimer') : null,
          h('button', { type: 'button', class: 'btn ghost', onclick: () => { st.comp = null; draw(); } }, 'Annuler')));
    }

    function infoBox(z) {
      const q = Q(), M = cqMap(), my = me(), zz = M.zones[z], o = q.owner[z], tv = my.troops[z];
      const reg = M.regions[zz.region];
      const hidden = tv === undefined;
      const tr = (my.treb || {})[z] || 0, bt = (my.boats || {})[z] || 0;
      const nWalls = (q.walls || []).filter(k => k.startsWith(`${z}>`)).length;
      const extras = [q.forts.includes(z) ? '🏰 fort' : '', q.ports.includes(z) ? '⚓ port' : '', (q.fields || []).includes(z) ? '🌾 champ' : '', (q.villages || []).includes(z) ? '🏘️ village' : '', nWalls ? `🧱 ${nWalls} rempart${nWalls > 1 ? 's' : ''}` : '', tr ? `🪨 ${tr}` : '', bt ? `⛵ ${bt}` : '', zz.isl ? '🏝️ île' : ''].filter(Boolean).join(' · ');
      return h('div', { class: 'cq-box' },
        h('div', { class: 'cq-boxhead' }, h('b', {}, zz.name), closeBtn(() => { st.info = null; draw(); })),
        h('p', {}, o == null ? 'Neutre' : o === S.you ? 'À toi' : cqAllyOf(q, o, S.you) ? `À ton allié ${cqName(o)}` : `À ${cqName(o)}`, ' · ', hidden ? 'soldats cachés' : `${tv} soldat${tv > 1 ? 's' : ''}`, h('span', { class: 'hint' }, ` · ${reg.name} (+${reg.bonus * 2}🪙 si complète)`)),
        extras ? h('p', { class: 'hint' }, extras) : null,
        h('div', { class: 'cq-actions' },
          hidden && my.spyLeft > 0 && my.playing ? h('button', { type: 'button', class: 'btn small', onclick: () => act('cq-spy', { zone: z }) }, `🔍 Espionner (${my.spyLeft})`) : null,
          o && o !== S.you ? h('button', { type: 'button', class: 'btn ghost small', onclick: () => chatOpenWith(o) }, `✉️ Écrire à ${cqName(o)}`) : null));
    }

    function tradeBox() {
      const q = Q(), my = me();
      const others = q.players.filter(p => p !== S.you && !q.eliminated.includes(p));
      const portOf = pid => q.ports.some(z => q.owner[z] === pid);
      const mine = q.trades.filter(t => t.includes(S.you)).length;
      const T = (to, op) => act('cq-trade', { to, op });
      return h('div', { class: 'cq-box' },
        h('div', { class: 'cq-boxhead' }, h('b', {}, '🤝 Commerce'), h('span', { class: 'hint' }, `${mine}/${q.maxTrades} routes`), closeBtn(() => { st.trade = false; draw(); })),
        h('p', { class: 'hint' }, `Une route commerciale rapporte +${q.tradeGain} 🪙 par manche à chacun. Il faut un port des deux côtés. Elle est rompue si l'un attaque l'autre.`),
        !my.hasPort ? h('p', { class: 'cq-warn' }, '⚓ Construis d\'abord un port sur une zone au bord de la mer.') : null,
        h('ul', { class: 'cq-trades' }, others.map(pid => {
          const route = q.trades.some(t => t.includes(pid) && t.includes(S.you));
          const inc = (my.offersIn || []).includes(pid), out = (my.offersOut || []).includes(pid);
          let ctl;
          if (route) ctl = [h('span', { class: 'cq-tag ok' }, `✅ +${q.tradeGain}🪙`), h('button', { type: 'button', class: 'btn ghost small', onclick: () => T(pid, 'cancel') }, 'Rompre')];
          else if (inc) ctl = [h('button', { type: 'button', class: 'btn accent small', onclick: () => T(pid, 'accept') }, 'Accepter'), h('button', { type: 'button', class: 'btn ghost small', onclick: () => T(pid, 'refuse') }, 'Refuser')];
          else if (out) ctl = [h('span', { class: 'cq-tag' }, 'En attente…'), h('button', { type: 'button', class: 'btn ghost small', onclick: () => T(pid, 'cancel') }, 'Annuler')];
          else ctl = [h('button', { type: 'button', class: 'btn small', disabled: (!my.hasPort || !portOf(pid)) || null, onclick: () => T(pid, 'offer') }, portOf(pid) ? 'Proposer' : 'Pas de port')];
          return h('li', { class: inc ? 'hot' : '' },
            h('span', { class: 'cq-dot', style: `background:${cqColor(q, pid)}` }),
            h('b', {}, cqName(pid)), inc ? h('small', {}, ' te propose une route') : null,
            h('span', { class: 'cq-trade-ctl' }, ...ctl,
              h('button', { type: 'button', class: 'btn ghost small', 'aria-label': `Message privé à ${cqName(pid)}`, title: 'Message privé', onclick: () => chatOpenWith(pid) }, '✉️')));
        })));
    }

    function orderItems() {
      const q = Q(), M = cqMap(), P = PR(), b = B(), ro = st.L.ready;
      const item = (txt, cost, onEdit, onDel) => h('li', {},
        h('button', { type: 'button', class: 'cq-ord', disabled: ro || !onEdit || null, onclick: onEdit }, txt, cost ? h('small', {}, ` −${cost}🪙`) : null),
        ro ? null : h('button', { type: 'button', class: 'cq-x', 'aria-label': 'Supprimer', onclick: onDel }, '✕'));
      const sel = z => () => { st.sel = z; st.comp = null; st.info = null; st.trade = false; draw(); };
      const out = [];
      for (const z of b.port) out.push(item(`⚓ Port à ${cqZName(z)}`, P.port, sel(z), () => { b.port.splice(b.port.indexOf(z), 1); delete b.bateau[z]; changed(); }));
      for (const z of b.fort) out.push(item(`🏰 Fort à ${cqZName(z)}`, P.fort, sel(z), () => { b.fort.splice(b.fort.indexOf(z), 1); changed(); }));
      for (const z of b.champ || []) out.push(item(`🌾 Champ à ${cqZName(z)}`, P.champ, sel(z), () => { b.champ.splice(b.champ.indexOf(z), 1); changed(); }));
      for (const z of b.village || []) out.push(item(`🏘️ Village à ${cqZName(z)}`, P.village, sel(z), () => { b.village.splice(b.village.indexOf(z), 1); changed(); }));
      for (const r of b.mur) { const n = cqSegs(q, r).length; out.push(item(`🧱 Remparts ${M.regions[r].name} (${n})`, n * P.mur, null, () => { b.mur.splice(b.mur.indexOf(r), 1); changed(); })); }
      for (const [k, ic, nm, pr] of [['soldat', '🪖', 'soldat', P.soldat], ['treb', '🪨', 'trébuchet', P.treb], ['bateau', '⛵', 'bateau', P.bateau]])
        for (const [zz, n] of Object.entries(b[k])) { const z = Number(zz); out.push(item(`${ic} ${n} ${nm}${n > 1 ? 's' : ''} à ${cqZName(z)}`, n * pr, sel(z), () => { delete b[k][z]; changed(); })); }
      st.L.moves.forEach((mv, i) => {
        const attack = q.owner[mv.to] !== S.you;
        out.push(h('li', {},
          h('button', { type: 'button', class: 'cq-ord', disabled: ro || null, onclick: () => { st.sel = mv.from; openComp(mv.from, mv.to, !!mv.sea, i); } },
            `${mv.sea ? '⛵' : attack ? '⚔️' : '➡️'} ${cqZName(mv.from)} → ${cqZName(mv.to)}`, h('b', {}, ` ${mv.n}${mv.t ? ` +🪨${mv.t}` : ''}`)),
          ro ? null : h('button', { type: 'button', class: 'cq-x', 'aria-label': 'Supprimer l\'ordre', onclick: () => { st.L.moves.splice(i, 1); changed(); } }, '✕')));
      });
      return out;
    }

    function update(first) {
      const q = Q(), my = me();
      const rk = `${q.round}`;
      if (!st.L || st.L.key !== rk) {
        const o = my.orders;
        const ob = o && o.buy ? o.buy : emptyBuy();
        st.L = { key: rk, buy: { soldat: { ...ob.soldat }, treb: { ...ob.treb }, fort: [...ob.fort], port: [...ob.port], bateau: { ...ob.bateau }, mur: [...ob.mur], champ: [...(ob.champ || [])], village: [...(ob.village || [])] }, moves: o ? o.moves.map(x => ({ ...x })) : [], ready: !!my.ready };
        st.sel = null; st.comp = null;
      }
      if (st.sel != null && q.owner[st.sel] !== S.you) st.sel = null;
      // nouvelle proposition commerciale : petite notification
      const offers = my.offersIn || [];
      if (st.offersSeen) for (const pid of offers) if (!st.offersSeen.includes(pid)) toast(`🤝 ${cqName(pid)} te propose une route commerciale`);
      st.offersSeen = offers.slice();
      if (!st.fitted && m.svg.clientWidth) {
        st.fitted = true;
        const mine = q.zones.filter(z => q.owner[z] === S.you);
        if (window.innerWidth < 900 && mine.length) phoneView(mine); else if (mine.length) homeView(mine); else m.fit();
      }
      draw();
      const L = my.last;
      if (L && L.round > st.replayed) { st.replayed = L.round; if (!first || L.round === q.round - 1) setTimeout(replay, 300); }
    }
    // PC : vue centrée sur tes zones, avec de la marge autour
    function homeView(ids) {
      const b = cqBounds(ids), v = m.view;
      const cw = m.svg.clientWidth, ch = m.svg.clientHeight;
      v.w = Math.max(b.w + 520, (b.h + 380) * cw / ch);
      v.x = b.x + b.w / 2 - v.w / 2; v.y = b.y + b.h / 2 - (v.w * ch / cw) / 2;
      clamp(); m.apply();
    }
    // téléphone : vue centrée sur des zones, dans le tiers haut (le volet couvre le bas)
    function phoneView(ids) {
      const b = cqBounds(ids), v = m.view;
      const cw = m.svg.clientWidth, ch = m.svg.clientHeight;
      const vh = Math.max(b.h + 260, 520);
      v.w = Math.max(vh * cw / ch, b.w + 120);
      const H = v.w * ch / cw;
      v.x = b.x + b.w / 2 - v.w / 2; v.y = b.y + b.h / 2 - H * 0.34;
      m.apply();
    }
    function destroy() { window.removeEventListener('resize', onResize); clearTimeout(st.replayT); clearTimeout(st.sendT); }
    return { key, el, update, destroy };
  }

  function cqFinal() {
    const F = S.final;
    if (!F || !F.ranking) return [emptyFinal('Aucune conquête jouée.')];
    const out = [];
    const win = F.ranking[0];
    out.push(h('div', { class: 'card stack center-text' },
      h('div', { class: 'big-emoji' }, '👑'),
      F.team
        ? (() => { const mates = F.players.filter(p => F.team[p] === F.winTeam); const mine = mates.includes(S.you);
            return h('h2', { class: 'q-title' }, mine ? 'Ton équipe a conquis la carte !' : `L'équipe ${CQ_TEAMS[F.winTeam]} gagne : ${mates.map(cqName).join(' et ')} !`); })()
        : h('h2', { class: 'q-title' }, win.id === S.you ? 'Tu as conquis la carte !' : `${cqName(win.id)} gagne la conquête !`),
      h('p', { class: 'hint' }, F.team ? `${win.tz} zones sur ${F.zones.length} pour l'équipe après ${F.round} manche${F.round > 1 ? 's' : ''}.` : `${win.zones} zones sur ${F.zones.length} après ${F.round} manche${F.round > 1 ? 's' : ''}.`)));
    const m = cqMapSvg({ active: F.zones, interactive: false });
    m.svg.classList.add('cq-preview', 'final');
    const all = Object.fromEntries(F.zones.map(z => [z, (S.cqMe && S.cqMe.troops && S.cqMe.troops[z]) ?? 0]));
    requestAnimationFrame(() => { m.fit(); cqPaint(m, F, { troops: all }, null); });
    out.push(h('div', { class: 'card stack' }, h('h3', {}, 'La carte finale'), m.svg));
    out.push(h('div', { class: 'card stack' }, h('h3', {}, 'Classement'),
      h('ol', { class: 'pu-rank' }, F.ranking.map((r, i) => h('li', { class: r.id === S.you ? 'me' : '' },
        h('span', { class: 'pu-emo' }, ['🥇', '🥈', '🥉'][i] || (r.zones ? String(i + 1) : '💀')),
        h('span', { class: 'cq-dot', style: `background:${cqColor(F, r.id)}` }),
        h('span', { class: 'rname' }, h('b', {}, cqName(r.id)), r.id === S.you ? ' (toi)' : '', F.team ? h('em', { class: 'cq-team t' + r.team }, CQ_TEAMS[r.team]) : null, h('small', {}, `${r.zones} zone${r.zones > 1 ? 's' : ''} · ${r.troops} soldats`)),
        h('span', { class: 'pu-score' }, F.team ? `+${[3, 1, 0][[...new Set(F.ranking.map(x => x.team))].indexOf(r.team)] || 0}` : `+${[3, 2, 1][i] && (r.zones || i === 0) ? [3, 2, 1][i] : 0}`))))));
    return out;
  }

  // ================== ROULETTE ==================
  const RU_RED = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);
  const RU_WHEEL = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
  const RU_CHIPS = [[1, '#f4f1ea', '#1a2140'], [5, '#c62828', '#fff'], [10, '#1f4fb8', '#fff'], [25, '#1b7a3e', '#fff'], [100, '#1a1a1a', '#fff'], [500, '#6a3fc2', '#fff']];
  const RU_PCOL = ['#e0a100', '#2fa4d9', '#e8578f', '#7bc043', '#f2733a', '#9b6bdf', '#26b5a6', '#d94848'];
  const RU_KIND = { plein: ['Plein', 35, 100], cheval: ['Cheval', 17, 200], transversale: ['Transversale', 11, 300], trio: ['Trio (avec le 0)', 11, 300], carre: ['Carré', 8, 400], sixain: ['Sixain', 5, 600], douzaine: ['Douzaine', 2, 2000], colonne: ['Colonne', 2, 2000], simple: ['Chance simple', 1, 4000] };
  const ruColor = n => n === 0 ? 'vert' : RU_RED.has(n) ? 'rouge' : 'noir';
  const ruFmt = n => `${Math.round(n).toLocaleString('fr-FR')} €`;
  const ruShort = n => n >= 10000 ? `${Math.round(n / 1000)}k` : n >= 1000 ? `${(n / 1000).toFixed(1).replace('.0', '')}k` : String(n);
  // toutes les mises (mêmes règles que le serveur) : clé -> { nums, kind }
  const RU_BETS = (() => {
    const B = {};
    const add = (nums, kind, key) => { B[key || 'n:' + [...nums].sort((a, b) => a - b).join('-')] = { nums, kind }; };
    for (let n = 0; n <= 36; n++) add([n], 'plein');
    for (let n = 1; n <= 33; n++) add([n, n + 3], 'cheval');
    for (let n = 1; n <= 36; n++) if (n % 3) add([n, n + 1], 'cheval');
    for (const n of [1, 2, 3]) add([0, n], 'cheval');
    for (let k = 0; k < 12; k++) add([3 * k + 1, 3 * k + 2, 3 * k + 3], 'transversale');
    add([0, 1, 2], 'trio'); add([0, 2, 3], 'trio');
    for (let n = 1; n <= 32; n++) if (n % 3) add([n, n + 1, n + 3, n + 4], 'carre');
    add([0, 1, 2, 3], 'carre');
    for (let k = 0; k < 11; k++) add([1, 2, 3, 4, 5, 6].map(x => 3 * k + x), 'sixain');
    const R = f => Array.from({ length: 36 }, (_, i) => i + 1).filter(f);
    for (let d = 0; d < 3; d++) add(R(n => n > 12 * d && n <= 12 * (d + 1)), 'douzaine', 'd' + (d + 1));
    for (let c = 0; c < 3; c++) add(R(n => (n - 1) % 3 === c), 'colonne', 'c' + (c + 1));
    add(R(n => RU_RED.has(n)), 'simple', 'rouge'); add(R(n => !RU_RED.has(n)), 'simple', 'noir');
    add(R(n => n % 2 === 0), 'simple', 'pair'); add(R(n => n % 2 === 1), 'simple', 'impair');
    add(R(n => n <= 18), 'simple', 'manque'); add(R(n => n >= 19), 'simple', 'passe');
    return B;
  })();
  const RU_OUT_NAME = { d1: '1re douzaine', d2: '2e douzaine', d3: '3e douzaine', c1: '1re colonne', c2: '2e colonne', c3: '3e colonne', rouge: 'Rouge', noir: 'Noir', pair: 'Pair', impair: 'Impair', manque: 'Manque (1-18)', passe: 'Passe (19-36)' };
  function ruBetName(k) {
    const b = RU_BETS[k]; if (!b) return k;
    if (RU_OUT_NAME[k]) return RU_OUT_NAME[k];
    const kn = RU_KIND[b.kind][0];
    return b.kind === 'plein' ? `Plein ${b.nums[0]}` : `${kn} ${b.nums.join('-')}`;
  }
  const rc = (el, ...kids) => el.replaceChildren(...kids.flat().filter(k => k != null && k !== false));
  const ruPColor = pid => { const ids = S.players.map(p => p.id).sort(); return RU_PCOL[Math.max(0, ids.indexOf(pid)) % RU_PCOL.length]; };

  // --- la roue (SVG) ---
  function ruWheelSvg() {
    const A = 360 / 37, rad = d => (d - 90) * Math.PI / 180;
    const P = (r, d) => [r * Math.cos(rad(d)), r * Math.sin(rad(d))];
    const arc = (r0, r1, d0, d1) => { const [a, b] = P(r1, d0), [c, d] = P(r1, d1), [e, f] = P(r0, d1), [g, k] = P(r0, d0); return `M${a},${b} A${r1},${r1} 0 0 1 ${c},${d} L${e},${f} A${r0},${r0} 0 0 0 ${g},${k}Z`; };
    const defs = sv('defs', {},
      sv('radialGradient', { id: 'ru-wood', cx: '50%', cy: '50%', r: '50%' }, sv('stop', { offset: '80%', 'stop-color': '#6b3a1c' }), sv('stop', { offset: '100%', 'stop-color': '#3d1f0d' })),
      sv('radialGradient', { id: 'ru-cone', cx: '45%', cy: '40%', r: '60%' }, sv('stop', { offset: '0%', 'stop-color': '#f3d98b' }), sv('stop', { offset: '55%', 'stop-color': '#b8862b' }), sv('stop', { offset: '100%', 'stop-color': '#6e4a12' })),
      sv('radialGradient', { id: 'ru-ball', cx: '35%', cy: '35%', r: '65%' }, sv('stop', { offset: '0%', 'stop-color': '#ffffff' }), sv('stop', { offset: '100%', 'stop-color': '#b9bcc6' })));
    const rotor = sv('g', {});
    for (let i = 0; i < 37; i++) {
      const n = RU_WHEEL[i], d0 = i * A - A / 2, d1 = i * A + A / 2;
      rotor.append(sv('path', { d: arc(118, 152, d0, d1), fill: n === 0 ? '#1b7a3e' : RU_RED.has(n) ? '#c62828' : '#1b1b1b', stroke: '#d9b35a', 'stroke-width': 1 }));
      rotor.append(sv('path', { d: arc(98, 118, d0, d1), fill: '#2b1a0e', stroke: '#d9b35a', 'stroke-width': 1.2 }));
      const [tx, ty] = P(140, i * A);
      rotor.append(sv('text', { x: tx, y: ty, transform: `rotate(${i * A} ${tx} ${ty})`, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'ru-wnum', text: String(n) }));
    }
    rotor.append(sv('circle', { r: 98, fill: 'url(#ru-cone)', stroke: '#d9b35a', 'stroke-width': 2 }));
    for (let i = 0; i < 4; i++) rotor.append(sv('rect', { x: -4, y: -78, width: 8, height: 156, rx: 4, fill: '#d9b35a', transform: `rotate(${i * 45})` }));
    rotor.append(sv('circle', { r: 16, fill: '#f3d98b', stroke: '#8a6420', 'stroke-width': 2 }));
    const hi = sv('path', { d: arc(118, 152, -A / 2, A / 2), fill: 'none', stroke: '#fff7c2', 'stroke-width': 4, opacity: 0, class: 'ru-hi' });
    rotor.append(hi);
    const ball = sv('circle', { r: 7, fill: 'url(#ru-ball)', stroke: '#8d909a', 'stroke-width': .8, cx: 0, cy: -166 });
    const svg = sv('svg', { viewBox: '-205 -205 410 410', class: 'ru-wheel', role: 'img', 'aria-label': 'Roue de roulette' }, defs,
      sv('circle', { r: 202, fill: 'url(#ru-wood)' }),
      sv('circle', { r: 182, fill: '#e9dcc0', stroke: '#8a6420', 'stroke-width': 2 }),
      sv('circle', { r: 156, fill: '#3a2512' }),
      ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => sv('rect', { x: -3, y: -176, width: 6, height: 12, rx: 2, fill: '#c9a24a', transform: `rotate(${i * 45 + 22.5})` })),
      rotor, ball);
    let theta = 0;
    function pose(th, beta, rho, hiIdx) {
      theta = th;
      rotor.setAttribute('transform', `rotate(${th.toFixed(2)})`);
      const [bx, by] = P(rho, beta);
      ball.setAttribute('cx', bx.toFixed(2)); ball.setAttribute('cy', by.toFixed(2));
      if (hiIdx == null) hi.setAttribute('opacity', 0);
      else { hi.setAttribute('transform', `rotate(${hiIdx * A})`); hi.setAttribute('opacity', 1); }
    }
    // position à l'instant u (0 → 1) d'un lancer qui finit sur n
    function at(spin, u) {
      const idx = RU_WHEEL.indexOf(spin.n);
      const th0 = (spin.id * 97) % 360;
      const uc = Math.min(1, Math.max(0, u));
      const th = th0 + 360 * 2.2 * (1 - (1 - uc) * (1 - uc));
      const uL = 0.8;
      const thAt = v => th0 + 360 * 2.2 * (1 - (1 - v) * (1 - v));
      const betaL = thAt(uL) + idx * A;
      let beta, rho;
      if (uc < uL) {
        const s = uc / uL;
        beta = betaL + 360 * 8 * (1 - s) * (1 - s);
        if (uc < 0.55) rho = 166;
        else { const q = (uc - 0.55) / (uL - 0.55); rho = 166 - 31 * q + 12 * Math.abs(Math.sin(q * Math.PI * 3)) * (1 - q); beta += 9 * Math.sin(q * Math.PI * 5) * (1 - q); }
      } else { const q = (uc - uL) / (1 - uL); beta = th + idx * A; rho = 135 + 3 * Math.exp(-q * 6) * Math.cos(q * 25); }
      pose(th, beta, rho, uc >= 0.86 ? idx : null);
    }
    function rest(spin) { if (!spin) return pose(0, 0, 166, null); at(spin, 1); }
    return { svg, at, rest };
  }

  // --- le tapis (SVG). Horizontal sur grand écran, vertical sur téléphone.
  function ruTableSvg(vertical, onBet, onHover) {
    const u = 60, hh = 50;
    const W = vertical ? 2 * hh + 3 * u : 14 * u, H = vertical ? 14 * u : 3 * u + 2 * hh;
    // coordonnées logiques : a = colonne de numéros (-1 pour le zéro, 12 pour « 2 à 1 »), b = rangée (0 en haut : 3, 6, 9…)
    const pt = (a, b) => vertical ? [2 * hh + (3 - b) * u, (a + 1) * u] : [(a + 1) * u, b * u];
    const rectAB = (a0, a1, b0, b1) => { const [x0, y0] = pt(a0, b0), [x1, y1] = pt(a1, b1); return [Math.min(x0, x1), Math.min(y0, y1), Math.abs(x1 - x0), Math.abs(y1 - y0)]; };
    const rectOut = (a0, a1, s) => vertical ? [(1 - s) * hh, (a0 + 1) * u, hh, (a1 - a0) * u] : [(a0 + 1) * u, 3 * u + s * hh, (a1 - a0) * u, hh];
    const anchors = {}, cellEls = {};
    const gCells = sv('g', {}), gHot = sv('g', { class: 'ru-hots' }), gChips = sv('g', { class: 'ru-chips', 'pointer-events': 'none' });
    const cell = (k, [x, y, w, hgt], fill, label, opts = {}) => {
      const g = sv('g', { class: 'ru-cell', 'data-k': k });
      g.append(sv('rect', { x, y, width: w, height: hgt, fill, stroke: '#e8f3ea', 'stroke-width': 2 }));
      if (opts.diamond) g.append(sv('path', { d: `M${x + w / 2},${y + hgt / 2 - 13} l${vertical ? 11 : 20},13 l-${vertical ? 11 : 20},13 l-${vertical ? 11 : 20},-13z`, fill: opts.diamond, stroke: '#fff', 'stroke-width': 1.5 }));
      else if (label) {
        const rot = opts.rot ? ` rotate(-90 ${x + w / 2} ${y + hgt / 2})` : '';
        g.append(sv('text', { x: x + w / 2, y: y + hgt / 2, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'ru-tlab' + (opts.small ? ' small' : ''), transform: rot.trim() || null, text: label }));
      }
      g.addEventListener('click', () => onBet(k));
      g.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') onHover(k); }); g.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') onHover(null); });
      gCells.append(g);
      anchors[k] = [x + w / 2, y + hgt / 2];
      cellEls[k] = g;
    };
    // zéro
    cell('n:0', rectAB(-1, 0, 0, 3), '#1b7a3e', '0');
    for (let n = 1; n <= 36; n++) {
      const c = Math.floor((n - 1) / 3), r = 2 - (n - 1) % 3;
      cell('n:' + n, rectAB(c, c + 1, r, r + 1), RU_RED.has(n) ? '#c62828' : '#1b1b1b', String(n));
    }
    for (let c = 0; c < 3; c++) cell('c' + (c + 1), rectAB(12, 13, 2 - c, 3 - c), 'transparent', '2 à 1', { small: true, rot: !vertical });
    [['d1', 0, 4, '1re 12'], ['d2', 4, 8, '2e 12'], ['d3', 8, 12, '3e 12']].forEach(([k, a0, a1, l]) => cell(k, rectOut(a0, a1, 0), 'transparent', l, { rot: vertical }));
    [['manque', '1-18'], ['pair', 'PAIR'], ['rouge', null, '#c62828'], ['noir', null, '#1b1b1b'], ['impair', 'IMPAIR'], ['passe', '19-36']].forEach(([k, l, dia], i) =>
      cell(k, rectOut(2 * i, 2 * i + 2, 1), 'transparent', l, { diamond: dia, rot: vertical, small: true }));
    // points de mise sur les lignes : chevaux, carrés, transversales, sixains, mises avec le zéro
    const hot = (k, a, b) => {
      if (!RU_BETS[k]) return;
      const [x, y] = pt(a, b);
      const c = sv('circle', { cx: x, cy: y, r: 13, class: 'ru-hot', 'data-k': k });
      c.addEventListener('click', e => { e.stopPropagation(); onBet(k); });
      c.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') onHover(k); }); c.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') onHover(null); });
      gHot.append(c); anchors[k] = [x, y];
    };
    const key = nums => 'n:' + [...nums].sort((a, b) => a - b).join('-');
    for (let n = 1; n <= 36; n++) {
      const c = Math.floor((n - 1) / 3), r = 2 - (n - 1) % 3;
      if (n <= 33) hot(key([n, n + 3]), c + 1, r + 0.5);
      if (n % 3) hot(key([n, n + 1]), c + 0.5, r);
      if (n % 3 && n <= 32) hot(key([n, n + 1, n + 3, n + 4]), c + 1, r);
      if (n % 3 === 1) { hot(key([n, n + 1, n + 2]), c + 0.5, 3); if (n <= 31) hot(key([n, n + 1, n + 2, n + 3, n + 4, n + 5]), c + 1, 3); }
    }
    hot(key([0, 1]), 0, 2.5); hot(key([0, 2]), 0, 1.5); hot(key([0, 3]), 0, 0.5);
    hot(key([0, 1, 2]), 0, 2); hot(key([0, 2, 3]), 0, 1); hot(key([0, 1, 2, 3]), 0, 3);
    const svg = sv('svg', { viewBox: `-4 -4 ${W + 8} ${H + 8}`, class: 'ru-table' + (vertical ? ' vert' : ''), role: 'group', 'aria-label': 'Tapis de roulette' },
      sv('rect', { x: -4, y: -4, width: W + 8, height: H + 8, rx: 10, fill: '#0f6b3a' }), gCells, gHot, gChips);
    // jetons de tout le monde
    function chips(all, myId) {
      gChips.replaceChildren();
      const byKey = {};
      for (const [pid, bets] of Object.entries(all)) for (const b of bets) (byKey[b.k] = byKey[b.k] || []).push([pid, b.a]);
      for (const [k, list] of Object.entries(byKey)) {
        const [x, y] = anchors[k] || [0, 0];
        list.sort((p, q) => (p[0] === myId) - (q[0] === myId));
        list.forEach(([pid, a], i) => {
          const dx = i * 5, dy = -i * 5, col = ruPColor(pid);
          const g = sv('g', { transform: `translate(${x + dx} ${y + dy})` },
            sv('circle', { r: 15, fill: col, stroke: '#fff', 'stroke-width': 2 }),
            sv('circle', { r: 10.5, fill: 'none', stroke: 'rgba(255,255,255,.75)', 'stroke-width': 1.6, 'stroke-dasharray': '3 3' }),
            sv('text', { 'text-anchor': 'middle', 'dominant-baseline': 'central', y: .5, class: 'ru-cnum', text: ruShort(a) }));
          if (pid === myId) g.classList.add('mine');
          gChips.append(g);
        });
      }
    }
    function mark(nums, cls) { for (const [k, el] of Object.entries(cellEls)) { const b = RU_BETS[k]; el.classList.toggle(cls, !!nums && b.kind === 'plein' && nums.includes(b.nums[0])); } }
    return { svg, chips, mark };
  }

  function ruLobby(isHost) {
    const R = S.ru || {};
    const set = R.set || { timer: 25 };
    const chip = (on, label, onclick) => h('button', { type: 'button', class: 'rev-chip' + (on ? ' on' : ''), disabled: !isHost || null, onclick }, label);
    const rows = [['Plein', '1 numéro', '35 contre 1', 100], ['Cheval', '2 numéros', '17 contre 1', 200], ['Transversale', '3 numéros', '11 contre 1', 300], ['Carré', '4 numéros', '8 contre 1', 400], ['Sixain', '6 numéros', '5 contre 1', 600], ['Douzaine, colonne', '12 numéros', '2 contre 1', 2000], ['Rouge/noir, pair/impair, manque/passe', '18 numéros', '1 contre 1', 4000]];
    return h('div', { class: 'card stack' },
      h('h3', {}, '🎰 La table'),
      h('p', {}, `Roulette européenne (un seul zéro). Chaque joueur reçoit ${ruFmt(1000)} de jetons fictifs. Pas de manches : la roue tourne en continu, jusqu'à ce que l'hôte arrête la partie. Le plus riche gagne.`),
      h('div', { class: 'stack' }, h('span', { class: 'label' }, 'Temps pour miser'),
        h('div', { class: 'rev-chips' }, [15, 25, 40, 60].map(n => chip(set.timer === n, `${n} s`, () => act('settings', { ru: { timer: n } }))))),
      !isHost ? h('p', { class: 'hint' }, 'L\'hôte choisit les réglages.') : null,
      h('details', { class: 'cn-rules' }, h('summary', {}, 'Les mises et les gains'),
        h('table', { class: 'ru-pay' }, h('thead', {}, h('tr', {}, h('th', {}, 'Mise'), h('th', {}, 'Couvre'), h('th', {}, 'Paie'), h('th', {}, 'Maximum'))),
          h('tbody', {}, rows.map(r => h('tr', {}, h('td', {}, r[0]), h('td', {}, r[1]), h('td', {}, r[2]), h('td', {}, ruFmt(r[3])))))),
        h('ul', {},
          h('li', {}, 'Pose tes jetons sur un numéro, ou sur une ligne ou un coin entre les numéros pour couvrir plusieurs numéros (cheval, carré, transversale, sixain).'),
          h('li', {}, 'Le chrono démarre à la première mise. Quand tout le monde a validé, la bille est lancée tout de suite.'),
          h('li', {}, '« La partage » : si le 0 sort, les mises sur les chances simples (rouge, noir, pair…) rendent la moitié.'),
          h('li', {}, 'Mise minimum : 1 €. Si tu n\'as plus d\'argent, tu regardes les autres jouer.'))));
  }

  function buildRu(key) {
    const st = { bets: {}, undo: [], chip: 10, spinId: null, sendT: null, raf: null, overlayFor: null, ready: false, vert: null, hover: null, lastBets: null, betKey: null };
    const wheel = ruWheelSvg();
    const wheelBox = h('div', { class: 'ru-wheelbox' }, wheel.svg);
    const status = h('div', { class: 'ru-status' });
    const hist = h('div', { class: 'ru-hist', 'aria-label': 'Derniers numéros' });
    const tableBox = h('div', { class: 'ru-tablebox' });
    const hoverLab = h('div', { class: 'ru-hover', 'aria-live': 'polite' });
    const rack = h('div', { class: 'ru-rack' });
    const tools = h('div', { class: 'ru-tools' });
    const players = h('div', { class: 'ru-players' });
    const feed = h('div', { class: 'ru-feed' });
    const overlay = h('div', { class: 'ru-overlay', hidden: true });
    const ovWheel = h('div', { class: 'ru-ovwheel' });
    const ovText = h('div', { class: 'ru-ovtext' });
    overlay.append(h('div', { class: 'ru-ovcard' }, ovWheel, ovText, h('button', { type: 'button', class: 'btn ghost small ru-ovclose', onclick: () => { overlay.hidden = true; st.overlayFor = 'closed:' + (st.spinId || ''); placeWheel(); } }, 'Fermer')));
    const side = h('div', { class: 'ru-side' }, wheelBox, hist, players, feed);
    const main = h('div', { class: 'ru-main' }, status, tableBox, h('div', { class: 'ru-dock' }, hoverLab, rack, tools));
    const el = h('div', { class: 'ru-game' }, h('div', { class: 'ru-layout' }, side, main), overlay);
    let table = null;

    const R = () => S.ru;
    const myBank = () => { const b = R().bank[S.you]; return b === undefined ? R().start : b; };
    const myStake = () => Object.values(st.bets).reduce((a, b) => a + b, 0);
    const list = () => Object.entries(st.bets).filter(([, a]) => a > 0).map(([k, a]) => ({ k, a }));
    function send(ready) {
      clearTimeout(st.sendT);
      const body = { token: ctx.token, bets: list() };
      if (ready !== undefined) body.ready = ready;
      const go = () => api(`/rooms/${ctx.code}/ru-bet`, body).catch(err => toast(err.message));
      if (ready !== undefined) go(); else st.sendT = setTimeout(go, 180);
    }
    function canBet() { return R().stage === 'bet' && (myBank() > 0); }
    function addBet(k, amount) {
      if (!canBet()) { if (R().stage !== 'bet') toast('Rien ne va plus ! Attends le prochain tour.'); return false; }
      const kind = RU_BETS[k].kind, max = RU_KIND[kind][2];
      const free = myBank() - myStake();
      const a = Math.min(amount, free, max - (st.bets[k] || 0));
      if (a < 1) { toast(free < 1 ? 'Tu as tout misé.' : `Maximum ${ruFmt(max)} sur ${ruBetName(k).toLowerCase()}.`); return false; }
      st.bets[k] = (st.bets[k] || 0) + a; st.undo.push([k, a]);
      return true;
    }
    function changed() { st.ready = false; send(false); draw(); }
    function onBet(k) {
      if (!addBet(k, st.chip)) return;
      if (!st.hover) hoverLab.textContent = `${ruBetName(k)} · paie ${RU_KIND[RU_BETS[k].kind][1]} contre 1 · ta mise : ${ruFmt(st.bets[k])}`;
      changed();
    }
    function onHover(k) {
      st.hover = k;
      if (table) table.mark(k ? RU_BETS[k].nums : null, 'hl');
      hoverLab.textContent = k ? `${ruBetName(k)} · paie ${RU_KIND[RU_BETS[k].kind][1]} contre 1${st.bets[k] ? ` · ta mise : ${ruFmt(st.bets[k])}` : ''}` : '';
    }
    function buildTable() {
      const v = window.innerWidth < 760;
      if (table && st.vert === v) return;
      st.vert = v;
      table = ruTableSvg(v, onBet, onHover);
      rc(tableBox, table.svg);
    }
    const onResize = () => { if (document.contains(el)) { buildTable(); draw(); } };
    window.addEventListener('resize', onResize);

    // la roue va dans la grande fenêtre pendant le lancer
    function placeWheel() {
      const target = overlay.hidden ? wheelBox : ovWheel;
      if (wheel.svg.parentNode !== target) target.append(wheel.svg);
    }
    function animate() {
      cancelAnimationFrame(st.raf);
      const r = R();
      const sp = r.spin;
      if (!sp) return; // entre deux tours, la roue reste sur le dernier numéro
      const off = clockOffset || 0;
      const tick = () => {
        const u = (Date.now() + off - sp.at) / sp.dur;
        wheel.at(sp, u);
        if (u < 1) st.raf = requestAnimationFrame(tick);
      };
      tick();
    }
    function ovContent() {
      const r = R(), sp = r.spin;
      const done = r.result && r.result.id === sp.id;
      if (!done) { rc(ovText, h('p', { class: 'ru-rvnp' }, 'Rien ne va plus…'), h('p', { class: 'hint' }, `${ruFmt(myStake() || ((r.bets[S.you] || []).reduce((a, b) => a + b.a, 0)))} sur la table`)); return; }
      const n = r.result.n, w = r.result.wins[S.you];
      const desc = n === 0 ? 'Zéro' : `${ruColor(n)[0].toUpperCase() + ruColor(n).slice(1)} · ${n % 2 ? 'Impair' : 'Pair'} · ${n <= 18 ? 'Manque' : 'Passe'}`;
      rc(ovText, 
        h('div', { class: 'ru-big ' + ruColor(n) }, String(n)),
        h('p', { class: 'ru-desc' }, desc),
        w ? h('p', { class: 'ru-net ' + (w.net > 0 ? 'win' : w.net < 0 ? 'lose' : '') }, w.net > 0 ? `Tu gagnes ${ruFmt(w.net)} !` : w.net < 0 ? `Perdu : ${ruFmt(-w.net)}` : 'Tu récupères ta mise') : h('p', { class: 'hint' }, 'Tu n\'avais rien misé.'),
        w && w.lines.length ? h('p', { class: 'hint' }, w.lines.map(l => `${ruBetName(l.k)} : ${l.half ? 'moitié rendue' : '+' + ruFmt(l.ret - l.a)}`).join(' · ')) : null);
    }

    function draw() {
      const r = R();
      buildTable();
      const myId = S.you;
      // mises affichées : les miennes en local pendant le tour de mise, celles du serveur sinon
      const all = { ...r.bets };
      if (r.stage === 'bet') all[myId] = list();
      else if (!all[myId] && r.stage === 'res') delete all[myId];
      table.chips(r.stage === 'res' && r.result ? Object.fromEntries(Object.entries(r.result.wins).map(([pid, w]) => [pid, w.lines.map(l => ({ k: l.k, a: l.ret }))])) : all, myId);
      table.mark(r.stage === 'res' && r.result ? [r.result.n] : st.hover ? RU_BETS[st.hover].nums : null, r.stage === 'res' ? 'win' : 'hl');
      if (r.stage !== 'res') table.mark(null, 'win');
      // statut
      const bank = myBank(), stake = r.stage === 'bet' ? myStake() : (r.bets[myId] || []).reduce((a, b) => a + b.a, 0);
      const free = r.stage === 'bet' ? bank - stake : bank;
      const anyBet = Object.values(all).some(b => b && b.length);
      const msg = r.stage === 'bet' ? (bank <= 0 && !stake ? '💸 Tu es ruiné·e : tu regardes les autres jouer.' : anyBet ? 'Faites vos jeux !' : 'Faites vos jeux ! Le chrono démarre à la première mise.')
        : r.stage === 'spin' ? 'Rien ne va plus…' : r.result ? `Le ${r.result.n} ${ruColor(r.result.n)} !` : '';
      rc(status, 
        h('div', { class: 'ru-money' }, h('span', {}, 'Ton argent'), h('b', {}, ruFmt(free)), stake ? h('small', {}, ` + ${ruFmt(stake)} sur la table`) : null),
        h('div', { class: 'ru-msg' }, h('b', {}, msg), r.endsAt && r.stage === 'bet' ? h('span', { class: 'timer', 'data-ends': String(r.endsAt) }, '⏱') : null));
      // historique
      rc(hist, ...(r.history.length ? r.history.slice(0, 14).map((n, i) => h('span', { class: 'ru-hn ' + ruColor(n) + (i === 0 ? ' last' : '') }, String(n))) : [h('span', { class: 'hint' }, 'Aucun numéro sorti pour l\'instant')]));
      // jetons
      rc(rack, ...RU_CHIPS.map(([v, bg, fg]) => h('button', { type: 'button', class: 'ru-chip' + (st.chip === v ? ' on' : ''), style: `--bg:${bg};--fg:${fg}`, 'aria-pressed': st.chip === v ? 'true' : 'false', 'aria-label': `Jeton de ${v} €`, onclick: () => { st.chip = v; draw(); } }, ruShort(v))));
      const isBet = r.stage === 'bet' && bank > 0;
      const last = st.lastBets;
      const readyN = (r.readyIds || []).length;
      rc(tools, 
        h('button', { type: 'button', class: 'btn ghost small', disabled: !isBet || !st.undo.length || null, onclick: () => { const [k, a] = st.undo.pop(); st.bets[k] -= a; if (st.bets[k] <= 0) delete st.bets[k]; changed(); } }, h('span', {}, '↶'), h('span', { class: 'lb' }, ' Annuler')),
        h('button', { type: 'button', class: 'btn ghost small', disabled: !isBet || !stake || null, onclick: () => { st.bets = {}; st.undo = []; changed(); } }, h('span', {}, '🗑'), h('span', { class: 'lb' }, ' Effacer')),
        h('button', { type: 'button', class: 'btn ghost small', disabled: !isBet || !stake || null, onclick: () => { let ok = false; for (const [k, a] of Object.entries({ ...st.bets })) ok = addBet(k, a) || ok; if (ok) changed(); } }, h('span', {}, '×2'), h('span', { class: 'lb' }, ' Doubler')),
        h('button', { type: 'button', class: 'btn ghost small', disabled: !isBet || stake > 0 || !last || !last.length || null, onclick: () => { let ok = false; for (const b of last) ok = addBet(b.k, b.a) || ok; if (ok) changed(); } }, h('span', {}, '↻'), h('span', { class: 'lb' }, ' Rejouer')),
        r.stage === 'bet' && stake ? h('button', { type: 'button', class: 'btn accent ru-go', onclick: () => { st.ready = !st.ready; send(st.ready); draw(); } }, st.ready ? `✓ Prêt · ${readyN} prêt${readyN > 1 ? 's' : ''}` : '✅ J\'ai misé') : null,
        S.hostId === myId && r.stage === 'bet' && anyBet ? h('button', { type: 'button', class: 'btn ghost small', onclick: () => act('close') }, h('span', {}, '🎲'), h('span', { class: 'lb' }, ' Lancer la bille')) : null);
      // joueurs
      const rows = S.players.map(p => ({ p, bank: r.bank[p.id] === undefined ? r.start : r.bank[p.id], stake: (all[p.id] || []).reduce((a, b) => a + b.a, 0) }))
        .sort((a, b) => b.bank - a.bank);
      rc(players, h('h3', {}, 'Les joueurs'), h('ol', { class: 'ru-plist' }, rows.map(({ p, bank: b, stake: s }) => {
        const w = r.stage === 'res' && r.result ? r.result.wins[p.id] : null;
        return h('li', { class: p.id === myId ? 'me' : '' },
          h('i', { style: `background:${ruPColor(p.id)}` }),
          h('b', {}, p.id === myId ? 'Toi' : p.name),
          h('span', { class: 'ru-pb' }, ruFmt(b)),
          w ? h('small', { class: w.net > 0 ? 'win' : w.net < 0 ? 'lose' : '' }, w.net > 0 ? `+${ruFmt(w.net)}` : w.net < 0 ? `−${ruFmt(-w.net)}` : '±0') : s ? h('small', {}, `${ruFmt(s)} misés`) : b <= 0 ? h('small', {}, '💸') : null,
          (r.readyIds || []).includes(p.id) ? h('em', {}, '✓') : null);
      })));
      // fil des gains du dernier tour
      feed.hidden = !r.result;
      if (r.result) {
        const wins = Object.entries(r.result.wins).filter(([, w]) => w.net > 0).sort((a, b) => b[1].net - a[1].net);
        rc(feed, h('h3', {}, `Dernier tour : le ${r.result.n}`), wins.length
          ? h('ul', {}, wins.map(([pid, w]) => h('li', {}, `${pid === myId ? 'Tu gagnes' : cqName(pid) + ' gagne'} ${ruFmt(w.net)}`)))
          : h('p', { class: 'hint' }, 'Personne n\'a gagné. La banque encaisse.'));
      }
      // grande roue pendant le lancer
      if ((r.stage === 'spin' || r.stage === 'res') && r.spin) {
        if (st.overlayFor !== 'closed:' + r.spin.id && (r.stage === 'spin' || st.overlayFor === r.spin.id)) { overlay.hidden = false; st.overlayFor = r.spin.id; }
        if (!overlay.hidden) ovContent();
      } else { overlay.hidden = true; }
      placeWheel();
    }

    function update() {
      const r = R();
      // nouveau tour de mise : on repart de zéro (en gardant de quoi rejouer)
      const bk = `${r.spins}:${r.stage === 'bet'}`;
      if (st.betKey !== bk) {
        if (r.stage === 'bet') { st.bets = Object.fromEntries((r.bets[S.you] || []).map(b => [b.k, b.a])); st.undo = []; st.ready = (r.readyIds || []).includes(S.you); }
        st.betKey = bk;
      }
      const sid = r.spin ? r.spin.id : null;
      if (sid !== st.spinId) {
        // la bille part : on retient les mises pour « Rejouer »
        if (r.stage === 'spin' && (r.bets[S.you] || []).length) st.lastBets = r.bets[S.you].map(x => ({ ...x }));
        st.spinId = sid; animate();
      }
      draw();
    }
    function destroy() { window.removeEventListener('resize', onResize); cancelAnimationFrame(st.raf); clearTimeout(st.sendT); }
    return { key, el, update, destroy };
  }

  function ruFinal() {
    const F = S.final;
    if (!F || !F.ranking) return [emptyFinal('Aucun tour de roue joué.')];
    const win = F.ranking[0];
    return [
      h('div', { class: 'card stack center-text' },
        h('div', { class: 'big-emoji' }, '🎰'),
        h('h2', { class: 'q-title' }, win.id === S.you ? 'Tu fais sauter la banque !' : `${cqName(win.id)} repart le plus riche !`),
        h('p', { class: 'hint' }, `${ruFmt(win.bank)} après ${F.spins} tour${F.spins > 1 ? 's' : ''} de roue (départ : ${ruFmt(F.start)}).`)),
      h('div', { class: 'card stack' }, h('h3', {}, 'Classement'),
        h('ol', { class: 'pu-rank' }, F.ranking.map((r, i) => h('li', { class: r.id === S.you ? 'me' : '' },
          h('span', { class: 'pu-emo' }, ['🥇', '🥈', '🥉'][i] || (r.bank > 0 ? String(i + 1) : '💸')),
          h('span', { class: 'rname' }, h('b', {}, cqName(r.id)), r.id === S.you ? ' (toi)' : '', h('small', {}, `${r.bank >= F.start ? '+' : '−'}${ruFmt(Math.abs(r.bank - F.start))}${r.best ? ` · plus gros gain : ${ruFmt(r.best)}` : ''}`)),
          h('span', { class: 'ru-fscore' }, ruFmt(r.bank)))))),
    ];
  }

  // ================== BLACKJACK ==================
  const BJ_CHIPS = [[5, '#c62828', '#fff'], [10, '#1f4fb8', '#fff'], [25, '#1b7a3e', '#fff'], [100, '#1a1a1a', '#fff'], [500, '#6a3fc2', '#fff']];
  const bjFmt = n => `${(Math.round(n * 10) / 10).toLocaleString('fr-FR')} €`;
  const bjRes = { bj: ['Blackjack !', 'win'], win: ['Gagné', 'win'], push: ['Égalité', 'push'], lose: ['Perdu', 'lose'], bust: ['Sauté', 'lose'] };
  const bjTot = x => x.bj ? 'BJ' : x.soft && x.t < 21 ? `${x.t - 10}/${x.t}` : String(x.t);
  function bjCard(c, opts = {}) {
    if (c === '??') return h('div', { class: 'bj-card back' + (opts.anim ? ' deal' : ''), style: opts.delay ? `--d:${opts.delay}s` : null, 'aria-label': 'Carte cachée' });
    const s = c.slice(-1), r = c.slice(0, -1), red = s === '♥' || s === '♦';
    const name = { A: 'As', J: 'Valet', Q: 'Dame', K: 'Roi' }[r] || r;
    const suit = { '♠': 'pique', '♥': 'cœur', '♦': 'carreau', '♣': 'trèfle' }[s];
    const R = { J: 'V', Q: 'D', K: 'R' }[r] || r;
    return h('div', { class: 'bj-card' + (red ? ' red' : '') + (opts.anim ? ' deal' : '') + (opts.flip ? ' flip' : ''), style: opts.delay ? `--d:${opts.delay}s` : null, role: 'img', 'aria-label': `${name} de ${suit}` },
      h('span', { class: 'cr' }, R, h('i', {}, s)), h('span', { class: 'cs' }, ['V', 'D', 'R'].includes(R) ? R : s), h('span', { class: 'cr b' }, R, h('i', {}, s)));
  }

  function bjLobby(isHost) {
    const B = S.bj || {};
    const set = B.set || { timer: 20 };
    const chip = (on, label, onclick) => h('button', { type: 'button', class: 'rev-chip' + (on ? ' on' : ''), disabled: !isHost || null, onclick }, label);
    return h('div', { class: 'card stack' },
      h('h3', {}, '🃏 La table'),
      h('p', {}, `Chaque joueur reçoit 1 000 € de jetons fictifs et joue contre la banque. Mise de 5 € à 500 € par main. Pas de manches : les mains s'enchaînent jusqu'à ce que l'hôte arrête. Le plus riche gagne.`),
      h('div', { class: 'stack' }, h('span', { class: 'label' }, 'Temps pour miser'),
        h('div', { class: 'rev-chips' }, [10, 20, 30].map(n => chip(set.timer === n, `${n} s`, () => act('settings', { bj: { timer: n } }))))),
      !isHost ? h('p', { class: 'hint' }, 'L\'hôte choisit les réglages.') : null,
      h('details', { class: 'cn-rules' }, h('summary', {}, 'Les règles du casino'),
        h('ul', {},
          h('li', {}, 'Sabot de 6 jeux de 52 cartes, remélangé à la carte de coupe (environ 75 %).'),
          h('li', {}, 'But : battre la banque en s\'approchant de 21 sans dépasser. Les figures valent 10, l\'as vaut 1 ou 11.'),
          h('li', {}, 'Blackjack (as + 10 avec les deux premières cartes) : payé 3 pour 2. Une main gagnée est payée 1 pour 1. Égalité : mise rendue.'),
          h('li', {}, 'La banque tire jusqu\'à 16 et reste sur tous les 17. Elle regarde sa carte cachée quand elle montre un as ou un 10 : si elle a blackjack, le tour s\'arrête tout de suite.'),
          h('li', {}, 'Doubler : sur tes deux premières cartes (aussi après une séparation), tu doubles ta mise et tu reçois une seule carte.'),
          h('li', {}, 'Séparer : deux cartes de même valeur deviennent deux mains (jusqu\'à 4). Les as séparés reçoivent une seule carte chacun, et un as + 10 après séparation vaut 21, pas blackjack.'),
          h('li', {}, 'Assurance : quand la banque montre un as, tu peux miser la moitié de ta mise. Elle paie 2 pour 1 si la banque a blackjack.'),
          h('li', {}, 'Tu as 25 secondes pour jouer ta main, sinon tu restes.'))));
  }

  function buildBj(key) {
    const st = { bet: 0, sendT: null, ready: false, seen: new Set(), round: null, wasHidden: true, betKey: null };
    const felt = h('div', { class: 'bj-felt' });
    const controls = h('div', { class: 'bj-controls' });
    const side = h('div', { class: 'bj-side' });
    const el = h('div', { class: 'bj-game' }, h('div', { class: 'bj-layout' }, h('div', { class: 'bj-mainc' }, felt, controls), side));
    const B = () => S.bj;
    const myBank = () => { const b = B().bank[S.you]; return b === undefined ? B().start : b; };
    const rc = (node, ...kids) => node.replaceChildren(...kids.flat().filter(k => k != null && k !== false));
    function sendBet(ready) {
      clearTimeout(st.sendT);
      const body = { token: ctx.token, amount: st.bet };
      if (ready !== undefined) body.ready = ready;
      const go = () => api(`/rooms/${ctx.code}/bj-bet`, body).catch(err => toast(err.message));
      if (ready !== undefined) go(); else st.sendT = setTimeout(go, 200);
    }
    const move = m => api(`/rooms/${ctx.code}/bj-act`, { token: ctx.token, move: m }).catch(err => toast(err.message));
    const insure = take => api(`/rooms/${ctx.code}/bj-ins`, { token: ctx.token, take }).catch(err => toast(err.message));

    // ordre de distribution des deux premières cartes (pour décaler l'animation)
    function dealDelay(b, who, idx) {
      const n = b.seats.length;
      if (who === 'dealer') return idx === 0 ? n : idx === 1 ? 2 * n + 1 : 0;
      const si = b.seats.indexOf(who);
      return idx === 0 ? si : idx === 1 ? n + 1 + si : 0;
    }
    function cards(b, who, hi, list) {
      return list.map((c, i) => {
        const k = `${b.round}:${who}:${hi}:${i}`;
        const isNew = !st.seen.has(k) && b.stage !== 'end';
        st.seen.add(k);
        const flip = who === 'dealer' && i === 1 && c !== '??' && st.wasHidden;
        const first = b.stage === 'deal' && hi === 0 && i < 2;
        return bjCard(c, { anim: isNew && c !== '??' ? true : isNew, delay: isNew && first ? dealDelay(b, who, i) * 0.65 : 0, flip });
      });
    }
    function draw() {
      const b = B(), me = S.you;
      if (b.round !== st.round) { st.round = b.round; st.seen = new Set([...st.seen].filter(k => k.startsWith(b.round + ':'))); }
      // la banque
      const d = b.dealer;
      const dealerCards = cards(b, 'dealer', 0, d.cards);
      if (!d.hidden) st.wasHidden = false; else st.wasHidden = true;
      const dealerTot = d.cards.length ? h('span', { class: 'bj-tot' + (d.t > 21 ? ' bust' : '') + (d.bj ? ' bj' : '') }, d.bj ? 'Blackjack' : d.t > 21 ? `${d.t} · sauté` : bjTot(d)) : null;
      const shoe = b.shoe || { left: 312, total: 312 };
      const seatsEls = b.seats.map(pid => {
        const hands = b.hands[pid] || [], res = b.results && b.results[pid];
        const turn = b.turn && b.turn.pid === pid;
        const p = S.players.find(x => x.id === pid);
        return h('div', { class: 'bj-seat' + (pid === me ? ' me' : '') + (turn ? ' turn' : '') },
          h('div', { class: 'bj-hands' }, hands.map((hd, hi) => h('div', { class: 'bj-hand' + (turn && b.turn.h === hi ? ' active' : '') + (hd.result ? ' r-' + bjRes[hd.result][1] : '') },
            h('div', { class: 'bj-cards' }, cards(b, pid, hi, hd.cards)),
            h('div', { class: 'bj-under' },
              h('span', { class: 'bj-chipbet' }, bjFmt(hd.bet), hd.doubled ? ' ×2' : ''),
              h('span', { class: 'bj-tot' + (hd.t > 21 ? ' bust' : '') + (hd.bj ? ' bj' : '') }, hd.bj ? 'BJ' : hd.t > 21 ? `${hd.t} 💥` : bjTot(hd)),
              hd.result ? h('span', { class: 'bj-rb ' + bjRes[hd.result][1] }, bjRes[hd.result][0]) : null)))),
          h('div', { class: 'bj-name' }, h('b', {}, pid === me ? 'Toi' : (p ? p.name : '?')), h('small', {}, bjFmt(b.bank[pid] ?? b.start)),
            b.ins && b.ins[pid] ? h('small', { class: 'bj-ins' }, `🛡️ ${bjFmt(b.ins[pid])}`) : null,
            res ? h('small', { class: res.net > 0 ? 'win' : res.net < 0 ? 'lose' : '' }, res.net > 0 ? `+${bjFmt(res.net)}` : res.net < 0 ? `−${bjFmt(-res.net)}` : '±0') : null));
      });
      // joueurs qui misent (pendant le tour de mise)
      const betting = b.stage === 'bet' ? S.players.filter(p => (b.bets[p.id] || 0) > 0 || p.id === me) : [];
      rc(felt,
        h('div', { class: 'bj-top' },
          h('div', { class: 'bj-dealer' }, h('span', { class: 'bj-dlab' }, 'Banque'), h('div', { class: 'bj-cards' }, dealerCards), dealerTot),
          h('div', { class: 'bj-shoe', title: `${shoe.left} cartes dans le sabot` }, h('span', {}, 'Sabot'), h('i', { style: `--p:${Math.round(shoe.left / shoe.total * 100)}%` }), h('small', {}, `${shoe.left}`))),
        h('div', { class: 'bj-print' }, h('b', {}, 'LE BLACKJACK PAIE 3 POUR 2'), h('span', {}, 'La banque tire à 16 et reste à 17 · Assurance paie 2 pour 1')),
        shoe.shuffled && b.stage === 'deal' ? h('div', { class: 'bj-shuffle' }, '🔀 Nouveau sabot mélangé') : null,
        b.seats.length && b.stage !== 'bet' ? h('div', { class: 'bj-seats' }, seatsEls)
          : h('div', { class: 'bj-seats betting' }, betting.map(p => h('div', { class: 'bj-seat' + (p.id === me ? ' me' : '') },
              h('div', { class: 'bj-spot' }, (p.id === me ? st.bet : b.bets[p.id]) ? h('span', { class: 'bj-chipbig' }, bjFmt(p.id === me ? st.bet : b.bets[p.id])) : h('span', { class: 'hint' }, 'mise ?')),
              h('div', { class: 'bj-name' }, h('b', {}, p.id === me ? 'Toi' : p.name), (b.readyIds || []).includes(p.id) ? h('em', {}, '✓') : null)))));
      // commandes
      const bank = myBank();
      const timer = b.endsAt ? h('span', { class: 'timer', 'data-ends': String(b.endsAt) }, '⏱') : null;
      const host = S.hostId === me;
      let ctl = [];
      if (b.stage === 'bet') {
        if (bank < S.bj.min && !st.bet) ctl = [h('p', { class: 'bj-msg' }, '💸 Tu n\'as plus assez pour miser. Tu regardes la table.')];
        else {
          const add = v => { st.bet = Math.min(st.bet + v, Math.min(bank, S.bj.max)); st.ready = false; sendBet(false); draw(); };
          const last = (b.lastBet || {})[me];
          ctl = [
            h('div', { class: 'bj-msg' }, h('b', {}, st.bet ? `Ta mise : ${bjFmt(st.bet)}` : 'Faites vos jeux'), h('small', {}, ` · ${bjFmt(bank - st.bet)} restants`), timer),
            h('div', { class: 'ru-rack' }, BJ_CHIPS.map(([v, bg, fg]) => h('button', { type: 'button', class: 'ru-chip', style: `--bg:${bg};--fg:${fg}`, disabled: (st.bet + v > Math.min(bank, S.bj.max) && st.bet >= Math.min(bank, S.bj.max)) || null, 'aria-label': `Ajouter ${v} €`, onclick: () => add(v) }, String(v)))),
            h('div', { class: 'ru-tools' },
              h('button', { type: 'button', class: 'btn ghost small', disabled: !st.bet || null, onclick: () => { st.bet = 0; st.ready = false; sendBet(false); draw(); } }, '🗑 Effacer'),
              last ? h('button', { type: 'button', class: 'btn ghost small', disabled: !!st.bet || last > bank || null, onclick: () => { st.bet = last; sendBet(false); draw(); } }, `↻ ${bjFmt(last)}`) : null,
              h('button', { type: 'button', class: 'btn accent ru-go', disabled: st.bet < S.bj.min || null, onclick: () => { st.ready = !st.ready; sendBet(st.ready); draw(); } }, st.ready ? '✓ Prêt · en attente' : st.bet ? `✅ Miser ${bjFmt(st.bet)}` : `Mise min. ${S.bj.min} €`),
              host && Object.values(b.bets).some(x => x > 0) ? h('button', { type: 'button', class: 'btn ghost small', onclick: () => act('close') }, '🃏 Distribuer') : null)];
        }
      } else if (b.stage === 'deal') ctl = [h('p', { class: 'bj-msg' }, 'Distribution des cartes…')];
      else if (b.stage === 'insure') {
        const mine = b.seats.includes(me) && b.ins[me] === undefined;
        const half = mine ? Math.floor(b.hands[me][0].bet / 2) : 0;
        ctl = mine ? [h('p', { class: 'bj-msg' }, h('b', {}, `La banque montre un as. Assurance pour ${bjFmt(half)} ?`), timer),
            h('div', { class: 'ru-tools' }, h('button', { type: 'button', class: 'btn', disabled: half < 1 || bank < half || null, onclick: () => insure(true) }, '🛡️ Je m\'assure'), h('button', { type: 'button', class: 'btn accent', onclick: () => insure(false) }, 'Non merci'))]
          : [h('p', { class: 'bj-msg' }, 'La banque montre un as : assurance ?', timer), host ? h('div', { class: 'ru-tools' }, h('button', { type: 'button', class: 'btn ghost small', onclick: () => act('close') }, 'Continuer sans attendre')) : null];
      } else if (b.stage === 'play' && b.turn) {
        if (b.turn.pid === me) {
          const hd = b.hands[me][b.turn.h], two = hd.cards.length === 2;
          const pv = c => { const r = c.slice(0, -1); return r === 'A' ? 11 : ['10', 'J', 'Q', 'K'].includes(r) ? 10 : +r; };
          const canSplit = two && pv(hd.cards[0]) === pv(hd.cards[1]) && b.hands[me].length < 4 && bank >= hd.bet;
          const canDouble = two && bank >= hd.bet;
          ctl = [h('p', { class: 'bj-msg' }, h('b', {}, b.hands[me].length > 1 ? `À toi · main ${b.turn.h + 1} : ${bjTot(hd)}` : `À toi : ${bjTot(hd)}`), timer),
            h('div', { class: 'bj-moves' },
              h('button', { type: 'button', class: 'btn bj-hit', onclick: () => move('hit') }, h('b', {}, 'Tirer'), h('small', {}, 'une carte')),
              h('button', { type: 'button', class: 'btn bj-stand', onclick: () => move('stand') }, h('b', {}, 'Rester'), h('small', {}, `à ${hd.t}`)),
              h('button', { type: 'button', class: 'btn bj-dbl', disabled: !canDouble || null, onclick: () => move('double') }, h('b', {}, 'Doubler'), h('small', {}, `+${bjFmt(hd.bet)}`)),
              h('button', { type: 'button', class: 'btn bj-split', disabled: !canSplit || null, onclick: () => move('split') }, h('b', {}, 'Séparer'), h('small', {}, `+${bjFmt(hd.bet)}`)))];
        } else ctl = [h('p', { class: 'bj-msg' }, `${cqName(b.turn.pid)} réfléchit…`, timer), host ? h('div', { class: 'ru-tools' }, h('button', { type: 'button', class: 'btn ghost small', onclick: () => act('close') }, 'Passer son tour')) : null];
      } else if (b.stage === 'dealer') ctl = [h('p', { class: 'bj-msg' }, h('b', {}, 'La banque joue…'))];
      else if (b.stage === 'res') {
        const r = b.results && b.results[me];
        ctl = [h('p', { class: 'bj-msg big' + (r ? r.net > 0 ? ' win' : r.net < 0 ? ' lose' : '' : '') },
          b.dealerBJ ? 'La banque a blackjack. ' : '',
          r ? (r.net > 0 ? `Tu gagnes ${bjFmt(r.net)} !` : r.net < 0 ? `Tu perds ${bjFmt(-r.net)}.` : 'Égalité, mise rendue.') : 'Main suivante dans quelques secondes…')];
      }
      rc(controls, ctl);
      // classement de la table
      const rows = S.players.map(p => ({ p, bank: b.bank[p.id] ?? b.start })).sort((x, y) => y.bank - x.bank);
      rc(side, h('div', { class: 'ru-players' }, h('h3', {}, 'La table'),
        h('ol', { class: 'ru-plist' }, rows.map(({ p, bank: bk }) => h('li', { class: p.id === me ? 'me' : '' },
          h('b', {}, p.id === me ? 'Toi' : p.name), h('span', { class: 'ru-pb' }, bjFmt(bk)),
          bk < b.start ? h('small', { class: 'lose' }, `−${bjFmt(b.start - bk)}`) : bk > b.start ? h('small', { class: 'win' }, `+${bjFmt(bk - b.start)}`) : h('small', {}, '±0'))))),
        h('p', { class: 'hint bj-round' }, `Main n° ${b.round || 1} · sabot de ${S.bj.decks} jeux`));
    }
    function update() {
      const b = B();
      const bk = `${b.round}:${b.stage === 'bet'}`;
      if (st.betKey !== bk) { if (b.stage === 'bet') { st.bet = b.bets[S.you] || 0; st.ready = (b.readyIds || []).includes(S.you); } st.betKey = bk; }
      draw();
    }
    function destroy() { clearTimeout(st.sendT); }
    return { key, el, update, destroy };
  }

  function bjFinal() {
    const F = S.final;
    if (!F || !F.ranking) return [emptyFinal('Aucune main jouée.')];
    const win = F.ranking[0];
    return [
      h('div', { class: 'card stack center-text' },
        h('div', { class: 'big-emoji' }, '🃏'),
        h('h2', { class: 'q-title' }, win.id === S.you ? 'Tu as battu la banque !' : `${cqName(win.id)} repart le plus riche !`),
        h('p', { class: 'hint' }, `${bjFmt(win.bank)} après ${F.round} main${F.round > 1 ? 's' : ''} (départ : ${bjFmt(F.start)}).`)),
      h('div', { class: 'card stack' }, h('h3', {}, 'Classement'),
        h('ol', { class: 'pu-rank' }, F.ranking.map((r, i) => h('li', { class: r.id === S.you ? 'me' : '' },
          h('span', { class: 'pu-emo' }, ['🥇', '🥈', '🥉'][i] || (r.bank > 0 ? String(i + 1) : '💸')),
          h('span', { class: 'rname' }, h('b', {}, cqName(r.id)), r.id === S.you ? ' (toi)' : '', h('small', {}, `${r.bank >= F.start ? '+' : '−'}${bjFmt(Math.abs(r.bank - F.start))}${r.best ? ` · plus gros gain : ${bjFmt(r.best)}` : ''}`)),
          h('span', { class: 'ru-fscore' }, bjFmt(r.bank)))))),
    ];
  }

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
  const FINDS = [['all', 'Un peu de tout'], ['title', 'Le titre'], ['artist', 'L\'artiste'], ['mvt', 'Le mouvement']];

  function revSettingsDefault() {
    const c = revCatalog()[0];
    return { subject: c ? c.key : null, parts: c ? c.parts.map(p => p.key) : [], count: 10, types: 'mix', find: 'all', corr: 'each' };
  }
  function revLoad() {
    const s = store.get('rev:set'), d = revSettingsDefault();
    const subj = revCatalog().find(x => s && x.key === s.subject);
    if (!subj) return d;
    const parts = (s.parts || []).filter(k => subj.parts.some(p => p.key === k));
    return { subject: subj.key, parts: parts.length ? parts : subj.parts.map(p => p.key), count: s.count || 10, types: s.types || 'mix', find: s.find || 'all', corr: s.corr === 'end' ? 'end' : 'each' };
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
      subj && subj.works ? h('div', { class: 'stack' }, h('span', { class: 'label' }, 'Pour chaque œuvre, il faut trouver…'),
        h('div', { class: 'rev-chips' }, FINDS.map(([k, l]) => chip((set.find || 'all') === k, l, () => onChange({ ...set, find: k }))))) : null,
      opts.solo ? h('div', { class: 'stack' }, h('span', { class: 'label' }, 'Correction (en solo)'),
        h('div', { class: 'rev-chips' }, [['each', 'Après chaque question'], ['end', 'À la fin']].map(([k, l]) => chip((set.corr || 'each') === k, l, () => onChange({ ...set, corr: k }))))) : null,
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
    const draw = () => pickerBox.replaceChildren(revPicker(set, ns => { set = ns; store.set('rev:set', set); draw(); }, { solo: true }));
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
        h('p', { class: 'rev-sub' }, 'QCM et vrai/faux sur vos cours. Seul pour s\'entraîner, ou en groupe avec les points de tout le monde.'),
        h('div', { class: 'rev-tools' },
          h('a', { class: 'btn', href: '/blocus.html' }, '📅 Planning de blocus'),
          REV_SUBJECTS.some(s => s.parts.some(p => (p.works || []).length)) ? h('a', { class: 'btn', href: '#/artistes' }, '🖼️ Artistes et œuvres (histoire de l\'art)') : null,
          ...REV_SUBJECTS.filter(s => s.parts.some(p => p.concepts.length || (p.notions || []).length)).map(s => h('a', { class: 'btn', href: '#/notions/' + s.key }, `${s.emoji} Toutes les notions de ${s.label.toLowerCase()}`)))),
      h('div', { class: 'card stack' }, h('h3', {}, 'Ce que tu révises'), pickerBox),
      h('div', { class: 'card stack' }, h('h3', {}, 'C\'est parti'),
        soloBtn,
        h('div', { class: 'rev-or' }, h('span', {}, 'ou à plusieurs')),
        name, groupBtn,
        h('p', { class: 'hint' }, 'Tu crées le groupe et tu partages le code. Chacun répond sur son téléphone.')),
      h('div', { class: 'card stack' }, h('h3', {}, 'Rejoindre un groupe'), joinBar),
    ].filter(Boolean));
  }

  // --- galerie : tous les artistes et leurs œuvres ---
  const slugify = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  function artIndex() {
    const map = new Map();
    for (const subj of REV_SUBJECTS) {
      const defs = subj.mvtDefs || {};
      for (const p of subj.parts) for (const w of (p.works || [])) {
        const raw = w.members ? w.members : w.artist.replace(/\s*\((?!anonymes).*?\)/g, '').split(/,\s*| et /);
        for (let name of raw) {
          name = name.trim(); if (!name) continue;
          const key = slugify(name);
          if (!map.has(key)) map.set(key, { key, name, works: [], mvts: new Set() });
          const a = map.get(key);
          a.works.push({ ...w, partLabel: p.label, mvtDef: w.mvt ? defs[w.mvt] : '' });
          if (w.mvt) a.mvts.add(w.mvt);
        }
      }
    }
    return [...map.values()].sort((x, y) => x.name.localeCompare(y.name, 'fr'));
  }
  function viewArtists(key) {
    const all = artIndex();
    if (!all.length) { location.hash = '#/'; return; }
    const back = (href, label) => h('a', { class: 'btn ghost small', href }, label);
    const a = key && all.find(x => x.key === key);
    if (a) {
      $app.replaceChildren(h('div', { class: 'room' },
        h('div', { class: 'room-head' }, h('div', { class: 'title' }, h('span', {}, `${a.works.length} œuvre${a.works.length > 1 ? 's' : ''} · ${[...a.mvts].join(', ') || 'mouvement non précisé'}`), h('h1', {}, a.name)),
          h('div', { class: 'head-actions' }, back('#/artistes', '← Tous les artistes'))),
        h('div', { class: 'art-works' }, a.works.map(w => h('article', { class: 'art-work' },
          w.img ? revImg({ img: w.img, alt: w.title }) : h('div', { class: 'art-noimg' }, 'Pas d\'image dans le cours'),
          h('div', { class: 'art-w-txt' },
            h('h3', {}, w.title),
            h('p', { class: 'rev-f-by' }, [w.credit || w.artist, w.date].filter(Boolean).join(', ')),
            h('dl', {}, w.tech ? h('div', { class: 'rev-f-row' }, h('dt', {}, 'Technique'), h('dd', {}, w.tech)) : null,
              (w.mvtFull || w.mvt) ? h('div', { class: 'rev-f-row' }, h('dt', {}, 'Mouvement'), h('dd', {}, w.mvtFull || w.mvt)) : null),
            w.about ? h('p', { class: 'rev-f-about' }, w.about) : null,
            w.members ? h('p', { class: 'hint' }, 'Signataires : ' + w.members.join(', ')) : null))))));
      return;
    }
    const search = h('input', { class: 'input', type: 'search', placeholder: 'Chercher un artiste, une œuvre, un mouvement…', 'aria-label': 'Chercher', autocomplete: 'off' });
    const list = h('div', { class: 'art-list' });
    const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const draw = () => {
      const qy = norm(search.value.trim());
      const shown = all.filter(x => !qy || norm(x.name).includes(qy) || x.works.some(w => norm(w.title).includes(qy) || norm(w.mvt || '').includes(qy)));
      list.replaceChildren(...(shown.length ? shown.map(x => {
        const cover = x.works.find(w => w.img);
        return h('a', { class: 'art-card', href: '#/artistes/' + encodeURIComponent(x.key) },
          cover ? h('img', { src: `/revision/${cover.img}`, alt: '', loading: 'lazy', decoding: 'async' }) : h('span', { class: 'art-card-ph', 'aria-hidden': 'true' }, x.name.slice(0, 1)),
          h('span', { class: 'art-card-txt' }, h('b', {}, x.name), h('small', {}, `${x.works.length} œuvre${x.works.length > 1 ? 's' : ''}${x.mvts.size ? ' · ' + [...x.mvts][0] : ''}`)));
      }) : [h('p', { class: 'hint' }, 'Aucun résultat.')]));
    };
    search.addEventListener('input', draw);
    draw();
    $app.replaceChildren(h('div', { class: 'room' },
      h('div', { class: 'room-head' }, h('div', { class: 'title' }, h('span', {}, `${all.length} artistes`), h('h1', {}, 'Les artistes')),
        h('div', { class: 'head-actions' }, back('#/', '← Accueil'))),
      search, list));
  }

  // --- fiche de toutes les notions d'une matière, triées par partie et par thème ---
  function viewNotions(key) {
    const pc = p => [...p.concepts, ...(p.notions || [])];
    const subj = REV_SUBJECTS.find(s => s.key === key && s.parts.some(p => pc(p).length));
    if (!subj) { location.hash = '#/'; return; }
    const norm = s => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const hasWho = subj.parts.some(p => (p.notions || []).some(n => n.who));
    let mode = ['az', 'who'].includes(store.get('rev:notions-mode')) ? store.get('rev:notions-mode') : 'theme', part = 'all';
    if (mode === 'who' && !hasWho) mode = 'theme';
    const search = h('input', { class: 'input', type: 'search', placeholder: 'Chercher une notion…', 'aria-label': 'Chercher une notion', autocomplete: 'off' });
    const bar = h('div', { class: 'rev-chips' }), partBar = h('div', { class: 'rev-chips' }), list = h('div', { class: 'nt-list' });
    const card = (c, showGroup) => h('article', { class: 'nt-card' },
      h('h3', {}, c.term),
      showGroup && c.groupLabel ? h('p', { class: 'rev-f-group' }, `${c.partEmoji} ${c.groupLabel}`) : null,
      h('p', { class: 'rev-f-about' }, c.def),
      c.ex ? h('p', { class: 'rev-f-ex' }, h('b', {}, 'Exemple. '), c.ex) : null,
      c.tip ? h('p', { class: 'rev-f-tip' }, h('b', {}, 'À retenir. '), c.tip) : null);
    const all = subj.parts.flatMap(p => pc(p).map(c => ({ ...c, part: p.key, partLabel: p.label, partEmoji: p.emoji, groupLabel: (p.groups || {})[c.g] || '' })));
    const draw = () => {
      bar.replaceChildren(...[['theme', 'Par thème'], ['az', 'De A à Z'], ...(hasWho ? [['who', '👤 Les auteurs']] : [])].map(([k, l]) => h('button', { type: 'button', class: 'rev-chip' + (mode === k ? ' on' : ''), 'aria-pressed': String(mode === k), onclick: () => { mode = k; store.set('rev:notions-mode', k); draw(); } }, l)));
      partBar.replaceChildren(...[['all', 'Toutes les parties'], ...subj.parts.filter(p => pc(p).length).map(p => [p.key, `${p.emoji} ${p.label}`])].map(([k, l]) => h('button', { type: 'button', class: 'rev-chip' + (part === k ? ' on' : ''), 'aria-pressed': String(part === k), onclick: () => { part = k; draw(); } }, l)));
      const qy = norm(search.value.trim());
      const shown = all.filter(c => (part === 'all' || c.part === part) && (mode !== 'who' || c.who) && (!qy || norm(c.term + ' ' + c.def + ' ' + c.ex).includes(qy)));
      if (!shown.length) return list.replaceChildren(h('p', { class: 'hint' }, 'Aucune notion trouvée.'));
      if (mode === 'who') {
        // tri par nom de famille
        const last = c => c.sk || c.term;
        return list.replaceChildren(h('p', { class: 'hint' }, `${shown.length} auteur${shown.length > 1 ? 's' : ''} vu${shown.length > 1 ? 's' : ''} au cours, classés par nom de famille`),
          ...[...shown].sort((a, b) => last(a).localeCompare(last(b), 'fr')).map(c => h('article', { class: 'nt-card' },
            h('h3', {}, c.term), h('p', { class: 'rev-f-group' }, `${c.partEmoji} ${c.partLabel}`),
            h('p', { class: 'rev-f-about' }, c.def),
            c.ex ? h('p', { class: 'rev-f-ex' }, h('b', {}, 'Exemple. '), c.ex) : null,
            c.tip ? h('p', { class: 'rev-f-tip' }, h('b', {}, 'À retenir. '), c.tip) : null)));
      }
      if (mode === 'az') return list.replaceChildren(h('p', { class: 'hint' }, `${shown.length} notion${shown.length > 1 ? 's' : ''}`), ...[...shown].sort((a, b) => a.term.localeCompare(b.term, 'fr')).map(c => card(c, true)));
      const out = [];
      for (const p of subj.parts) {
        const inPart = shown.filter(c => c.part === p.key); if (!inPart.length) continue;
        out.push(h('h2', { class: 'nt-part' }, `${p.emoji} ${p.label}`));
        const gs = [...new Set(inPart.map(c => c.g))];
        for (const g of gs) {
          const items = inPart.filter(c => c.g === g);
          out.push(h('section', { class: 'nt-group' }, h('h3', { class: 'nt-gtitle' }, `${(p.groups || {})[g] || g} · ${items.length}`), ...items.map(c => card(c, false))));
        }
      }
      list.replaceChildren(...out);
    };
    search.addEventListener('input', draw);
    draw();
    $app.replaceChildren(h('div', { class: 'room' },
      h('div', { class: 'room-head' }, h('div', { class: 'title' }, h('span', {}, `${all.length} notions, avec un exemple pour chacune`), h('h1', {}, `${subj.emoji} Notions de ${subj.label.toLowerCase()}`)),
        h('div', { class: 'head-actions' }, h('a', { class: 'btn ghost small', href: '#/' }, '← Accueil'))),
      search, bar, partBar, list));
  }

  // --- solo : tout se passe dans le navigateur ---
  let solo = null;
  function viewSolo(retry) {
    const set = revLoad();
    if (!window.RevEngine || !set.parts.length) { location.hash = '#/'; return; }
    try {
      const seenKey = 'rev:seen:' + set.subject;
      const quiz = retry ? window.RevEngine.shuffle(retry, Math.random).map(q => reshuffleQ(q)) : window.RevEngine.buildQuiz(REV_SUBJECTS, { ...set, seen: store.get(seenKey) || [] });
      if (!retry) store.set(seenKey, window.RevEngine.markSeen(store.get(seenKey) || [], quiz));
      solo = { quiz, i: 0, picks: [], sel: [], set, corr: set.corr === 'end' ? 'end' : 'each' };
    } catch (e) { toast(e.message); location.hash = '#/'; return; }
    drawSolo();
  }
  function reshuffleQ(q) {
    if (q.kind !== 'qcm') return { ...q };
    const order = window.RevEngine.shuffle(q.options.map((_, i) => i), Math.random);
    return { ...q, options: order.map(i => q.options[i]), answer: order.indexOf(q.answer) };
  }
  // image d'une œuvre : touche pour l'agrandir
  function revImg(q) {
    const img = h('img', { src: `/revision/${q.img}`, alt: q.alt || 'Image de la question', decoding: 'async' });
    const fig = h('button', { type: 'button', class: 'rev-img', 'aria-label': 'Agrandir l\'image', onclick: () => {
      const big = h('div', { class: 'rev-lightbox', role: 'dialog', 'aria-label': 'Image agrandie', onclick: () => big.remove() },
        h('img', { src: `/revision/${q.img}`, alt: q.alt || '' }), h('span', {}, 'Touche pour fermer'));
      document.body.append(big);
    } }, img, h('span', { class: 'rev-zoom', 'aria-hidden': 'true' }, '⤢'));
    return fig;
  }
  function revPreload(q) { if (q && q.img) { const i = new Image(); i.src = `/revision/${q.img}`; } }
  function questionCard(q, { n, total, chosen, reveal, onPick, picksBy, endsAt, editable }) {
    const locked = chosen !== null && chosen !== undefined;
    return h('div', { class: 'card stack rev-q' + (q.long ? ' long' : '') },
      h('div', { class: 'players-head' }, h('span', { class: 'pu-chip' }, `${q.partEmoji} ${q.partLabel.replace(/^Psychologie /, '')}`),
        h('span', {}, endsAt ? h('span', { class: 'timer', 'data-ends': String(endsAt) }, '⏱') : `${n}/${total}`)),
      h('div', { class: 'progress' }, h('div', { style: `width:${((n - (reveal ? 0 : 1)) / total) * 100}%` })),
      h('h2', { class: 'rev-prompt' }, q.prompt),
      q.img ? revImg(q) : null,
      q.quote ? h('blockquote', { class: 'rev-quote' }, q.quote) : null,
      h('div', { class: 'rev-opts' + (q.kind === 'vf' ? ' vf' : '') }, q.options.map((o, i) => {
        const cls = ['rev-opt'];
        if (reveal) { if (i === reveal.answer) cls.push('good'); else if (i === chosen) cls.push('bad'); else cls.push('dim'); }
        else if (i === chosen) cls.push('picked');
        return h('button', { class: cls.join(' '), disabled: (reveal || (locked && !editable)) ? true : null, 'aria-pressed': !reveal && i === chosen ? 'true' : null, onclick: () => onPick(i) },
          q.kind === 'qcm' ? h('span', { class: 'rev-letter' }, LETTERS[i]) : null,
          h('span', { class: 'rev-text' }, o),
          reveal && picksBy && picksBy[i] && picksBy[i].length ? h('span', { class: 'rev-who' }, picksBy[i].map(p => avatar(p))) : null,
          reveal && i === reveal.answer ? h('span', { class: 'rev-mark' }, '✓') : reveal && i === chosen ? h('span', { class: 'rev-mark' }, '✗') : null);
      })),
      reveal ? h('div', { class: 'rev-explain ' + (chosen === reveal.answer ? 'ok' : 'ko') },
        h('b', {}, chosen === reveal.answer ? 'Bonne réponse !' : chosen === null || chosen === undefined ? 'Pas de réponse.' : 'Raté.'),
        reveal.fiche ? null : h('p', {}, reveal.explain)) : null,
      reveal && reveal.fiche ? revFiche(reveal.fiche) : null);
  }
  // fiche de l'œuvre, montrée après la réponse
  function revFiche(f) {
    if (f.kind === 'note') return h('section', { class: 'rev-fiche' },
      h('p', { class: 'rev-f-about' }, f.text),
      f.ex ? h('p', { class: 'rev-f-ex' }, h('b', {}, 'Exemple. '), f.ex.replace(/^Exemple( pour [^:]+)? ?: ?/, '')) : null,
      f.notion ? h('div', { class: 'rev-f-notion' },
        h('h3', {}, f.notion.term),
        h('p', { class: 'rev-f-about' }, f.notion.def),
        !f.ex && f.notion.ex ? h('p', { class: 'rev-f-ex' }, h('b', {}, 'Exemple. '), f.notion.ex) : null,
        f.notion.tip ? h('p', { class: 'rev-f-tip' }, h('b', {}, 'À retenir. '), f.notion.tip) : null) : null,
      f.wrongs && f.wrongs.length ? h('div', { class: 'rev-f-wrongs' },
        h('h4', {}, 'Et les autres réponses ?'),
        h('ul', {}, f.wrongs.map(w => h('li', {}, h('b', {}, w.text), ' ', w.why)))) : null);
    if (f.kind === 'notion') return h('section', { class: 'rev-fiche', 'aria-label': 'La notion' },
      f.group ? h('p', { class: 'rev-f-group' }, f.group) : null,
      h('h3', {}, f.term),
      h('p', { class: 'rev-f-about' }, f.def),
      f.ex ? h('p', { class: 'rev-f-ex' }, h('b', {}, 'Exemple. '), f.ex) : null,
      f.tip ? h('p', { class: 'rev-f-tip' }, h('b', {}, 'À retenir. '), f.tip) : null,
      f.others && f.others.length ? h('details', { class: 'rev-f-mvt' }, h('summary', {}, f.others.length > 1 ? 'Et les autres propositions ?' : 'Et la définition proposée ?'),
        h('ul', { class: 'rev-f-others' }, f.others.map(o => h('li', {}, h('b', {}, o.term), ' : ', o.def)))) : null);
    const row = (k, v) => v ? h('div', { class: 'rev-f-row' }, h('dt', {}, k), h('dd', {}, v)) : null;
    return h('section', { class: 'rev-fiche', 'aria-label': 'Fiche de l\'œuvre' },
      h('h3', {}, f.title),
      h('p', { class: 'rev-f-by' }, [f.artist, f.date].filter(Boolean).join(', ')),
      h('dl', {}, row('Technique', f.tech), row('Mouvement', f.mvt)),
      f.about ? h('p', { class: 'rev-f-about' }, f.about) : null,
      f.mvtDef ? h('details', { class: 'rev-f-mvt', open: '' }, h('summary', {}, `C'est quoi, ${/^[AEIOUÉÈH]/i.test(f.mvtName) ? 'l\'' : 'le '}${f.mvtName.replace(/ \(.*\)$/, '')} ?`), h('p', {}, f.mvtDef)) : null);
  }
  function drawSolo() {
    const { quiz, i, picks, sel } = solo;
    if (i >= quiz.length) return drawSoloEnd();
    const q = quiz[i], atEnd = solo.corr === 'end';
    revPreload(quiz[i + 1]);
    const has = v => v !== undefined && v !== null;
    const validated = !atEnd && has(picks[i]);
    const chosen = atEnd ? picks[i] : validated ? picks[i] : sel[i];
    const reveal = validated ? { answer: q.answer, explain: q.explain, fiche: q.fiche || null } : null;
    const ok = picks.filter((p, k) => p === quiz[k].answer).length;
    const answered = picks.filter(has).length;
    const go = k => { solo.i = k; drawSolo(); window.scrollTo(0, 0); };
    const finish = () => {
      const left = quiz.length - picks.filter(has).length;
      if (atEnd && left && !confirm(`Il reste ${left} question${left > 1 ? 's' : ''} sans réponse. Corriger quand même ?`)) return;
      go(quiz.length);
    };
    const onPick = k => {
      if (atEnd) { solo.picks[i] = k; drawSolo(); }
      else if (!validated) { solo.sel[i] = k; drawSolo(); }
    };
    const prev = i > 0 ? h('button', { class: 'btn ghost', onclick: () => go(i - 1) }, '← Précédente') : h('span', {});
    let main;
    if (atEnd) main = i + 1 < quiz.length ? h('button', { class: 'btn accent', onclick: () => go(i + 1) }, has(chosen) ? 'Suivante →' : 'Passer →')
      : h('button', { class: 'btn accent', onclick: finish }, 'Terminer et corriger');
    else if (validated) main = h('button', { class: 'btn accent', onclick: () => go(i + 1) }, i + 1 < quiz.length ? (has(picks[i + 1]) ? 'Suivante →' : 'Question suivante') : 'Voir mon résultat');
    else main = h('button', { class: 'btn accent', disabled: has(chosen) ? null : true, onclick: () => { solo.picks[i] = sel[i]; drawSolo(); } }, has(chosen) ? 'Valider ma réponse' : 'Choisis une réponse');
    // plan des questions (correction à la fin) : on saute où on veut
    const dots = atEnd ? h('div', { class: 'rev-dots', role: 'navigation', 'aria-label': 'Aller à une question' }, quiz.map((_, k) =>
      h('button', { type: 'button', class: 'rev-dot' + (k === i ? ' cur' : '') + (has(picks[k]) ? ' done' : ''), 'aria-label': `Question ${k + 1}${has(picks[k]) ? ', répondue' : ''}`, 'aria-current': k === i ? 'true' : null, onclick: () => go(k) }, String(k + 1)))) : null;
    $app.replaceChildren(h('div', { class: 'room' },
      h('div', { class: 'room-head' }, h('div', { class: 'title' },
        h('span', {}, atEnd ? `Révision solo · ${answered}/${quiz.length} répondue${answered > 1 ? 's' : ''} · correction à la fin` : `Révision solo · ${ok} bonne${ok > 1 ? 's' : ''} réponse${ok > 1 ? 's' : ''}`),
        h('h1', {}, `Question ${i + 1}/${quiz.length}`)),
        h('div', { class: 'head-actions' }, h('button', { class: 'btn ghost small', onclick: finish }, '🏁 Terminer'))),
      questionCard(q, { n: i + 1, total: quiz.length, chosen, reveal, editable: !reveal, onPick }),
      h('div', { class: 'rev-nav' }, prev, main),
      dots));
    if (validated) main.focus({ preventScroll: true });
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
      revRecap(quiz.map((q, k) => ({ q, pick: picks[k] })).slice(0, solo.corr === 'end' ? quiz.length : Math.max(0, ...picks.map((p, k) => p !== undefined ? k + 1 : 0))))));
  }
  // récap de fin : tout ce qui a été vu, trié par partie, avec la bonne réponse et l'explication à déplier
  function revRecap(items) {
    items = items.filter(it => it.q);
    if (!items.length) return null;
    const has = v => v !== undefined && v !== null;
    const title = q => q.fiche && q.fiche.kind === 'notion' ? q.fiche.term : q.fiche && q.fiche.title ? `« ${q.fiche.title} », ${q.fiche.artist}` : q.fiche && q.fiche.notion ? q.fiche.notion.term : null;
    const seenTitles = [...new Set(items.map(it => title(it.q)).filter(Boolean))];
    let only = 'all';
    const box = h('div', { class: 'stack' });
    const tabs = h('div', { class: 'rev-chips' });
    const draw = () => {
      const errs = items.filter(it => has(it.pick) && it.pick !== it.q.answer);
      tabs.replaceChildren(...[['all', `Tout (${items.length})`], ['err', `Mes erreurs (${errs.length})`]].map(([k, l]) =>
        h('button', { type: 'button', class: 'rev-chip' + (only === k ? ' on' : ''), 'aria-pressed': String(only === k), onclick: () => { only = k; draw(); } }, l)));
      const list = only === 'err' ? errs : items;
      const parts = [...new Set(list.map(it => it.q.partLabel))];
      box.replaceChildren(...(list.length ? parts.flatMap(pl => {
        const group = list.filter(it => it.q.partLabel === pl);
        return [h('h4', { class: 'rc-part' }, `${group[0].q.partEmoji || ''} ${pl}`), h('ol', { class: 'rc-list' }, group.map(({ q, pick }) => {
          const ok = has(pick) && pick === q.answer;
          return h('li', { class: 'rc-item ' + (!has(pick) ? 'skip' : ok ? 'ok' : 'ko') },
            h('details', {},
              h('summary', {},
                h('span', { class: 'rc-mark', 'aria-label': !has(pick) ? 'Sans réponse' : ok ? 'Bonne réponse' : 'Erreur' }, !has(pick) ? '–' : ok ? '✓' : '✗'),
                h('span', { class: 'rc-txt' }, title(q) ? h('b', {}, title(q)) : null, h('span', {}, title(q) ? ` · ${q.prompt}` : q.prompt))),
              h('div', { class: 'rc-body' },
                q.img ? h('img', { class: 'rev-e-img', src: `/revision/${q.img}`, alt: '', loading: 'lazy' }) : null,
                q.quote ? h('p', { class: 'rev-e-q' }, `« ${q.quote} »`) : null,
                has(pick) && !ok ? h('p', {}, h('span', { class: 'bad-t' }, '✗ Ta réponse : ', q.options[pick])) : null,
                h('p', {}, h('span', { class: 'good-t' }, '✓ ', q.options[q.answer])),
                q.fiche ? revFiche(q.fiche) : h('p', { class: 'hint' }, q.explain))));
        }))];
      }) : [h('p', { class: 'hint' }, 'Aucune erreur, bravo !')]));
    };
    draw();
    return h('div', { class: 'card stack rc' },
      h('h3', {}, 'Récap de ce que tu as vu'),
      seenTitles.length ? h('p', { class: 'hint' }, `${seenTitles.length} notion${seenTitles.length > 1 ? 's' : ''} ou œuvre${seenTitles.length > 1 ? 's' : ''} : ${seenTitles.slice(0, 12).join(', ')}${seenTitles.length > 12 ? '…' : ''}`) : null,
      h('p', { class: 'hint' }, 'Touche une question pour revoir l\'explication.'),
      tabs, box);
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
      h('p', { class: 'hint' }, 'Tout le monde reçoit la même question. Après chaque question : la bonne réponse, l\'explication et les points. On passe à la suivante quand tout le monde a cliqué « Question suivante ». Un point par bonne réponse.'));
  }
  function renderRvQ(isHost) {
    lobbyEl = null;
    const R = S.rv, me = S.rvMe || {};
    if (!R.q) return h('div', { class: 'waiting' }, h('div', { class: 'spinner' }), 'Préparation…');
    const online = S.players.filter(p => p.connected);
    const done = R.answeredIds.length;
    const has = v => v !== null && v !== undefined;
    const sent = has(me.answer);
    const chosen = sent ? me.answer : me.draft;
    const pickG = k => { if (!S.rvMe) S.rvMe = {}; S.rvMe.draft = k; S.rvMe.answer = null; renderRoom(); act('rv-answer', { choice: k, final: false }); };
    const validate = () => { if (!S.rvMe || !has(S.rvMe.draft)) return; S.rvMe.answer = S.rvMe.draft; renderRoom(); act('rv-answer', { choice: S.rvMe.answer }); };
    return h('div', { class: 'room' },
      questionCard(R.q, { n: R.n, total: R.total, chosen, reveal: null, endsAt: R.endsAt, editable: true, onPick: pickG }),
      sent ? null : h('button', { class: 'btn accent block', disabled: has(chosen) ? null : true, onclick: validate }, has(chosen) ? 'Valider ma réponse' : 'Choisis une réponse'),
      h('p', { class: 'vote-status' }, sent ? `Réponse validée. Tu peux encore la changer tant que tout le monde n'a pas validé. ${done}/${online.length} ont validé.` : `${done}/${online.length} ont validé`),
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
      (() => {
        // tout le groupe doit valider pour passer à la question suivante
        const online = S.players.filter(p => p.connected);
        const go = new Set(R.goIds || []), mine = go.has(S.you);
        const nGo = online.filter(p => go.has(p.id)).length;
        const waitingFor = online.filter(p => !go.has(p.id)).map(p => p.id === S.you ? 'toi' : p.name);
        const label = R.n < R.total ? 'Question suivante' : 'Voir les résultats';
        return h('div', { class: 'stack rv-go' },
          mine
            ? h('button', { class: 'btn ghost block', onclick: () => act('rv-go', { undo: true }) }, '✅ Prêt·e · attendre encore')
            : h('button', { class: 'btn accent block', onclick: () => act('rv-go', {}) }, `${label} ✓`),
          h('p', { class: 'vote-status' }, `${nGo}/${online.length} prêt${nGo > 1 ? 's' : ''}` + (waitingFor.length && nGo ? ` · on attend ${waitingFor.join(', ')}` : '')),
          isHost && nGo < online.length ? h('div', { class: 'bar-actions' }, h('button', { class: 'btn ghost small', onclick: () => act('next') }, 'Passer sans attendre')) : null);
      })());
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
    if ((F.recap || []).length) out.push(revRecap(F.recap.map(x => ({ q: x.q, pick: x.picks ? x.picks[S.you] : undefined }))));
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
    } else if (S.game === 'conquete') {
      parts.push(...cqFinal());
    } else if (S.game === 'roulette') {
      parts.push(...ruFinal());
    } else if (S.game === 'blackjack') {
      parts.push(...bjFinal());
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
