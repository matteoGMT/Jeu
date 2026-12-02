/* Mascottes « moufles » dessinées en SVG — création originale pour Objection, Moufle ! */
(() => {
  'use strict';
  const OPTIONS = {
    color: ['#ff6b5b', '#ffb547', '#c6f432', '#4ade80', '#2dd4bf', '#7cc4ff', '#a78bfa', '#ff7ad9', '#f5f0e6', '#8b7355'],
    pattern: { uni: 'Uni', rayures: 'Rayures', pois: 'Pois', carreaux: 'Carreaux', zigzag: 'Zigzag' },
    accessory: { aucun: 'Aucun', melon: 'Chapeau melon', lunettes: 'Lunettes', noeud: 'Nœud pap', moustache: 'Moustache', couronne: 'Couronne', bonnet: 'Bonnet' },
    expression: { content: 'Content', fache: 'Fâché', choque: 'Choqué', malin: 'Malin', blase: 'Blasé' },
  };
  let uid = 0;

  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const c = v => Math.max(0, Math.min(255, v + amt));
    return '#' + [c(n >> 16), c((n >> 8) & 255), c(n & 255)].map(v => v.toString(16).padStart(2, '0')).join('');
  }

  function patternDef(id, kind, color) {
    const dark = shade(color, -45);
    switch (kind) {
      case 'rayures': return `<pattern id="${id}" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="${color}"/><rect width="12" height="5" fill="${dark}"/></pattern>`;
      case 'pois': return `<pattern id="${id}" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="${color}"/><circle cx="7" cy="7" r="2.6" fill="${dark}"/></pattern>`;
      case 'carreaux': return `<pattern id="${id}" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="${color}"/><rect width="8" height="8" fill="${dark}" opacity=".55"/><rect x="8" y="8" width="8" height="8" fill="${dark}" opacity=".55"/></pattern>`;
      case 'zigzag': return `<pattern id="${id}" width="14" height="10" patternUnits="userSpaceOnUse"><rect width="14" height="10" fill="${color}"/><path d="M0 7 L3.5 3 L7 7 L10.5 3 L14 7" stroke="${dark}" stroke-width="2.2" fill="none"/></pattern>`;
      default: return '';
    }
  }

  function face(expr) {
    const eye = (x, y) => `<circle cx="${x}" cy="${y}" r="5.2" fill="#fff"/><circle cx="${x + 1}" cy="${y + 1}" r="2.6" fill="#14111a"/>`;
    const ink = 'stroke="#14111a" stroke-width="3" stroke-linecap="round" fill="none"';
    switch (expr) {
      case 'fache': return eye(46, 58) + eye(64, 58) + `<path d="M39 49 L51 53" ${ink}/><path d="M71 49 L59 53" ${ink}/><path d="M47 77 Q55 71 63 77" ${ink}/>`;
      case 'choque': return eye(46, 57) + eye(64, 57) + `<ellipse cx="55" cy="76" rx="5" ry="6.5" fill="#14111a"/>`;
      case 'malin': return eye(46, 58) + `<path d="M59 58 L69 57" ${ink}/><path d="M45 73 Q56 81 66 71" ${ink}/>`;
      case 'blase': return `<path d="M41 58 L51 58" ${ink}/><path d="M59 58 L69 58" ${ink}/><path d="M48 75 L62 75" ${ink}/>`;
      default: return eye(46, 57) + eye(64, 57) + `<path d="M45 71 Q55 81 65 71" ${ink}/><circle cx="38" cy="68" r="3.5" fill="#ff7a9a" opacity=".55"/><circle cx="72" cy="68" r="3.5" fill="#ff7a9a" opacity=".55"/>`;
    }
  }

  function accessory(kind) {
    switch (kind) {
      case 'melon': return `<ellipse cx="56" cy="27" rx="26" ry="5" fill="#4a4152" stroke="#f5f0e6" stroke-width="1.5"/><path d="M38 27 Q38 6 56 6 Q74 6 74 27 Z" fill="#4a4152" stroke="#f5f0e6" stroke-width="1.5"/><rect x="38" y="21" width="36" height="4" fill="#ff6b5b"/>`;
      case 'lunettes': return `<g stroke="#14111a" stroke-width="2.6" fill="rgba(255,255,255,.25)"><circle cx="46" cy="57" r="8.5"/><circle cx="64" cy="57" r="8.5"/><path d="M54.5 57 L55.5 57"/></g>`;
      case 'noeud': return `<g transform="translate(55 94)"><path d="M0 0 L-14 -8 L-14 8 Z" fill="#ff3d6e"/><path d="M0 0 L14 -8 L14 8 Z" fill="#ff3d6e"/><circle r="3.6" fill="#c41d4a"/></g>`;
      case 'moustache': return `<path d="M55 69 C49 64 39 66 36 73 C43 71 48 73 55 71 C62 73 67 71 74 73 C71 66 61 64 55 69 Z" fill="#14111a"/>`;
      case 'couronne': return `<path d="M36 30 L40 10 L48 22 L56 6 L64 22 L72 10 L76 30 Z" fill="#f5c451" stroke="#b8862c" stroke-width="1.5"/><circle cx="56" cy="20" r="2.6" fill="#ff3d6e"/>`;
      case 'bonnet': return `<path d="M33 34 Q33 8 56 8 Q79 8 79 34 Z" fill="#ff6b5b"/><rect x="31" y="29" width="50" height="8" rx="4" fill="#f5f0e6"/><circle cx="56" cy="7" r="6" fill="#f5f0e6"/>`;
      default: return '';
    }
  }

  function svg(look = {}, size = 48, opts = {}) {
    const color = OPTIONS.color.includes(look.color) ? look.color : OPTIONS.color[0];
    const pat = OPTIONS.pattern[look.pattern] ? look.pattern : 'uni';
    const id = 'mf' + (++uid);
    const fill = pat === 'uni' ? color : `url(#${id})`;
    const stroke = shade(color, -70);
    // corps de moufle : pouce à gauche, poignet côtelé en bas
    return `<svg class="moufle" viewBox="0 0 110 120" width="${size}" height="${size}" aria-hidden="true">
      <defs>${patternDef(id, pat, color)}</defs>
      <ellipse cx="55" cy="114" rx="30" ry="4" fill="rgba(0,0,0,.25)"/>
      <path d="M17 66 C9 58 12 44 22 44 C29 44 32 52 32 58 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
      <path d="M29 96 L29 52 C29 26 81 24 81 52 L81 96 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="25" y="92" width="60" height="18" rx="6" fill="${shade(color, -25)}" stroke="${stroke}" stroke-width="2.5"/>
      <g stroke="${stroke}" stroke-width="2" opacity=".5">${[35, 43, 51, 59, 67, 75].map(x => `<path d="M${x} 95 L${x} 107"/>`).join('')}</g>
      <rect x="38" y="44" width="34" height="42" rx="16" fill="rgba(255,255,255,.18)"/>
      ${face(OPTIONS.expression[look.expression] ? look.expression : 'content')}
      ${accessory(OPTIONS.accessory[look.accessory] ? look.accessory : 'aucun')}
      ${opts.badge ? `<text x="98" y="22" font-size="22" text-anchor="middle">${opts.badge}</text>` : ''}
    </svg>`;
  }

  function el(look, size, opts) {
    const span = document.createElement('span');
    span.className = 'moufle-wrap';
    span.innerHTML = svg(look, size, opts); // contenu généré ici, aucune donnée utilisateur brute
    return span;
  }

  function random() {
    const pick = a => a[Math.floor(Math.random() * a.length)];
    return {
      color: pick(OPTIONS.color),
      pattern: pick(Object.keys(OPTIONS.pattern)),
      accessory: pick(Object.keys(OPTIONS.accessory)),
      expression: pick(Object.keys(OPTIONS.expression)),
    };
  }

  window.Moufle = { OPTIONS, svg, el, random };
})();
