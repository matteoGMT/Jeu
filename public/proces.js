/* « Objection, Moufle ! » — interface du procès.
   Utilise le pont window.SS exposé par app.js (h, act, api, état S…). */
(() => {
  'use strict';

  // Pour ajouter un rôle : l'ajouter aussi dans proces/logique.js
  const ROLE_INFO = {
    juge: { emoji: '⚖️', label: 'Juge', desc: 'Distribue la parole, admet ou rejette les preuves, fait avancer les étapes et rend le verdict.' },
    procureur: { emoji: '👉', label: 'Procureur', desc: 'Rédige l\'accusation et tente de prouver la culpabilité avec ses cartes de preuve.' },
    defense: { emoji: '🛡️', label: 'Avocat·e de la défense', desc: 'Défend l\'accusé·e, conteste le procureur. Peut parler en privé avec son client.' },
    accuse: { emoji: '😰', label: 'Accusé·e', desc: 'Répond aux accusations. Peut échanger en privé avec son avocat·e.' },
    plaignant: { emoji: '😤', label: 'Plaignant·e', desc: 'Explique pourquoi il·elle porte l\'affaire devant le tribunal.' },
    temoin: { emoji: '🗣️', label: 'Témoin', desc: 'Témoigne quand le juge ou un avocat l\'appelle. Vote aussi avec le jury.' },
    journaliste: { emoji: '📰', label: 'Journaliste', desc: 'Publie des articles qui deviennent des preuves. Vote aussi avec le jury.' },
    huissier: { emoji: '🤐', label: 'Huissier', desc: 'Aide le juge : peut faire taire un joueur 30 s (si l\'option est active). Vote aussi.' },
    jure: { emoji: '🗳️', label: 'Juré·e', desc: 'Suit les débats et vote « coupable » ou « non coupable ».' },
  };
  const STEPS = [['accusation', 'Accusation'], ['preuves', 'Preuves'], ['debat', 'Débat'], ['temoignages', 'Témoignages'], ['vote', 'Vote'], ['verdict', 'Verdict']];
  const CAT_COLOR = { objet: '#ffb547', photo: '#7cc4ff', lieu: '#4ade80', temoignage: '#ff7ad9', document: '#e8dcc0', evenement: '#a78bfa', presse: '#ff6b5b' };
  const CAT_ICON = { objet: '🧰', photo: '🖼️', lieu: '📍', temoignage: '💬', document: '📄', evenement: '⚡', presse: '🗞️' };

  const SS = () => window.SS;
  const h = (...a) => SS().h(...a);
  const S = () => SS().S;
  const PRS = () => S().proces || {};
  const me = () => S().procesMe || {};
  const act = (a, b) => SS().act(a, b);
  const byId = id => S().players.find(p => p.id === id);
  const nameOf = id => (byId(id) || { name: '???' }).name;
  const isHost = () => S().hostId === S().you;

  function mouf(p, size = 36, badge) {
    return window.Moufle.el((p && p.look) || defaultLook(p ? p.id : 'x'), size, badge ? { badge } : undefined);
  }
  function defaultLook(id) {
    const O = window.Moufle.OPTIONS; let n = 0; for (const c of String(id)) n = (n * 31 + c.charCodeAt(0)) >>> 0;
    return { color: O.color[n % O.color.length], pattern: Object.keys(O.pattern)[n % 5], accessory: 'aucun', expression: 'content' };
  }
  function roleChip(role) {
    const r = ROLE_INFO[role] || ROLE_INFO.jure;
    return h('span', { class: 'role-chip role-' + role }, r.emoji + ' ' + r.label);
  }

  // ---------- Carte de preuve ----------
  function cardView(card, opts = {}) {
    const color = CAT_COLOR[card.cat] || '#999';
    const cats = PRS().categories || {};
    const art = card.img
      ? h('img', { class: 'pc-img', src: `/api/rooms/${S().code}/img/${encodeURIComponent(card.src || card.id)}`, alt: '', loading: 'lazy' })
      : h('div', { class: 'pc-art', style: `--cat:${color}` }, h('span', { class: 'pc-emoji' }, card.emoji || '🃏'), h('span', { class: 'pc-caticon' }, CAT_ICON[card.cat] || ''));
    return h(opts.onclick ? 'button' : 'div', {
      class: 'pcard' + (opts.selected ? ' selected' : '') + (opts.status ? ' st-' + opts.status : ''),
      style: `--cat:${color}`, onclick: opts.onclick || null, type: opts.onclick ? 'button' : null,
    },
      art,
      h('span', { class: 'pc-cat' }, cats[card.cat] || card.cat),
      h('b', { class: 'pc-title' }, card.title),
      card.desc ? h('span', { class: 'pc-desc' }, card.desc) : null,
    );
  }

  // ---------- Réactions ----------
  function react(data) {
    const layer = document.getElementById('react-layer') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'react-layer' }));
    const el = document.createElement('div');
    el.className = 'react-float';
    el.textContent = data.emoji;
    el.style.left = (10 + Math.random() * 80) + 'vw';
    layer.appendChild(el);
    setTimeout(() => el.remove(), 2200);
  }

  // ======================================================================
  // LOBBY
  // ======================================================================
  function lookCard() {
    const O = window.Moufle.OPTIONS;
    const look = SS().store.get('ss:look') || window.Moufle.random();
    const set = patch => {
      const nl = { ...look, ...patch };
      SS().store.set('ss:look', nl);
      act('look', { look: nl });
    };
    const meP = byId(S().you);
    const cur = (meP && meP.look) || look;
    const row = (label, entries, key, render) => h('div', { class: 'look-row' },
      h('span', { class: 'label' }, label),
      h('div', { class: 'look-opts' }, entries.map(([v, txt]) => h('button', {
        class: 'look-opt' + (cur[key] === v ? ' on' : ''), type: 'button', title: txt, 'aria-label': txt,
        onclick: () => set({ [key]: v }),
      }, render ? render(v) : txt))));
    return h('div', { class: 'card look-card' },
      h('div', { class: 'look-preview' }, mouf({ look: cur, id: S().you }, 120), h('button', { class: 'btn ghost small', onclick: () => set(window.Moufle.random()) }, '🎲 Au hasard')),
      h('div', { class: 'look-form' },
        h('h3', {}, 'Ton personnage'),
        row('Couleur', O.color.map(c => [c, c]), 'color', v => h('span', { class: 'swatch', style: `background:${v}` })),
        row('Motif', Object.entries(O.pattern), 'pattern'),
        row('Accessoire', Object.entries(O.accessory), 'accessory'),
        row('Expression', Object.entries(O.expression), 'expression'),
      ),
    );
  }

  function rolesCard() {
    return h('div', { class: 'card stack' },
      h('h3', {}, 'Les rôles'),
      h('div', { class: 'roles-grid' }, Object.entries(ROLE_INFO).map(([k, r]) => h('div', { class: 'role-box' },
        h('b', {}, r.emoji + ' ' + r.label), h('span', {}, r.desc)))),
      h('p', { class: 'hint' }, 'Les rôles tournent à chaque procès. Le jeu les adapte au nombre de joueurs.'),
    );
  }

  function planCard() {
    const plan = PRS().plan;
    const online = S().players.filter(p => p.connected).length;
    if (!plan) return h('div', { class: 'card stack' }, h('h3', {}, 'Composition'), h('p', { class: 'banner' }, `Il faut au moins 3 joueurs (actuellement ${online}).`));
    const counts = {};
    plan.roles.forEach(r => { counts[r] = (counts[r] || 0) + 1; });
    return h('div', { class: 'card stack' },
      h('div', { class: 'players-head' }, h('h3', {}, 'Composition'), h('span', {}, `${online} joueurs`)),
      h('div', { class: 'chips' }, Object.entries(counts).map(([r, n]) => h('span', { class: 'role-chip role-' + r }, `${ROLE_INFO[r].emoji} ${ROLE_INFO[r].label}${n > 1 ? ' ×' + n : ''}`))),
      plan.notes.map(n => h('p', { class: 'hint' }, 'ℹ️ ' + n)),
    );
  }

  function seg(options, value, onpick) {
    return h('div', { class: 'segmented' }, options.map(([v, label]) => h('button', { class: 'seg' + (value === v ? ' on' : ''), type: 'button', onclick: () => onpick(v) }, label)));
  }
  function toggle(label, checked, onchange, disabled) {
    return h('label', { class: 'toggle' }, h('input', { type: 'checkbox', checked: !!checked, disabled: disabled || null, onchange: e => onchange(e.target.checked) }), label);
  }

  let editorOpen = false;
  function settingsCard() {
    const s = PRS().settings;
    if (!s) return null;
    const host = isHost();
    const upd = patch => act('pr-settings', { settings: patch });
    const deckN = (PRS().deck || { cards: [] }).cards.length;
    return h('div', { class: 'card stack' },
      h('div', { class: 'players-head' }, h('h3', {}, 'Paramètres'), h('span', {}, host ? '' : 'Réglés par l\'hôte')),
      h('div', { class: 'set-row' }, h('span', { class: 'label' }, 'Durée des débats'),
        host ? seg([[120, '2 min'], [180, '3 min'], [300, '5 min'], [480, '8 min']], s.debate, v => upd({ debate: v })) : h('b', {}, `${s.debate / 60} min`)),
      h('div', { class: 'set-row' }, h('span', { class: 'label' }, 'Nombre de procès'),
        host ? seg([[1, '1'], [3, '3'], [5, '5'], [8, '8'], [12, '12']], s.rounds, v => upd({ rounds: v })) : h('b', {}, String(s.rounds))),
      h('div', { class: 'set-row' }, h('span', { class: 'label' }, 'Rôles facultatifs'),
        h('div', { class: 'toggles' }, ['temoin', 'journaliste', 'plaignant', 'huissier'].map(r =>
          toggle(`${ROLE_INFO[r].emoji} ${ROLE_INFO[r].label}`, s.roles[r], v => upd({ roles: { [r]: v } }), !host)))),
      h('div', { class: 'set-row' }, h('span', { class: 'label' }, 'Options'),
        h('div', { class: 'toggles' },
          toggle('🤐 L\'huissier peut faire taire', s.mute, v => upd({ mute: v }), !host),
          toggle('⭐ Score (meilleur argument + avocat gagnant)', s.score, v => upd({ score: v }), !host))),
      h('div', { class: 'set-row' }, h('span', { class: 'label' }, 'Paquets de cartes'),
        h('div', { class: 'toggles' },
          toggle('Paquet de base (69 cartes — complète un paquet perso de moins de 16 cartes)', s.base, v => upd({ base: v }), !host),
          toggle(`Paquet perso (${deckN} carte${deckN > 1 ? 's' : ''})`, s.custom, v => upd({ custom: v }), !host))),
      host ? h('button', { class: 'btn ghost', type: 'button', onclick: () => { editorOpen = !editorOpen; SS().renderRoom(); } },
        editorOpen ? 'Fermer l\'éditeur de paquet' : '✏️ Éditer le paquet perso') : null,
    );
  }

  // ---------- Éditeur de paquet perso ----------
  let editing = null; // { id?, title, desc, cat, emoji, img (dataURL|undefined|null), preview }
  let editorEl = null;
  const MAX_FILE = 5 * 1024 * 1024;
  function compressImage(file) {
    return new Promise((resolve, reject) => {
      if (!/^image\/(png|jpeg|webp|gif)$/.test(file.type)) return reject(new Error('Format refusé : PNG, JPEG, WebP ou GIF uniquement.'));
      if (file.size > MAX_FILE) return reject(new Error('Image trop lourde (5 Mo max avant compression).'));
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        const max = 320, r = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * r); c.height = Math.round(img.height * r);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        let data = c.toDataURL('image/webp', 0.8);
        if (!data.startsWith('data:image/webp')) data = c.toDataURL('image/jpeg', 0.8);
        if (data.length > 220000) return reject(new Error('Image encore trop lourde après compression.'));
        resolve(data);
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Image illisible.')); };
      img.src = url;
    });
  }

  function editorCard() {
    if (!isHost() || !editorOpen) return null;
    const D = PRS().deck || { rev: 0, cards: [] };
    const cats = PRS().categories || {};
    if (!editing) editing = { title: '', desc: '', cat: 'objet', emoji: '🃏' };
    const e = editing;
    const err = h('p', { class: 'error' });
    const save = async () => {
      err.textContent = '';
      try {
        const card = { id: e.id, title: e.title, desc: e.desc, cat: e.cat, emoji: e.emoji };
        if (e.img !== undefined) card.img = e.img;
        await SS().api(`/rooms/${S().code}/pr-card-save`, { token: SS().ctx.token, rev: D.rev, card });
        editing = null; SS().toast('Carte enregistrée'); SS().renderRoom();
      } catch (x) { err.textContent = x.message; }
    };
    const file = h('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp,image/gif', onchange: async ev => {
      err.textContent = '';
      const f = ev.target.files[0]; if (!f) return;
      try { e.img = await compressImage(f); e.preview = e.img; SS().renderRoom(); } catch (x) { err.textContent = x.message; }
    } });
    const preview = { ...e, img: !!(e.preview || (e.id && e.hadImg && e.img !== null)) };
    const previewNode = cardView(preview);
    if (e.preview) { const im = previewNode.querySelector('img'); if (im) im.src = e.preview; else previewNode.prepend(h('img', { class: 'pc-img', src: e.preview, alt: '' })); }
    const exportDeck = async () => {
      // l'export inclut les images pour pouvoir réimporter après un redémarrage du serveur
      const cards = await Promise.all(D.cards.map(async c => {
        let img = null;
        if (c.img) {
          const blob = await fetch(`/api/rooms/${S().code}/img/${c.id}`).then(r => r.blob());
          img = await new Promise(res => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.readAsDataURL(blob); });
        }
        return { title: c.title, desc: c.desc, cat: c.cat, emoji: c.emoji, img };
      }));
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: 'objection-moufle', cards }, null, 1)], { type: 'application/json' }));
      a.download = 'paquet-objection-moufle.json';
      a.click();
    };
    const importInput = h('input', { type: 'file', accept: 'application/json,.json', onchange: async ev => {
      err.textContent = '';
      const f = ev.target.files[0]; if (!f) return;
      try {
        const data = JSON.parse(await f.text());
        const cards = Array.isArray(data) ? data : data.cards;
        if (!Array.isArray(cards)) throw new Error('Fichier invalide.');
        if (!confirm(`Remplacer le paquet perso par ${cards.length} carte(s) ?`)) return;
        await SS().api(`/rooms/${S().code}/pr-deck-import`, { token: SS().ctx.token, rev: D.rev, cards });
        SS().toast('Paquet importé');
      } catch (x) { err.textContent = x.message || 'Fichier invalide.'; }
    } });
    editorEl = h('div', { class: 'card stack editor' },
      h('div', { class: 'players-head' }, h('h3', {}, 'Éditeur de paquet perso'), h('span', {}, `${D.cards.length}/60 cartes`)),
      h('div', { class: 'editor-grid' },
        h('div', { class: 'stack' },
          h('label', { class: 'field' }, h('span', { class: 'label' }, 'Titre'),
            h('input', { class: 'input', maxlength: 50, value: e.title, oninput: ev => { e.title = ev.target.value; } })),
          h('label', { class: 'field' }, h('span', { class: 'label' }, 'Description (facultatif)'),
            h('input', { class: 'input', maxlength: 140, value: e.desc, oninput: ev => { e.desc = ev.target.value; } })),
          h('div', { class: 'editor-row' },
            h('label', { class: 'field' }, h('span', { class: 'label' }, 'Catégorie'),
              h('select', { class: 'input', onchange: ev => { e.cat = ev.target.value; SS().renderRoom(); } },
                Object.entries(cats).map(([k, v]) => h('option', { value: k, selected: e.cat === k || null }, v)))),
            h('label', { class: 'field', style: 'max-width:110px' }, h('span', { class: 'label' }, 'Emoji'),
              h('input', { class: 'input', maxlength: 8, value: e.emoji, oninput: ev => { e.emoji = ev.target.value; } }))),
          h('label', { class: 'field' }, h('span', { class: 'label' }, 'Image (PNG, JPEG, WebP, GIF · 5 Mo max)'), file),
          e.preview || (e.id && e.hadImg) ? h('button', { class: 'btn ghost small', type: 'button', onclick: () => { e.img = null; e.preview = null; e.hadImg = false; SS().renderRoom(); } }, 'Retirer l\'image') : null,
          err,
          h('div', { class: 'bar-actions', style: 'justify-content:flex-start' },
            h('button', { class: 'btn accent', type: 'button', onclick: save }, e.id ? 'Enregistrer les modifications' : 'Ajouter la carte'),
            e.id ? h('button', { class: 'btn ghost', type: 'button', onclick: () => { editing = null; SS().renderRoom(); } }, 'Annuler') : null),
        ),
        h('div', { class: 'editor-preview' }, h('span', { class: 'label' }, 'Aperçu'), previewNode),
      ),
      D.cards.length ? h('div', { class: 'hand' }, D.cards.map(c => h('div', { class: 'deck-item' },
        cardView(c),
        h('div', { class: 'bar-actions' },
          h('button', { class: 'btn ghost small', type: 'button', onclick: () => { editing = { id: c.id, title: c.title, desc: c.desc, cat: c.cat, emoji: c.emoji, hadImg: c.img }; SS().renderRoom(); } }, 'Modifier'),
          h('button', { class: 'btn ghost small', type: 'button', onclick: async () => {
            if (!confirm(`Supprimer « ${c.title} » ?`)) return;
            try { await SS().api(`/rooms/${S().code}/pr-card-del`, { token: SS().ctx.token, rev: D.rev, id: c.id }); }
            catch (x) { SS().toast(x.message); }
          } }, 'Supprimer'))))) : h('p', { class: 'hint' }, 'Aucune carte perso pour l\'instant.'),
      h('div', { class: 'bar-actions', style: 'justify-content:flex-start' },
        h('button', { class: 'btn ghost small', type: 'button', onclick: exportDeck, disabled: !D.cards.length || null }, '⬇️ Exporter (fichier)'),
        h('label', { class: 'btn ghost small' }, '⬆️ Importer', h('span', { class: 'sr' }, importInput))),
      h('p', { class: 'hint' }, 'Les cartes perso sont gardées tant que le serveur tourne. Exporte ton paquet pour le réimporter plus tard.'),
    );
    return editorEl;
  }

  function lobbyParts() {
    return [lookCard(), rolesCard(), planCard(), settingsCard(), editorCard()].filter(Boolean);
  }

  // ======================================================================
  // SALLE D'AUDIENCE (montée une fois par procès, mise à jour sur place)
  // ======================================================================
  function view(key) {
    const cache = {};      // champs de saisie conservés entre les mises à jour
    let selectedCard = null;
    let tab = 'salle';
    const left = h('div', { class: 'court-left' });
    const top = h('div', { class: 'court-top' });
    const timer = h('span', { class: 'timer' });

    // --- chat ---
    const lists = { salle: h('div', { class: 'chat-list' }), prive: h('div', { class: 'chat-list' }) };
    const shown = { salle: 0, prive: 0 };
    const stick = { salle: true, prive: true };
    Object.entries(lists).forEach(([k, el]) => el.addEventListener('scroll', () => { stick[k] = el.scrollHeight - el.scrollTop - el.clientHeight < 60; }));
    const tabs = h('div', { class: 'chat-tabs' });
    const chatInput = h('input', { class: 'input', maxlength: 300, autocomplete: 'off', enterkeyhint: 'send', placeholder: 'Écris à la cour…' });
    const muteNote = h('p', { class: 'mute-note', hidden: true });
    const chatForm = h('form', { class: 'chat-form', onsubmit: async ev => {
      ev.preventDefault();
      const text = chatInput.value.trim(); if (!text) return;
      try {
        await SS().api(`/rooms/${S().code}/pr-chat`, { token: SS().ctx.token, text, private: tab === 'prive' });
        chatInput.value = ''; stick[tab] = true;
      } catch (x) { SS().toast(x.message); }
    } }, chatInput, h('button', { class: 'btn accent small', type: 'submit' }, 'Envoyer'));
    const reactBar = h('div', { class: 'react-bar' });
    const chatBox = h('div', { class: 'list-slot' });
    const chatCard = h('div', { class: 'card chat court-chat' }, tabs, chatBox, muteNote, chatForm, reactBar);

    function msgNode(m) {
      if (!m.pid) return h('div', { class: 'msg system k-' + (m.kind || 'system') }, m.text);
      const p = byId(m.pid) || { id: m.pid, name: '???' };
      const T = PRS().trial;
      const role = T ? (T.roles[m.pid] || 'jure') : 'jure';
      return h('div', { class: 'msg role-msg-' + role + (m.pid === S().you ? ' mine' : '') },
        mouf(p, 30),
        h('div', { class: 'bubble' }, h('span', { class: 'who' }, `${p.name} · ${ROLE_INFO[role].label}`), h('span', { class: 'txt' }, m.text)));
    }

    function persistent(name, factory) { if (!cache[name]) cache[name] = factory(); return cache[name]; }

    const el = h('div', { class: 'room court' }, top, h('div', { class: 'court-grid' }, left, chatCard));

    function tick() {
      const T = PRS().trial; if (!T) return;
      if (!T.endsAt) { timer.hidden = true; return; }
      timer.hidden = false;
      const left = Math.max(0, Math.ceil((T.endsAt - (Date.now() + SS().clockOffset)) / 1000));
      timer.textContent = `⏱ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
      timer.classList.toggle('urgent', left <= 15);
    }

    function update() {
      const T = PRS().trial; if (!T) return;
      const M = me();
      const myRole = M.role || 'jure';
      const judge = S().you === T.judgeId || (isHost() && !(byId(T.judgeId) || {}).connected);
      const hearing = ['preuves', 'debat', 'temoignages'].includes(T.stage);
      const stIdx = STEPS.findIndex(s => s[0] === T.stage);

      // --- bandeau d'étapes ---
      top.replaceChildren(
        h('div', { class: 'stepper' }, STEPS.map(([k, label], i) => h('span', { class: 'step' + (i < stIdx ? ' done' : '') + (i === stIdx ? ' now' : '') }, h('i', {}, String(i + 1)), label))),
        h('div', { class: 'court-meta' }, h('span', { class: 'my-role' }, 'Ton rôle : ', roleChip(myRole)), timer),
      );

      // garder le focus d'un champ en cours d'écriture
      const active = document.activeElement;
      const keep = left.contains(active) ? { el: active, s: active.selectionStart, e: active.selectionEnd } : null;

      // --- dossier de l'affaire ---
      const accused = byId(T.accusedId);
      const caseCard = h('div', { class: 'card case-file' },
        h('div', { class: 'case-head' },
          h('div', { class: 'case-accused' }, mouf(accused, 76, '😰'),
            h('div', {}, h('span', { class: 'label' }, `Affaire n° ${S().round} · le peuple contre`), h('div', { class: 'accused-name' }, accused ? accused.name : '???'))),
        ),
        T.accusation
          ? h('blockquote', { class: 'charge' }, '« ', T.accusation, ' »')
          : h('p', { class: 'hint' }, `${nameOf(Object.keys(T.roles).find(id => T.roles[id] === 'procureur'))} (procureur) rédige l'accusation…`),
        T.complaint ? h('p', { class: 'complaint' }, '😤 Plainte : « ', T.complaint, ' »') : null,
        T.speaker ? h('div', { class: 'speaker' }, mouf(byId(T.speaker), 34), h('span', {}, h('b', {}, nameOf(T.speaker)), ' a la parole')) : null,
        h('div', { class: 'cast' }, S().players.filter(p => p.connected || T.roles[p.id]).map(p => {
          const r = T.roles[p.id] || 'jure';
          const muted = T.muted[p.id];
          return h('div', { class: 'cast-item' + (p.connected ? '' : ' off') + (p.id === S().you ? ' me' : '') },
            mouf(p, 40), h('span', { class: 'cast-name' }, p.name + (muted ? ' 🤐' : '') + (T.stage === 'vote' && T.votedIds.includes(p.id) ? ' ✓' : '')), roleChip(r));
        })),
      );

      // --- panneau d'action selon le rôle ---
      const panel = [];
      const info = ROLE_INFO[myRole];
      if (T.stage === 'accusation') {
        if (myRole === 'procureur' || (judge && !(byId(Object.keys(T.roles).find(id => T.roles[id] === 'procureur')) || {}).connected)) {
          const form = persistent('acc', () => {
            const ta = h('textarea', { class: 'input', rows: 2, maxlength: 160, placeholder: 'ex : avoir volé toutes les cuillères de la cantine' });
            const f = h('form', { class: 'stack', onsubmit: async ev => {
              ev.preventDefault();
              try { await SS().api(`/rooms/${S().code}/pr-accuse`, { token: SS().ctx.token, text: ta.value }); } catch (x) { SS().toast(x.message); }
            } }, h('label', { class: 'field' }, h('span', { class: 'label' }, `${accused ? accused.name : 'L\'accusé·e'} est accusé·e de…`), ta),
              h('button', { class: 'btn accent', type: 'submit' }, '📜 Prononcer l\'accusation'));
            f._ta = ta; return f;
          });
          panel.push(h('div', { class: 'card stack' }, h('h3', {}, '👉 À toi de formuler l\'accusation'),
            M.suggestions ? h('div', { class: 'suggest' }, h('span', { class: 'label' }, 'Idées'), M.suggestions.map(sug =>
              h('button', { class: 'chip-btn', type: 'button', onclick: () => { form._ta.value = sug; form._ta.focus(); } }, sug))) : null,
            form));
        } else if (judge) {
          panel.push(h('div', { class: 'card stack' }, h('h3', {}, '⚖️ Le procureur rédige'),
            h('p', { class: 'hint' }, 'Si ça traîne, tu peux tirer une accusation au hasard.'),
            h('button', { class: 'btn ghost', onclick: () => act('pr-accuse', { random: true }) }, '🎲 Accusation au hasard')));
        } else {
          panel.push(h('div', { class: 'card stack center-text' }, h('h3', {}, `${info.emoji} Tu es ${info.label}`), h('p', { class: 'hint' }, info.desc),
            h('div', { class: 'waiting' }, h('div', { class: 'spinner' }), h('span', { class: 'dots' }, 'Le procureur prépare l\'accusation'))));
        }
        if (myRole === 'plaignant') panel.push(complaintForm());
      } else if (hearing) {
        // contrôles du juge
        if (judge) {
          panel.push(h('div', { class: 'card stack judge-panel' },
            h('h3', {}, '⚖️ Contrôle du procès'),
            h('div', { class: 'segmented' }, ['preuves', 'debat', 'temoignages'].map(st => h('button', { class: 'seg' + (T.stage === st ? ' on' : ''), onclick: () => act('pr-stage', { stage: st }) }, STEPS.find(s => s[0] === st)[1]))),
            h('div', { class: 'bar-actions', style: 'justify-content:flex-start' },
              h('button', { class: 'btn accent small', onclick: () => act('pr-stage', { stage: 'vote' }) }, '🗳 Lancer le vote'),
              h('button', { class: 'btn ghost small', onclick: () => act('pr-extend') }, '+1 min'),
              T.speaker ? h('button', { class: 'btn ghost small', onclick: () => act('pr-give', { pid: null }) }, 'Reprendre la parole') : null),
            T.floorQueue.length ? h('div', { class: 'stack' }, h('span', { class: 'label' }, '✋ Demandes de parole'),
              h('div', { class: 'chips' }, T.floorQueue.map(id => h('button', { class: 'chip-btn', onclick: () => act('pr-give', { pid: id }) }, `🎙 ${nameOf(id)}`)))) : h('p', { class: 'hint' }, 'Aucune demande de parole.'),
            h('div', { class: 'stack' }, h('span', { class: 'label' }, 'Donner la parole à'),
              h('div', { class: 'chips' }, S().players.filter(p => p.connected && p.id !== S().you).map(p => h('button', { class: 'chip-btn' + (T.speaker === p.id ? ' on' : ''), onclick: () => act('pr-give', { pid: p.id }) }, p.name)))),
          ));
        } else {
          const asked = T.floorQueue.includes(S().you);
          panel.push(h('div', { class: 'bar-actions', style: 'justify-content:flex-start' },
            h('button', { class: 'btn ' + (asked ? 'ghost' : ''), onclick: () => act('pr-floor') }, asked ? '✋ Parole demandée (annuler)' : '✋ Demander la parole'),
            T.speaker === S().you ? h('span', { class: 'ok-note' }, '🎙 Tu as la parole !') : null));
        }
        // main de cartes
        if (M.hand && M.hand.length) {
          const note = persistent('note', () => h('input', { class: 'input', maxlength: 200, placeholder: 'Ton argument (facultatif) : pourquoi cette preuve prouve tout…' }));
          if (selectedCard && !M.hand.some(c => c.id === selectedCard)) selectedCard = null;
          panel.push(h('div', { class: 'card stack' },
            h('div', { class: 'players-head' }, h('h3', {}, '🃏 Tes cartes de preuve'), h('span', {}, `${M.hand.length} en main`)),
            h('div', { class: 'hand' }, M.hand.map(c => cardView(c, { selected: selectedCard === c.id, onclick: () => { selectedCard = selectedCard === c.id ? null : c.id; update(); } }))),
            selectedCard ? h('div', { class: 'stack' }, note,
              h('button', { class: 'btn accent', onclick: async () => {
                try { await SS().api(`/rooms/${S().code}/pr-play`, { token: SS().ctx.token, cardId: selectedCard, note: note.value }); note.value = ''; selectedCard = null; }
                catch (x) { SS().toast(x.message); }
              } }, '📎 Présenter cette preuve')) : h('p', { class: 'hint' }, 'Touche une carte pour la sélectionner, puis présente-la à la cour.'),
          ));
        }
        if (myRole === 'journaliste') panel.push(articleForm());
        if (myRole === 'temoin') panel.push(testimonyForm());
        if (myRole === 'plaignant' && !T.complaint) panel.push(complaintForm());
        if ((myRole === 'huissier' && PRS().settings.mute) || judge) panel.push(muteCard(T));
      } else if (T.stage === 'vote') {
        const voter = T.voterIds.includes(S().you);
        panel.push(h('div', { class: 'card stack center-text' },
          h('h2', { class: 'q-title', style: 'font-size:clamp(24px,4vw,34px)' }, voter ? 'Ton vote, juré·e ?' : 'Le jury délibère…'),
          voter ? h('div', { class: 'jury' + (M.myVote ? ' has-vote' : '') },
            h('button', { class: 'jury-btn guilty' + (M.myVote === 'coupable' ? ' on' : ''), onclick: () => act('pr-vote', { choice: 'coupable' }) }, h('span', {}, '🔨'), 'Coupable'),
            h('button', { class: 'jury-btn innocent' + (M.myVote === 'innocent' ? ' on' : ''), onclick: () => act('pr-vote', { choice: 'innocent' }) }, h('span', {}, '🕊'), 'Non coupable')) : null,
          h('p', { class: 'vote-status' }, `${T.votedIds.length}/${T.voterIds.length} juré·e·s ont voté · les votes restent secrets`),
          judge ? h('button', { class: 'btn ghost small', onclick: () => act('pr-close-vote') }, 'Clore le vote maintenant') : null,
        ));
      } else if (T.stage === 'verdict') {
        const r = T.result || { guilty: 0, innocent: 0, abstain: [] };
        const tally = h('div', { class: 'tally' },
          h('div', { class: 'tg' }, h('b', {}, String(r.guilty)), 'coupable'),
          h('div', { class: 'ti' }, h('b', {}, String(r.innocent)), 'non coupable'),
          r.abstain.length ? h('div', { class: 'ta' }, h('b', {}, String(r.abstain.length)), 'abstention') : null);
        if (judge) {
          const custom = persistent('sentence', () => h('input', { class: 'input', maxlength: 120, placeholder: 'Ou invente ta propre peine…' }));
          let chosen = cache.chosen || (T.sentences && T.sentences[0]);
          panel.push(h('div', { class: 'card stack' },
            h('h3', {}, '🔨 Rends ton verdict'),
            r.guilty + r.innocent + r.abstain.length ? tally : h('p', { class: 'hint' }, 'Pas de jury : tu décides seul·e.'),
            h('span', { class: 'label' }, 'Peine en cas de culpabilité'),
            h('div', { class: 'chips' }, (T.sentences || []).map(sn => h('button', { class: 'chip-btn' + (chosen === sn ? ' on' : ''), onclick: () => { cache.chosen = sn; custom.value = ''; update(); } }, sn))),
            custom,
            h('div', { class: 'jury' },
              h('button', { class: 'jury-btn guilty', onclick: () => act('pr-verdict', { guilty: true, sentence: custom.value.trim() || chosen }) }, h('span', {}, '🔨'), 'COUPABLE'),
              h('button', { class: 'jury-btn innocent', onclick: () => act('pr-verdict', { guilty: false }) }, h('span', {}, '🕊'), 'NON COUPABLE')),
            h('p', { class: 'hint' }, 'Sans décision à la fin du temps, le jury l\'emporte (égalité = non coupable).'),
          ));
        } else {
          panel.push(h('div', { class: 'card stack center-text' }, h('h2', { class: 'q-title', style: 'font-size:clamp(24px,4vw,34px)' }, `${nameOf(T.judgeId)} délibère…`), tally,
            h('div', { class: 'waiting' }, h('div', { class: 'spinner' }), h('span', { class: 'dots' }, 'Silence dans la salle'))));
        }
      }

      // --- preuves présentées ---
      const evidence = T.evidence.length ? h('div', { class: 'card stack' },
        h('div', { class: 'players-head' }, h('h3', {}, '🗂 Preuves présentées'), h('span', {}, String(T.evidence.length))),
        h('div', { class: 'evidence' }, T.evidence.slice().reverse().map(e => h('div', { class: 'ev-item' },
          cardView(e.card, { status: e.status }),
          h('div', { class: 'ev-meta' },
            h('span', { class: 'ev-by' }, mouf(byId(e.by), 24), `${nameOf(e.by)} · ${ROLE_INFO[e.role] ? ROLE_INFO[e.role].label : ''}`),
            e.note ? h('span', { class: 'ev-note' }, '« ', e.note, ' »') : null,
            h('span', { class: 'ev-status st-' + e.status }, e.status === 'admise' ? '✅ Admise' : e.status === 'rejete' ? '❌ Rejetée' : '⏳ En attente du juge'),
            judge && hearing ? h('div', { class: 'bar-actions', style: 'justify-content:flex-start' },
              h('button', { class: 'btn ghost small', onclick: () => act('pr-rule', { id: e.id, status: 'admise' }) }, 'Admettre'),
              h('button', { class: 'btn ghost small', onclick: () => act('pr-rule', { id: e.id, status: 'rejete' }) }, 'Rejeter')) : null,
          ))))) : null;

      left.replaceChildren(caseCard, ...panel.filter(Boolean), ...(evidence ? [evidence] : []));

      if (keep && document.contains(keep.el)) {
        keep.el.focus({ preventScroll: true });
        try { if (keep.s != null) keep.el.setSelectionRange(keep.s, keep.e); } catch {}
      }

      // --- chat ---
      const hasPrivate = Array.isArray(M.privateChat);
      if (!hasPrivate && tab === 'prive') tab = 'salle';
      tabs.replaceChildren(...[
        h('button', { class: 'chat-tab' + (tab === 'salle' ? ' on' : ''), type: 'button', onclick: () => { tab = 'salle'; update(); } }, '🏛 Salle d\'audience'),
        hasPrivate ? h('button', { class: 'chat-tab' + (tab === 'prive' ? ' on' : ''), type: 'button', onclick: () => { tab = 'prive'; update(); } }, `🔒 Privé avec ${nameOf(myRole === 'accuse' ? Object.keys(T.roles).find(id => T.roles[id] === 'defense') : T.accusedId)}`) : null,
      ].filter(Boolean));
      const feed = (k, msgs) => {
        const list = lists[k];
        const fresh = msgs.filter(m => m.id > shown[k]);
        if (fresh.length) {
          fresh.forEach(m => list.append(msgNode(m)));
          shown[k] = fresh[fresh.length - 1].id;
          while (list.children.length > 250) list.firstChild.remove();
          if (stick[k]) requestAnimationFrame(() => { list.scrollTop = list.scrollHeight; });
        }
      };
      feed('salle', T.chat);
      if (hasPrivate) feed('prive', M.privateChat);
      if (chatBox.firstChild !== lists[tab]) { chatBox.replaceChildren(lists[tab]); requestAnimationFrame(() => { lists[tab].scrollTop = lists[tab].scrollHeight; }); }
      chatInput.placeholder = tab === 'prive' ? 'Message privé (seul·e ton avocat·e / client·e le voit)' : 'Écris à la cour…';
      const mutedUntil = T.muted[S().you];
      muteNote.hidden = !mutedUntil;
      if (mutedUntil) muteNote.textContent = '🤐 Tu es réduit·e au silence quelques secondes.';
      reactBar.replaceChildren(...(PRS().reactions || []).map(em => h('button', { class: 'react-btn', type: 'button', 'aria-label': 'Réagir ' + em, onclick: () => act('pr-react', { emoji: em }) }, em)));
      tick();
    }

    function complaintForm() {
      const f = persistent('complaint', () => {
        const ta = h('textarea', { class: 'input', rows: 2, maxlength: 200, placeholder: 'ex : Il·elle a mangé mon yaourt, et ce n\'était pas la première fois.' });
        return h('form', { class: 'stack', onsubmit: async ev => {
          ev.preventDefault();
          try { await SS().api(`/rooms/${S().code}/pr-complaint`, { token: SS().ctx.token, text: ta.value }); ta.value = ''; } catch (x) { SS().toast(x.message); }
        } }, ta, h('button', { class: 'btn', type: 'submit' }, 'Déposer ma plainte'));
      });
      return h('div', { class: 'card stack' }, h('h3', {}, '😤 Pourquoi portes-tu plainte ?'), f);
    }
    function articleForm() {
      const f = persistent('article', () => {
        const t1 = h('input', { class: 'input', maxlength: 80, placeholder: 'Gros titre : « L\'accusé·e aperçu·e avec 40 cuillères »' });
        const t2 = h('input', { class: 'input', maxlength: 200, placeholder: 'Chapô (facultatif)' });
        return h('form', { class: 'stack', onsubmit: async ev => {
          ev.preventDefault();
          try { await SS().api(`/rooms/${S().code}/pr-article`, { token: SS().ctx.token, title: t1.value, text: t2.value }); t1.value = ''; t2.value = ''; } catch (x) { SS().toast(x.message); }
        } }, t1, t2, h('button', { class: 'btn', type: 'submit' }, '📰 Publier (devient une preuve)'));
      });
      return h('div', { class: 'card stack' }, h('h3', {}, '📰 Écrire un article'), h('p', { class: 'hint' }, 'Tu peux aussi présenter les articles de ta main ci-dessus.'), f);
    }
    function testimonyForm() {
      const f = persistent('testimony', () => {
        const ta = h('textarea', { class: 'input', rows: 2, maxlength: 220, placeholder: 'Ce soir-là, j\'ai vu…' });
        return h('form', { class: 'stack', onsubmit: async ev => {
          ev.preventDefault();
          try { await SS().api(`/rooms/${S().code}/pr-testify`, { token: SS().ctx.token, text: ta.value }); ta.value = ''; } catch (x) { SS().toast(x.message); }
        } }, ta, h('button', { class: 'btn', type: 'submit' }, '🗣️ Témoigner (devient une preuve)'));
      });
      return h('div', { class: 'card stack' }, h('h3', {}, '🗣️ Ta déposition'), f);
    }
    function muteCard(T) {
      return h('div', { class: 'card stack' }, h('h3', {}, '🤐 Silence dans la salle !'),
        h('div', { class: 'chips' }, S().players.filter(p => p.connected && p.id !== T.judgeId && p.id !== S().you).map(p =>
          h('button', { class: 'chip-btn', onclick: () => act('pr-mute', { pid: p.id }) }, `Faire taire ${p.name}`))),
        h('p', { class: 'hint' }, 'Bloque son chat 30 secondes.'));
    }

    return { key, el, update, tick };
  }

  // ======================================================================
  // RÉSUMÉ DU PROCÈS
  // ======================================================================
  function resume() {
    const T = PRS().trial, M = me();
    const v = T.verdict || {};
    const r = T.result || { guilty: 0, innocent: 0, abstain: [] };
    const score = PRS().settings.score;
    const last = S().round >= PRS().rounds;
    const canNext = isHost() || S().you === T.judgeId;
    const voters = Object.entries(T.votes || {});
    return h('div', { class: 'room' },
      h('div', { class: 'card verdict-card ' + (v.guilty ? 'guilty' : 'innocent') },
        h('div', { class: 'case-accused', style: 'justify-content:center' }, mouf(byId(T.accusedId), 90, v.guilty ? '😵' : '😎')),
        h('span', { class: 'label' }, `Affaire n° ${S().round} · ${nameOf(T.accusedId)}`),
        h('blockquote', { class: 'charge small' }, '« ', T.accusation || '', ' »'),
        h('div', { class: 'stamp' }, v.guilty ? 'Coupable' : 'Non coupable'),
        v.sentence ? h('p', { class: 'verdict-sub' }, '⚖️ ', v.sentence) : null,
        h('p', { class: 'hint' }, `Verdict rendu par ${nameOf(T.judgeId)}${v.auto ? ' (temps écoulé : le jury a tranché)' : ''}.`),
      ),
      h('div', { class: 'card stack' }, h('h3', {}, '📝 Le résumé de la cour'), h('p', { class: 'summary-text' }, T.summary || '')),
      h('div', { class: 'jury-cols' },
        h('div', { class: 'jury-col guilty' }, h('div', { class: 'jc-head' }, h('span', {}, '🔨 Coupable'), h('b', {}, String(r.guilty))),
          h('div', { class: 'chips' }, voters.filter(([, c]) => c === 'coupable').map(([id]) => h('span', { class: 'mini-p' }, mouf(byId(id), 22), nameOf(id))))),
        h('div', { class: 'jury-col innocent' }, h('div', { class: 'jc-head' }, h('span', {}, '🕊 Non coupable'), h('b', {}, String(r.innocent))),
          h('div', { class: 'chips' }, voters.filter(([, c]) => c === 'innocent').map(([id]) => h('span', { class: 'mini-p' }, mouf(byId(id), 22), nameOf(id)))))),
      r.abstain.length ? h('p', { class: 'abstain' }, `Pas de vote à temps : ${r.abstain.map(nameOf).join(', ')}`) : null,
      T.evidence.length ? h('div', { class: 'card stack' }, h('h3', {}, `🗂 Preuves jouées (${T.evidence.length})`),
        h('div', { class: 'hand' }, T.evidence.map(e => h('div', { class: 'deck-item' }, cardView(e.card, { status: e.status }), h('span', { class: 'hint' }, `${nameOf(e.by)} · ${e.status === 'rejete' ? '❌ rejetée' : e.status === 'admise' ? '✅ admise' : '⏳'}`))))) : null,
      score ? h('div', { class: 'card stack' },
        h('div', { class: 'players-head' }, h('h3', {}, '⭐ Qui a été le plus convaincant ou le plus drôle ?'), h('span', {}, `${T.mvpCount} vote(s)`)),
        h('div', { class: 'target-grid' + (M.myMvp ? ' has-vote' : '') }, S().players.filter(p => p.connected && p.id !== S().you).map(p =>
          h('button', { class: 'target' + (M.myMvp === p.id ? ' on' : ''), onclick: () => act('pr-mvp', { pid: p.id }) }, mouf(p, 52), h('span', {}, p.name)))),
        T.winnerLawyer ? h('p', { class: 'hint' }, `+1 pour ${nameOf(T.winnerLawyer)}, avocat·e du camp gagnant.`) : null,
        scoreTable(PRS().scores)) : null,
      h('div', { class: 'bar-actions' },
        canNext ? h('button', { class: 'btn accent', style: 'min-width:240px', onclick: () => act('next') }, last ? '🏆 Voir les résultats finaux' : 'Procès suivant → (rôles tournants)') : h('div', { class: 'waiting' }, h('div', { class: 'spinner' }), h('span', { class: 'dots' }, 'Le juge appelle la prochaine affaire')),
        isHost() && !last ? h('button', { class: 'btn ghost', onclick: () => act('pr-shuffle') }, '🔀 Mélanger les rôles') : null),
    );
  }

  function scoreTable(scores) {
    const rows = S().players.map(p => ({ p, n: scores[p.id] || 0 })).sort((a, b) => b.n - a.n);
    return h('ul', { class: 'record' }, rows.map((r, i) => h('li', {},
      h('span', { class: 'rank' }, r.n && i === 0 ? '🏆' : String(i + 1)), mouf(r.p, 30), h('span', { class: 'rname' }, r.p.name), h('span', {}), h('span', { class: 'pts' }, `${r.n} pt${r.n > 1 ? 's' : ''}`))));
  }

  // ======================================================================
  // RÉSULTATS FINAUX
  // ======================================================================
  function final() {
    const F = S().final || {};
    const hist = F.history || [];
    const scores = F.scores || {};
    const best = Math.max(0, ...S().players.map(p => scores[p.id] || 0));
    const champs = S().players.filter(p => best && (scores[p.id] || 0) === best);
    const convicted = hist.filter(x => x.verdict && x.verdict.guilty).length;
    return [
      h('div', { class: 'card stack center-text qdn-result' },
        h('span', { class: 'label' }, `Fin de session · ${hist.length} procès`),
        h('div', { class: 'podium' }, (champs.length ? champs : []).map(p => mouf(p, 96, '🏆'))),
        h('div', { class: 'verdict' }, F.score && champs.length ? `${champs.map(p => p.name).join(' & ')} ${champs.length > 1 ? 'remportent' : 'remporte'} la session !` : 'La cour est levée !'),
        h('p', { class: 'hint' }, `${convicted} condamnation${convicted > 1 ? 's' : ''}, ${hist.length - convicted} acquittement${hist.length - convicted > 1 ? 's' : ''}.`)),
      F.score ? h('div', { class: 'card' }, h('div', { class: 'players-head' }, h('h3', {}, 'Classement'), h('span', {}, 'meilleurs arguments + avocats gagnants')), scoreTable(scores)) : null,
      hist.length ? h('div', { class: 'card stack' }, h('h3', {}, 'Les procès'),
        h('ul', { class: 'other-charges' }, hist.map(x => h('li', {},
          h('span', { class: 'txt' }, h('b', {}, `${nameOf(x.accusedId)} — ${x.verdict && x.verdict.guilty ? 'COUPABLE' : 'non coupable'}`), ` · « ${x.accusation || '?'} »`),
          x.verdict && x.verdict.sentence ? h('span', { class: 'by' }, '⚖️ ' + x.verdict.sentence) : null,
          h('span', { class: 'by' }, x.summary || ''))))) : null,
    ].filter(Boolean);
  }

  window.ProcesUI = { ROLE_INFO, lobbyParts, view, resume, final, react, mouf };
})();
