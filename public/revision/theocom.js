// Fini les bêtises — matière : Théories de la communication et de la transmission (ISFSC, séances 1 à 8)
// qcm : { q, a, wrong: [...], explain } — vf : { s, v: true|false, explain }
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else (root.REV_SUBJECTS = root.REV_SUBJECTS || []).push(factory());
})(typeof self !== 'undefined' ? self : this, function () {
  return {
 "key": "theocom",
 "label": "Théories de la communication",
 "emoji": "📡",
 "parts": [
  {
   "key": "trans",
   "label": "S1 · Transmission (Shannon, Lasswell…)",
   "emoji": "📶",
   "concepts": [],
   "qcm": [
    {
     "q": "D'où vient le mot « information » ?",
     "a": "Du latin informare, « donner une forme ».",
     "wrong": [
      "Du latin communicare, « rendre commun ».",
      "Du grec logos, « parole, discours ».",
      "De l'anglais to inform, apparu au XXe siècle avec la radio."
     ],
     "explain": "Informare = donner une forme. Le sens évolue ensuite vers s'informer, diffuser une nouvelle, puis le contenu médiatique.",
     "n": "Information (étymologie)"
    },
    {
     "q": "D'où vient le mot « communication » ?",
     "a": "Du latin communicare, « rendre commun ».",
     "wrong": [
      "Du latin informare, « donner une forme ».",
      "Du grec kommunikos, « transmettre un signal ».",
      "Du français « commune », le lieu où l'on se réunit."
     ],
     "explain": "Communicare (XIVe s.) = rendre commun ; puis accès/passage, transmission technique, médias de masse.",
     "n": "Communication (étymologie)"
    },
    {
     "q": "Comment Rieffel (1995) définit-il l'information ?",
     "a": "Un stock de données transformé par la communication.",
     "wrong": [
      "L'action d'échanger des messages et le résultat de cet échange.",
      "La réduction d'incertitude mesurée mathématiquement.",
      "Ce qui est neuf, vrai et important pour le public."
     ],
     "explain": "Rieffel : l'information est un stock de données transformé par la communication.",
     "n": "Information (étymologie)"
    },
    {
     "q": "Comment Rieffel et Balle définissent-ils la communication ?",
     "a": "L'action d'échanger des messages, et son résultat.",
     "wrong": [
      "Un stock de données transformé par un processus.",
      "La transmission d'un signal avec un minimum d'erreur.",
      "L'étude des distances entre interlocuteurs."
     ],
     "explain": "Rieffel (1995) & Balle (1998) : action d'échanger des messages + résultat de l'échange.",
     "n": "Communication (étymologie)"
    },
    {
     "q": "Quelles sont les 5 étapes de la préparation du discours dans la rhétorique d'Aristote ?",
     "a": "Inventio, dispositio, elocutio, memoria, actio.",
     "wrong": [
      "Ethos, logos, pathos, kairos, topos.",
      "Attention, intérêt, désir, action, fidélisation.",
      "Who, what, which channel, whom, what effect."
     ],
     "explain": "Trouver les arguments, les organiser, choisir le style, mémoriser, prononcer en public.",
     "n": "Rhétorique (Aristote)"
    },
    {
     "q": "Dans la rhétorique classique, à quoi correspond l'inventio ?",
     "a": "Trouver les arguments.",
     "wrong": [
      "Organiser les arguments.",
      "Choisir le style et les mots.",
      "Prononcer le discours en public."
     ],
     "explain": "Inventio = trouver ; dispositio = organiser ; elocutio = style ; memoria ; actio.",
     "n": "Rhétorique (Aristote)"
    },
    {
     "q": "Dans la rhétorique classique, à quoi correspond la dispositio ?",
     "a": "Organiser les arguments.",
     "wrong": [
      "Trouver les arguments.",
      "Mémoriser le discours.",
      "Choisir le style et les mots."
     ],
     "explain": "La dispositio est l'organisation du discours.",
     "n": "Rhétorique (Aristote)"
    },
    {
     "q": "Dans la rhétorique classique, à quoi correspond l'elocutio ?",
     "a": "Choisir le style et les mots.",
     "wrong": [
      "Prononcer le discours en public.",
      "Trouver les arguments.",
      "Organiser les parties du discours."
     ],
     "explain": "Elocutio = le style et le choix des mots.",
     "n": "Rhétorique (Aristote)"
    },
    {
     "q": "Dans la rhétorique classique, à quoi correspond l'actio (ou pronuntiatio) ?",
     "a": "Le prononcer en public.",
     "wrong": [
      "Mémoriser le discours.",
      "Trouver les arguments.",
      "Choisir les mots."
     ],
     "explain": "Actio/pronuntiatio = la prononciation devant le public.",
     "n": "Rhétorique (Aristote)"
    },
    {
     "q": "Quels sont les trois niveaux du contenu (message) dans la communication humaine ?",
     "a": "Le verbal, le para-verbal et le non-verbal.",
     "wrong": [
      "Le spatio-temporel, le culturel et le psychosociologique.",
      "Le technique, le sémantique et l'efficacité.",
      "Le digital, l'analogique et le symbolique."
     ],
     "explain": "Verbal = mots ; para-verbal = accent, intonation, prosodie ; non-verbal = gestes, regard, distances, tenues.",
     "n": "Verbal, para-verbal, non-verbal"
    },
    {
     "q": "L'intonation, l'accent et la prosodie relèvent de quel niveau du message ?",
     "a": "Le para-verbal.",
     "wrong": [
      "Le verbal.",
      "Le non-verbal.",
      "Le contexte culturel."
     ],
     "explain": "Le para-verbal concerne la voix : phonologie, intonation, accentuation.",
     "n": "Verbal, para-verbal, non-verbal"
    },
    {
     "q": "Les gestes, les mimiques, le regard et les tenues relèvent de quel niveau du message ?",
     "a": "Le non-verbal.",
     "wrong": [
      "Le para-verbal.",
      "Le verbal.",
      "Le contexte psychosociologique."
     ],
     "explain": "Le non-verbal : gestes, mimiques, postures, regard, distances, tenues.",
     "n": "Verbal, para-verbal, non-verbal"
    },
    {
     "q": "Selon DeVito (1993), quels sont les trois types de contexte ?",
     "a": "Spatio-temporel, culturel, psychosocial.",
     "wrong": [
      "Verbal, para-verbal et non-verbal.",
      "Technique, sémantique et efficacité.",
      "Intime, personnel et social."
     ],
     "explain": "Spatio-temporel (lieu, moment, durée), culturel (valeurs, normes), psychosociologique (statuts, humeurs, formalisme).",
     "n": "Contexte (DeVito)"
    },
    {
     "q": "Les statuts des interlocuteurs, leurs humeurs et le degré de formalisme relèvent de quel contexte (DeVito) ?",
     "a": "Le contexte psychosociologique.",
     "wrong": [
      "Le contexte culturel.",
      "Le contexte spatio-temporel.",
      "Le contexte technique."
     ],
     "explain": "Psychosociologique = statuts, humeurs, formalisme.",
     "n": "Contexte (DeVito)"
    },
    {
     "q": "Quel problème le modèle de Claude Shannon (1948) cherche-t-il à résoudre ?",
     "a": "Transmettre un signal par un canal avec le moins d'erreur.",
     "wrong": [
      "Comprendre comment le public interprète un message selon sa culture.",
      "Expliquer comment la propagande influence les foules.",
      "Décrire les rites d'interaction de la vie quotidienne."
     ],
     "explain": "Shannon travaille aux Bell Labs : modèle technique qui dissocie transmission et sens.",
     "n": "Modèle de Shannon"
    },
    {
     "q": "Quel est le schéma linéaire de Shannon ?",
     "a": "Source → émetteur → canal (+ bruit) → récepteur → destination.",
     "wrong": [
      "Émetteur → message → récepteur → feedback → émetteur.",
      "Qui → dit quoi → par quel canal → à qui → avec quel effet.",
      "Encodage → décodage → position de lecture."
     ],
     "explain": "Le bruit perturbe le signal dans le canal.",
     "n": "Modèle de Shannon"
    },
    {
     "q": "Que mesure l'« information » chez Shannon ?",
     "a": "La réduction d'incertitude : la surprise d'un message.",
     "wrong": [
      "La vérité et l'importance d'un message pour le public.",
      "Le nombre de personnes touchées par un message.",
      "La compréhension du sens par le récepteur."
     ],
     "explain": "Chez Shannon, un message absurde mais imprévisible contient beaucoup d'information.",
     "n": "Modèle de Shannon"
    },
    {
     "q": "Qu'est-ce que la redondance chez Shannon ?",
     "a": "La répétition d'éléments prévisibles, contre le bruit.",
     "wrong": [
      "Le bruit qui perturbe le canal.",
      "La part du message qui n'est pas comprise.",
      "Le retour d'information vers l'émetteur."
     ],
     "explain": "Redondance = moins d'information nouvelle, mais plus de résistance au bruit.",
     "n": "Redondance"
    },
    {
     "q": "Que dissocie strictement le modèle de Shannon ?",
     "a": "La transmission et le sens.",
     "wrong": [
      "L'émetteur et la source.",
      "Le verbal et le non-verbal.",
      "Le contenu et la relation."
     ],
     "explain": "Shannon s'intéresse au signal, pas au sens.",
     "n": "Modèle de Shannon"
    },
    {
     "q": "Quels sont les trois niveaux distingués par Warren Weaver (1949) ?",
     "a": "Technique, sémantique et efficacité.",
     "wrong": [
      "Verbal, para-verbal et non-verbal.",
      "Locutoire, illocutoire et perlocutoire.",
      "Cognitif, affectif et conatif."
     ],
     "explain": "Weaver élargit Shannon aux sciences humaines.",
     "n": "Weaver : 3 niveaux"
    },
    {
     "q": "Au niveau C de Weaver (efficacité), que regarde-t-on ?",
     "a": "Si le message modifie la conduite du récepteur.",
     "wrong": [
      "Si les symboles sont transmis avec précision.",
      "Si le sens est fidèlement véhiculé.",
      "Si le canal est exempt de bruit."
     ],
     "explain": "Niveau A technique, B sémantique, C efficacité.",
     "n": "Weaver : 3 niveaux"
    },
    {
     "q": "Quelles sont les 5 questions de Lasswell (1948) ?",
     "a": "Who, What, Which channel, Whom, What effect(s).",
     "wrong": [
      "Qui, quoi, où, quand, pourquoi.",
      "Inventio, dispositio, elocutio, memoria, actio.",
      "Attention, intérêt, désir, action, satisfaction."
     ],
     "explain": "Qui dit quoi, par quel canal, à qui, avec quels effets.",
     "n": "Modèle de Lasswell (5W)"
    },
    {
     "q": "Dans quel contexte Lasswell a-t-il élaboré son modèle ?",
     "a": "L'étude de la propagande.",
     "wrong": [
      "L'ingénierie des télécommunications.",
      "L'observation des familles en thérapie.",
      "L'étude des gestes et mimiques."
     ],
     "explain": "Lasswell étudie la propagande ; récepteur vu comme cible passive.",
     "n": "Modèle de Lasswell (5W)"
    },
    {
     "q": "Quelle critique peut-on faire au modèle de Lasswell ?",
     "a": "Il est linéaire : le récepteur est passif.",
     "wrong": [
      "Il oublie complètement l'émetteur.",
      "Il ne s'intéresse qu'aux gestes.",
      "Il est circulaire et trop complexe."
     ],
     "explain": "Schéma linéaire, unidirectionnel.",
     "n": "Modèle de Lasswell (5W)"
    },
    {
     "q": "Quelle notion Norbert Wiener (1948) introduit-il ?",
     "a": "Le feedback (rétroaction).",
     "wrong": [
      "Le bruit dans le canal.",
      "La double contrainte.",
      "La mise à l'agenda."
     ],
     "explain": "La cybernétique rompt avec la linéarité : dynamique circulaire et systémique.",
     "n": "Feedback (Wiener)"
    },
    {
     "q": "En quoi la cybernétique de Wiener rompt-elle avec les modèles précédents ?",
     "a": "Elle rend la communication circulaire.",
     "wrong": [
      "Elle supprime la notion d'émetteur.",
      "Elle mesure l'information en bits.",
      "Elle se limite aux médias de masse."
     ],
     "explain": "Grâce au feedback, la communication devient un système qui s'autorégule.",
     "n": "Feedback (Wiener)"
    }
   ],
   "vf": [
    {
     "s": "Le modèle de Shannon s'intéresse avant tout à la compréhension du sens.",
     "v": false,
     "explain": "Non : il dissocie la transmission technique de la compréhension du sens.",
     "n": "Modèle de Shannon"
    },
    {
     "s": "Chez Shannon, un message imprévisible contient beaucoup d'information.",
     "v": true,
     "explain": "L'information mesure la réduction d'incertitude, la surprise.",
     "n": "Information chez Shannon"
    },
    {
     "s": "La redondance augmente l'information nouvelle d'un message.",
     "v": false,
     "explain": "Elle la diminue, mais rend le message plus robuste face au bruit.",
     "n": "Redondance"
    },
    {
     "s": "Le modèle de Lasswell est linéaire et voit le récepteur comme une cible passive.",
     "v": true,
     "explain": "C'est sa principale limite.",
     "n": "Modèle de Lasswell (5W)"
    },
    {
     "s": "Wiener introduit la notion de feedback.",
     "v": true,
     "explain": "La rétroaction permet l'autorégulation du système.",
     "n": "Feedback (Wiener)"
    },
    {
     "s": "Weaver distingue trois niveaux : technique, sémantique et efficacité.",
     "v": true,
     "explain": "Niveaux A, B et C.",
     "n": "Weaver : 3 niveaux"
    },
    {
     "s": "« Communication » vient du latin informare.",
     "v": false,
     "explain": "Communicare (rendre commun) ; informare donne « information ».",
     "n": "Communication (étymologie)"
    },
    {
     "s": "Le para-verbal concerne les gestes et les postures.",
     "v": false,
     "explain": "Le para-verbal concerne la voix (intonation, accent) ; les gestes sont non-verbaux.",
     "n": "Verbal, para-verbal, non-verbal"
    }
   ],
   "notions": [
    {
     "g": "mots",
     "term": "Information (étymologie)",
     "def": "Du latin informare, « donner une forme ». Pour Rieffel (1995) : un stock de données transformé par la communication.",
     "ex": "Un tableau de chiffres brut devient de l'information une fois mis en forme dans un article.",
     "tip": "Informare ≠ communicare."
    },
    {
     "g": "mots",
     "term": "Communication (étymologie)",
     "def": "Du latin communicare, « rendre commun » (communion, partage). Rieffel et Balle : l'action d'échanger des messages et le résultat de cet échange.",
     "ex": "Partager une nouvelle avec ses amis, c'est la « rendre commune ».",
     "tip": "Communicare = rendre commun."
    },
    {
     "g": "mots",
     "term": "Rhétorique (Aristote)",
     "def": "Préparation du discours en 5 étapes : inventio (trouver les arguments), dispositio (les organiser), elocutio (le style), memoria (mémoriser), actio (prononcer).",
     "ex": "Préparer un exposé : chercher les idées, faire le plan, choisir ses mots, répéter, le présenter.",
     "tip": "Ordre : trouver → organiser → style → mémoriser → prononcer."
    },
    {
     "g": "elements",
     "term": "Verbal, para-verbal, non-verbal",
     "def": "Verbal = les mots ; para-verbal = la voix (intonation, accent, prosodie) ; non-verbal = gestes, mimiques, regard, distances, tenues.",
     "ex": "« C'est génial » dit d'un ton ironique : le verbal dit oui, le para-verbal dit non.",
     "tip": "Para-verbal = la voix, pas le corps."
    },
    {
     "g": "elements",
     "term": "Contexte (DeVito)",
     "def": "Trois contextes : spatio-temporel (lieu, moment, durée), culturel (valeurs, normes), psychosociologique (statuts, humeurs, formalisme).",
     "ex": "Dire « salut » à son prof : le contexte psychosociologique (statut) rend ça déplacé.",
     "tip": "Spatio-temporel, culturel, psychosociologique."
    },
    {
     "g": "modeles",
     "term": "Modèle de Shannon",
     "def": "Modèle technique (1948, Bell Labs) : source → émetteur → signal → canal (+ bruit) → récepteur → destination. Il s'occupe de transmettre un signal sans erreur, pas du sens.",
     "ex": "Un appel téléphonique qui grésille : le grésillement est le « bruit » dans le canal.",
     "tip": "Shannon = technique, pas le sens."
    },
    {
     "g": "modeles",
     "term": "Information chez Shannon",
     "def": "Une grandeur mathématique : la réduction d'incertitude, la surprise. Un message imprévisible contient beaucoup d'information.",
     "ex": "« Il neige en juillet à Bruxelles » contient plus d'information que « Il pleut en novembre ».",
     "tip": "Plus c'est surprenant, plus il y a d'information."
    },
    {
     "g": "modeles",
     "term": "Redondance",
     "def": "Répétition d'éléments prévisibles : moins d'information nouvelle, mais un message plus robuste face au bruit.",
     "ex": "Épeler « B comme Bruno » au téléphone pour être sûr d'être compris.",
     "tip": "Redondance = moins d'info, plus de sécurité."
    },
    {
     "g": "modeles",
     "term": "Weaver : 3 niveaux",
     "def": "Niveau A technique (précision des symboles), niveau B sémantique (fidélité du sens), niveau C efficacité (modification de la conduite du récepteur).",
     "ex": "Un SMS arrive bien (A), il est compris (B), et le destinataire vient au rendez-vous (C).",
     "tip": "A technique, B sens, C effet."
    },
    {
     "g": "modeles",
     "term": "Modèle de Lasswell (5W)",
     "def": "Étude de la propagande (1948) : Who, What, Which channel, Whom, What effect. Schéma linéaire où le récepteur est passif.",
     "ex": "Qui (le gouvernement) dit quoi (votez) par quel canal (TV) à qui (les citoyens) avec quel effet (participation).",
     "tip": "Limite : linéaire, récepteur passif."
    },
    {
     "g": "modeles",
     "term": "Feedback (Wiener)",
     "def": "Cybernétique (1948) : la rétroaction, une boucle de retour qui permet l'autorégulation. La communication devient circulaire et systémique.",
     "ex": "Un prof voit que les élèves décrochent et change d'exemple : il s'ajuste grâce au feedback.",
     "tip": "Wiener casse la linéarité."
    }
   ],
   "groups": {
    "mots": "Les mots et la rhétorique",
    "elements": "Les éléments de la communication",
    "modeles": "Les modèles de la transmission"
   }
  },
  {
   "key": "rela",
   "label": "S2 · Relation (Palo Alto, Watzlawick)",
   "emoji": "🔁",
   "concepts": [],
   "qcm": [
    {
     "q": "Quand et où apparaît l'École de Palo Alto ?",
     "a": "Années 1950, en Californie.",
     "wrong": [
      "Dans les années 1920, à Vienne.",
      "Dans les années 1970, à Paris.",
      "Au XIXe siècle, à Londres."
     ],
     "explain": "Le « collège invisible » : Bateson, Watzlawick, Jackson.",
     "n": "École de Palo Alto"
    },
    {
     "q": "Quelle métaphore l'École de Palo Alto abandonne-t-elle ?",
     "a": "Celle du télégraphe.",
     "wrong": [
      "Celle de l'orchestre.",
      "Celle du théâtre.",
      "Celle du thermomètre."
     ],
     "explain": "Palo Alto remplace le télégraphe (transmission) par l'orchestre (système d'interactions).",
     "n": "École de Palo Alto"
    },
    {
     "q": "Comment l'École de Palo Alto conçoit-elle la communication ?",
     "a": "Comme un système d'interactions où chacun influence l'autre.",
     "wrong": [
      "Comme la transmission d'un signal d'un point A à un point B.",
      "Comme un outil de propagande.",
      "Comme un code linguistique fixe."
     ],
     "explain": "Approche systémique.",
     "n": "École de Palo Alto"
    },
    {
     "q": "Que signifie la circularité des comportements chez Bateson ?",
     "a": "Chaque acte est à la fois stimulus et réponse.",
     "wrong": [
      "L'émetteur parle toujours en premier.",
      "Le message revient toujours identique.",
      "Les comportements se répètent chaque jour."
     ],
     "explain": "Pas de début ni de fin : chacun réagit à l'autre.",
     "n": "Circularité (Bateson)"
    },
    {
     "q": "Que dit la métaphore de l'orchestre (Bateson) ?",
     "a": "Un orchestre sans chef ni partition, où chacun s'ajuste.",
     "wrong": [
      "Un chef d'orchestre décide de tout ce qui est dit.",
      "Chaque musicien joue seul sans écouter les autres.",
      "La communication suit une partition écrite à l'avance."
     ],
     "explain": "Personne ne dirige : on s'ajuste en permanence.",
     "n": "Métaphore de l'orchestre"
    },
    {
     "q": "Qu'est-ce que la double contrainte (double bind) ?",
     "a": "Des ordres contradictoires dont on ne peut pas s'échapper.",
     "wrong": [
      "Le fait de communiquer à la fois par des mots et des gestes.",
      "Une négociation entre deux parties égales.",
      "Le fait de répondre deux fois à la même question."
     ],
     "explain": "Exemple typique : « Sois spontané ! ».",
     "n": "Double contrainte"
    },
    {
     "q": "Combien d'axiomes Paul Watzlawick (1967) a-t-il formulés ?",
     "a": "Cinq.",
     "wrong": [
      "Trois.",
      "Quatre.",
      "Sept."
     ],
     "explain": "Les 5 axiomes de la communication.",
     "n": "Les 5 axiomes de Watzlawick"
    },
    {
     "q": "Que dit le premier axiome de Watzlawick ?",
     "a": "On ne peut pas ne pas communiquer.",
     "wrong": [
      "Toute communication a un contenu et une relation.",
      "La communication est symétrique ou complémentaire.",
      "Chacun ponctue les séquences à sa manière."
     ],
     "explain": "Même se taire ou ignorer est un message.",
     "n": "On ne peut pas ne pas communiquer"
    },
    {
     "q": "Quelqu'un ignore volontairement son collègue dans l'ascenseur. Quel axiome illustre cette situation ?",
     "a": "On ne peut pas ne pas communiquer.",
     "wrong": [
      "Digital et analogique.",
      "Symétrie et complémentarité.",
      "Ponctuation des séquences."
     ],
     "explain": "Ignorer est un comportement qui a valeur de message.",
     "n": "On ne peut pas ne pas communiquer"
    },
    {
     "q": "Selon le 2e axiome, que distingue-t-on dans toute communication ?",
     "a": "Le contenu et la relation.",
     "wrong": [
      "Le signal et le bruit.",
      "Le signifiant et le signifié.",
      "L'encodage et le décodage."
     ],
     "explain": "La relation donne la clé de lecture du contenu.",
     "n": "Contenu et relation"
    },
    {
     "q": "Que dit l'axiome de la ponctuation des séquences ?",
     "a": "Chacun voit son acte comme une réaction à l'autre.",
     "wrong": [
      "Il faut toujours ponctuer ses phrases correctement.",
      "Le message doit avoir un début et une fin clairs.",
      "La communication est toujours linéaire."
     ],
     "explain": "« Je crie parce que tu te tais » / « Je me tais parce que tu cries ».",
     "n": "Ponctuation des séquences"
    },
    {
     "q": "« Je me renferme parce que tu me critiques » / « Je te critique parce que tu te renfermes ». Quel axiome cela illustre-t-il ?",
     "a": "La ponctuation des séquences.",
     "wrong": [
      "Contenu et relation.",
      "Digital et analogique.",
      "On ne peut pas ne pas communiquer."
     ],
     "explain": "Chacun voit son comportement comme une réaction à celui de l'autre.",
     "n": "Ponctuation des séquences"
    },
    {
     "q": "Qu'est-ce que le mode « digital » chez Watzlawick ?",
     "a": "Des signes codés sans ressemblance (les mots).",
     "wrong": [
      "Les gestes, le ton et les mimiques.",
      "Les messages envoyés par ordinateur.",
      "Les échanges basés sur l'égalité."
     ],
     "explain": "Digital = mots ; analogique = ressemblance (gestes, ton…).",
     "n": "Digital et analogique"
    },
    {
     "q": "Qu'est-ce que le mode « analogique » chez Watzlawick ?",
     "a": "Une ressemblance directe (gestes, ton, mimiques).",
     "wrong": [
      "Des signes conventionnels sans ressemblance, comme les mots.",
      "Les messages transmis par radio.",
      "Les échanges fondés sur la différence des positions."
     ],
     "explain": "Le mode analogique passe par le corps et la voix.",
     "n": "Digital et analogique"
    },
    {
     "q": "Qu'est-ce qu'un échange « symétrique » ?",
     "a": "Un échange fondé sur l'égalité, avec risque d'escalade.",
     "wrong": [
      "Un échange fondé sur la différence et l'articulation des positions.",
      "Un échange où l'un parle et l'autre écoute.",
      "Un échange qui suit une question-réponse."
     ],
     "explain": "Symétrique = égalité ; complémentaire = différence.",
     "n": "Symétrie et complémentarité"
    },
    {
     "q": "Qu'est-ce qu'un échange « complémentaire » ?",
     "a": "Un échange fondé sur la différence des positions.",
     "wrong": [
      "Un échange fondé sur l'égalité, avec risque d'escalade.",
      "Un échange où personne ne parle.",
      "Un échange entre deux personnes identiques."
     ],
     "explain": "Ex. : enseignant/élève, consigne/exécution.",
     "n": "Symétrie et complémentarité"
    },
    {
     "q": "Deux collègues surenchérissent pour montrer qui a la meilleure idée. Quel type d'échange est-ce ?",
     "a": "Symétrique.",
     "wrong": [
      "Complémentaire.",
      "Analogique.",
      "Ponctué."
     ],
     "explain": "L'égalité recherchée crée un risque d'escalade.",
     "n": "Symétrie et complémentarité"
    }
   ],
   "vf": [
    {
     "s": "Selon Watzlawick, il est possible de ne pas communiquer en se taisant.",
     "v": false,
     "explain": "Premier axiome : on ne peut pas ne pas communiquer.",
     "n": "On ne peut pas ne pas communiquer"
    },
    {
     "s": "L'École de Palo Alto utilise la métaphore du télégraphe.",
     "v": false,
     "explain": "Elle l'abandonne au profit de l'orchestre.",
     "n": "École de Palo Alto"
    },
    {
     "s": "Dans un échange symétrique, il y a un risque d'escalade.",
     "v": true,
     "explain": "Il repose sur l'égalité et la similitude.",
     "n": "Symétrie et complémentarité"
    },
    {
     "s": "Le mode digital correspond aux gestes et aux mimiques.",
     "v": false,
     "explain": "Digital = mots ; analogique = gestes, ton, mimiques.",
     "n": "Digital et analogique"
    },
    {
     "s": "La double contrainte implique des injonctions contradictoires dans une relation de dépendance.",
     "v": true,
     "explain": "On ne peut ni s'échapper ni dénoncer le paradoxe.",
     "n": "Double contrainte"
    },
    {
     "s": "Dans la métaphore de l'orchestre, un chef dirige la communication.",
     "v": false,
     "explain": "Il n'y a ni chef ni partition.",
     "n": "Métaphore de l'orchestre"
    }
   ],
   "notions": [
    {
     "g": "paloalto",
     "term": "École de Palo Alto",
     "def": "Courant des années 1950 en Californie (Bateson, Watzlawick, Jackson) : la communication est un système d'interactions où chaque comportement influence autrui. On abandonne le télégraphe pour l'orchestre.",
     "ex": "Dans une famille, l'humeur de l'un change l'ambiance de tous.",
     "tip": "Télégraphe (transmission) → orchestre (système)."
    },
    {
     "g": "paloalto",
     "term": "Circularité (Bateson)",
     "def": "Chaque acte est à la fois stimulus et réponse : A → B → A → B.",
     "ex": "Tu souris, ton ami sourit, tu ris : chacun répond à l'autre.",
     "tip": "Pas de début ni de fin."
    },
    {
     "g": "paloalto",
     "term": "Métaphore de l'orchestre",
     "def": "La communication est un orchestre sans chef ni partition : chacun joue de plusieurs instruments (mots, gestes, postures) et s'ajuste aux autres.",
     "ex": "Dans une conversation de groupe, personne ne dirige mais chacun ajuste son ton et ses gestes.",
     "tip": "Ni chef, ni partition."
    },
    {
     "g": "paloalto",
     "term": "Double contrainte",
     "def": "Situation paradoxale : des ordres contradictoires répétés, dans une relation de dépendance, sans pouvoir s'échapper ni dénoncer le paradoxe.",
     "ex": "Un parent dit « Sois spontané ! » : si l'enfant obéit, il n'est plus spontané.",
     "tip": "Double bind = piège sans sortie."
    },
    {
     "g": "axiomes",
     "term": "Les 5 axiomes de Watzlawick",
     "def": "Paul Watzlawick (1967) : 1 on ne peut pas ne pas communiquer ; 2 contenu et relation ; 3 ponctuation des séquences ; 4 digital et analogique ; 5 symétrie et complémentarité.",
     "ex": "Une dispute de couple illustre presque tous les axiomes à la fois : silence, ton, « c'est toi qui as commencé »…",
     "tip": "Astuce : « Impossible, Contenu, Ponctuation, Digital, Symétrie »."
    },
    {
     "g": "axiomes",
     "term": "On ne peut pas ne pas communiquer",
     "def": "1er axiome : tout comportement en interaction a valeur de message, même se taire ou ignorer.",
     "ex": "Ignorer un collègue dans l'ascenseur, c'est déjà lui dire quelque chose.",
     "tip": "Le silence est un message."
    },
    {
     "g": "axiomes",
     "term": "Contenu et relation",
     "def": "2e axiome : le contenu est ce qui est dit, la relation indique comment le comprendre et situe les acteurs.",
     "ex": "« Ferme la porte » dit par un patron ou par un ami : même contenu, relation différente.",
     "tip": "La relation donne la clé de lecture."
    },
    {
     "g": "axiomes",
     "term": "Ponctuation des séquences",
     "def": "3e axiome : chacun découpe la chaîne des faits à sa façon et voit son acte comme une réaction à l'autre.",
     "ex": "« Je crie parce que tu te tais » / « Je me tais parce que tu cries ».",
     "tip": "Chacun pense que c'est l'autre qui a commencé."
    },
    {
     "g": "axiomes",
     "term": "Digital et analogique",
     "def": "4e axiome : digital = signes codés sans ressemblance (les mots) ; analogique = ressemblance directe (gestes, ton, mimiques).",
     "ex": "Dire « je suis triste » (digital) vs pleurer (analogique).",
     "tip": "Digital = mots."
    },
    {
     "g": "axiomes",
     "term": "Symétrie et complémentarité",
     "def": "5e axiome : un échange symétrique repose sur l'égalité (risque d'escalade) ; un échange complémentaire repose sur la différence (question/réponse, consigne/exécution).",
     "ex": "Deux amis qui surenchérissent (symétrique) ; un prof et un élève (complémentaire).",
     "tip": "Symétrique = égalité ; complémentaire = différence."
    }
   ],
   "groups": {
    "paloalto": "Palo Alto et Bateson",
    "axiomes": "Les 5 axiomes de Watzlawick"
   }
  },
  {
   "key": "inter",
   "label": "S3 · Interaction (Hall, Goffman)",
   "emoji": "🎭",
   "concepts": [],
   "qcm": [
    {
     "q": "Qu'étudie la kinésique de Ray Birdwhistell ?",
     "a": "Les gestes, mimiques, postures et regards.",
     "wrong": [
      "L'usage de l'espace et des distances.",
      "Les signes linguistiques.",
      "Les effets des médias sur l'opinion."
     ],
     "explain": "Birdwhistell refuse un dictionnaire universel des gestes.",
     "n": "Kinésique (Birdwhistell)"
    },
    {
     "q": "Que refuse Birdwhistell à propos des gestes ?",
     "a": "Un dictionnaire universel des gestes.",
     "wrong": [
      "L'idée que les gestes communiquent.",
      "L'étude des mimiques.",
      "L'idée que le contexte compte."
     ],
     "explain": "Un même geste peut signifier autre chose selon la culture.",
     "n": "Kinésique (Birdwhistell)"
    },
    {
     "q": "Qu'étudie la proxémique d'Edward T. Hall ?",
     "a": "L'usage des distances entre les gens.",
     "wrong": [
      "Les mouvements du corps.",
      "Les actes de langage.",
      "La mise en scène de soi."
     ],
     "explain": "Hall identifie 4 zones : intime, personnelle, sociale, publique.",
     "n": "Proxémique (Edward T. Hall)"
    },
    {
     "q": "Quelles sont les 4 zones de distance identifiées par Hall ?",
     "a": "Intime, personnelle, sociale, publique.",
     "wrong": [
      "Privée, familiale, professionnelle, publique.",
      "Proche, moyenne, lointaine, infinie.",
      "Scène, coulisses, public, extérieur."
     ],
     "explain": "Leur interprétation varie selon les cultures et les situations.",
     "n": "Proxémique (Edward T. Hall)"
    },
    {
     "q": "Selon Hall, l'interprétation de la proximité est-elle la même partout ?",
     "a": "Non, elle varie selon les cultures.",
     "wrong": [
      "Oui, elle est universelle.",
      "Oui, mais seulement en Europe.",
      "Non, elle dépend uniquement de l'âge."
     ],
     "explain": "La proxémique est culturelle.",
     "n": "Proxémique (Edward T. Hall)"
    },
    {
     "q": "Quelle métaphore Erving Goffman utilise-t-il pour analyser les interactions ?",
     "a": "Le théâtre.",
     "wrong": [
      "L'orchestre sans chef.",
      "Le télégraphe.",
      "Le thermomètre."
     ],
     "explain": "La mise en scène de la vie quotidienne.",
     "n": "Mise en scène de soi (Goffman)"
    },
    {
     "q": "Chez Goffman, qu'est-ce que la « scène » (front stage) ?",
     "a": "L'espace où l'on montre une image contrôlée de soi.",
     "wrong": [
      "L'espace privé où l'on relâche son rôle.",
      "Le lieu où l'on prépare sa prestation.",
      "Le public qui regarde la représentation."
     ],
     "explain": "Sur scène, on contrôle l'image donnée.",
     "n": "Scène (front stage)"
    },
    {
     "q": "Chez Goffman, que sont les « coulisses » (back stage) ?",
     "a": "Les espaces privés où l'on relâche son rôle.",
     "wrong": [
      "L'espace où l'on montre une image contrôlée.",
      "Le lieu public où l'on rencontre des inconnus.",
      "Le moment où l'on salue le public."
     ],
     "explain": "En coulisses, on peut tomber le masque.",
     "n": "Coulisses (back stage)"
    },
    {
     "q": "Comment Goffman s'applique-t-il aux réseaux sociaux selon le cours ?",
     "a": "Le feed est une scène ; les ratés restent en coulisses.",
     "wrong": [
      "Les réseaux sociaux n'ont aucun rapport avec Goffman.",
      "Les réseaux sociaux montrent uniquement les coulisses.",
      "Les réseaux sociaux suppriment la mise en scène de soi."
     ],
     "explain": "Le feed est une scène ; les ratés restent en coulisses.",
     "n": "Goffman et les réseaux sociaux"
    },
    {
     "q": "Une influenceuse poste uniquement des photos retouchées et choisies. Selon Goffman, que montre-t-elle ?",
     "a": "La scène (front stage).",
     "wrong": [
      "Les coulisses (back stage).",
      "Une double contrainte.",
      "Une position oppositionnelle."
     ],
     "explain": "Image sélectionnée et contrôlée = la scène.",
     "n": "Goffman et les réseaux sociaux"
    }
   ],
   "vf": [
    {
     "s": "Birdwhistell pense qu'il existe un dictionnaire universel des gestes.",
     "v": false,
     "explain": "Il le refuse : le sens dépend du contexte social et culturel.",
     "n": "Kinésique (Birdwhistell)"
    },
    {
     "s": "Edward T. Hall identifie 4 zones de distance.",
     "v": true,
     "explain": "Intime, personnelle, sociale, publique.",
     "n": "Proxémique (Edward T. Hall)"
    },
    {
     "s": "Chez Goffman, les coulisses sont l'espace où l'on contrôle l'image donnée au public.",
     "v": false,
     "explain": "C'est la scène ; en coulisses, on relâche son rôle.",
     "n": "Coulisses (back stage)"
    },
    {
     "s": "Goffman analyse les interactions à travers une métaphore théâtrale.",
     "v": true,
     "explain": "La présentation de soi.",
     "n": "Mise en scène de soi (Goffman)"
    }
   ],
   "notions": [
    {
     "g": "corps",
     "term": "Kinésique (Birdwhistell)",
     "def": "Étude des mouvements corporels communicatifs : gestes, mimiques, postures, regards. Pas de dictionnaire universel des gestes : le sens dépend du contexte culturel.",
     "ex": "Le pouce levé est positif en Belgique, mais insultant dans certains pays.",
     "tip": "Les gestes ne veulent pas dire la même chose partout."
    },
    {
     "g": "corps",
     "term": "Proxémique (Edward T. Hall)",
     "def": "Étude de l'usage de l'espace et des distances. 4 zones : intime, personnelle, sociale, publique ; leur interprétation varie selon les cultures.",
     "ex": "Se tenir très près de quelqu'un est normal dans certaines cultures, gênant dans d'autres.",
     "tip": "Edward T. Hall ≠ Stuart Hall."
    },
    {
     "g": "goffman",
     "term": "Mise en scène de soi (Goffman)",
     "def": "Les interactions sont vues comme une pièce de théâtre : chacun gère l'impression qu'il donne à son public.",
     "ex": "En entretien d'embauche, tu joues le rôle du candidat sérieux.",
     "tip": "Métaphore théâtrale."
    },
    {
     "g": "goffman",
     "term": "Scène (front stage)",
     "def": "L'espace d'interaction où l'on offre une image sélectionnée et contrôlée de soi.",
     "ex": "Le serveur souriant dans la salle du restaurant.",
     "tip": "Scène = image contrôlée."
    },
    {
     "g": "goffman",
     "term": "Coulisses (back stage)",
     "def": "Les espaces privés, hors de la vue du public, où l'on relâche son rôle ou prépare sa prestation.",
     "ex": "Le même serveur qui souffle et râle en cuisine.",
     "tip": "Coulisses = on tombe le masque."
    },
    {
     "g": "goffman",
     "term": "Goffman et les réseaux sociaux",
     "def": "Instagram ou LinkedIn rendent la scène très visible (photos choisies, retouchées), tandis que les ratés, les doutes et le quotidien restent en coulisses.",
     "ex": "Sur 50 photos prises, on n'en poste qu'une : la meilleure.",
     "tip": "Le feed = la scène."
    }
   ],
   "groups": {
    "corps": "Le corps et l'espace",
    "goffman": "Goffman : la mise en scène"
   }
  },
  {
   "key": "sens",
   "label": "S4-5 · Production de sens (Saussure, Barthes, Hall)",
   "emoji": "🔍",
   "concepts": [],
   "qcm": [
    {
     "q": "Selon Saussure, de quoi est composé le signe linguistique ?",
     "a": "D'un signifiant et d'un signifié.",
     "wrong": [
      "D'une dénotation et d'une connotation.",
      "D'un contenu et d'une relation.",
      "D'un encodage et d'un décodage."
     ],
     "explain": "Deux éléments mentaux inséparables.",
     "n": "Signe linguistique (Saussure)"
    },
    {
     "q": "Qu'est-ce que le signifié chez Saussure ?",
     "a": "Le concept, l'idée mentale (pas l'objet réel).",
     "wrong": [
      "La forme sonore ou écrite du mot.",
      "L'objet réel désigné par le mot.",
      "L'émotion suscitée par le mot."
     ],
     "explain": "Le signifié n'est pas la chose elle-même.",
     "n": "Signifiant / signifié"
    },
    {
     "q": "Qu'est-ce que le signifiant chez Saussure ?",
     "a": "La forme matérielle du signe.",
     "wrong": [
      "L'idée mentale associée au mot.",
      "L'objet réel.",
      "La connotation culturelle."
     ],
     "explain": "Le signifiant est la face « matérielle ».",
     "n": "Signifiant / signifié"
    },
    {
     "q": "Que signifie « l'arbitraire du signe » ?",
     "a": "Le lien signifiant/signifié est une convention.",
     "wrong": [
      "Chaque personne invente ses propres mots.",
      "Les signes ressemblent toujours à ce qu'ils désignent.",
      "Le sens d'un mot ne change jamais."
     ],
     "explain": "Rien dans « arbre » ne ressemble à un arbre : c'est une convention.",
     "n": "Arbitraire du signe"
    },
    {
     "q": "Chez Barthes, qu'est-ce que la dénotation ?",
     "a": "Ce que l'image montre littéralement.",
     "wrong": [
      "Les significations culturelles associées aux éléments.",
      "La capacité d'un signe à produire plusieurs sens.",
      "Le texte qui guide la lecture de l'image."
     ],
     "explain": "Dénotation = message littéral.",
     "n": "Dénotation"
    },
    {
     "q": "Chez Barthes, qu'est-ce que la connotation ?",
     "a": "Les significations culturelles associées.",
     "wrong": [
      "Ce que l'image montre littéralement.",
      "La forme matérielle d'un signe.",
      "La position de lecture du public."
     ],
     "explain": "Connotation = message symbolique.",
     "n": "Connotation"
    },
    {
     "q": "Une pub montre une voiture rouge devant une villa. « Voiture rouge, villa » relève de… ?",
     "a": "La dénotation.",
     "wrong": [
      "La connotation.",
      "Le relais.",
      "L'ancrage."
     ],
     "explain": "C'est ce qu'on voit littéralement ; « luxe, réussite » serait la connotation.",
     "n": "Dénotation"
    },
    {
     "q": "Une pub montre une voiture rouge devant une villa. L'idée de « réussite sociale » relève de… ?",
     "a": "La connotation.",
     "wrong": [
      "La dénotation.",
      "Le signifiant.",
      "L'arbitraire du signe."
     ],
     "explain": "C'est une signification culturelle associée.",
     "n": "Connotation"
    },
    {
     "q": "Qu'est-ce que la polysémie d'un signe ?",
     "a": "Sa capacité à produire plusieurs significations.",
     "wrong": [
      "Le fait qu'il n'ait qu'un seul sens.",
      "Le fait qu'il soit écrit en plusieurs langues.",
      "Le fait qu'il soit répété plusieurs fois."
     ],
     "explain": "Une interprétation est légitime si elle repose sur des indices observables et argumentés.",
     "n": "Polysémie"
    },
    {
     "q": "Quand une interprétation d'une image polysémique est-elle légitime ?",
     "a": "Quand elle repose sur des indices observables.",
     "wrong": [
      "Quand elle correspond à l'avis personnel de chacun.",
      "Seulement quand l'auteur de l'image la confirme.",
      "Jamais : une image n'a qu'un seul sens."
     ],
     "explain": "Il faut s'appuyer sur ce qu'on observe.",
     "n": "Polysémie"
    },
    {
     "q": "Quelles sont les 4 étapes de l'analyse sémiologique ?",
     "a": "Observer, interpréter, contextualiser, relier.",
     "wrong": [
      "Inventio, dispositio, elocutio, actio.",
      "Attention, intérêt, désir, action.",
      "Encoder, transmettre, décoder, répondre."
     ],
     "explain": "1 dénotation, 2 connotations, 3 public et codes, 4 intention de communication.",
     "n": "Analyse sémiologique en 4 étapes"
    },
    {
     "q": "Dans l'analyse sémiologique, à quoi correspond l'étape « observer et décrire » ?",
     "a": "Décrire objectivement les éléments visibles.",
     "wrong": [
      "Les connotations suggérées.",
      "Le public visé et les codes culturels.",
      "L'adéquation avec l'intention de communication."
     ],
     "explain": "On décrit d'abord, sans interpréter.",
     "n": "Analyse sémiologique en 4 étapes"
    },
    {
     "q": "Dans l'analyse sémiologique, à quoi correspond l'étape « contextualiser » ?",
     "a": "Le public visé et ses codes.",
     "wrong": [
      "Décrire objectivement l'image.",
      "Relier les choix à l'objectif.",
      "Lister les couleurs utilisées."
     ],
     "explain": "3e étape : le contexte de réception.",
     "n": "Analyse sémiologique en 4 étapes"
    },
    {
     "q": "Chez Barthes, qu'est-ce que l'ancrage ?",
     "a": "Le texte guide la lecture et fixe une interprétation.",
     "wrong": [
      "Le texte et l'image apportent des infos complémentaires et construisent ensemble un récit.",
      "L'image remplace complètement le texte.",
      "Le public rejette le cadre proposé."
     ],
     "explain": "L'ancrage agit par identification (nommer) ou orientation (cadrer l'interprétation).",
     "n": "Ancrage"
    },
    {
     "q": "Chez Barthes, qu'est-ce que le relais ?",
     "a": "Texte et image se complètent pour faire un récit.",
     "wrong": [
      "Le texte fixe une seule lecture de l'image.",
      "Le texte répète exactement ce que montre l'image.",
      "L'image est supprimée au profit du texte."
     ],
     "explain": "Typique de la BD : bulles + dessins.",
     "n": "Relais"
    },
    {
     "q": "Une légende de photo dit « Manifestation pacifique à Bruxelles ». Quelle fonction remplit-elle ?",
     "a": "L'ancrage.",
     "wrong": [
      "Le relais.",
      "La connotation.",
      "La double contrainte."
     ],
     "explain": "Le texte oriente la lecture de l'image.",
     "n": "Ancrage"
    },
    {
     "q": "Dans une bande dessinée, les bulles et les dessins font avancer l'histoire ensemble. Quelle fonction est-ce ?",
     "a": "Le relais.",
     "wrong": [
      "L'ancrage.",
      "La dénotation.",
      "L'encodage."
     ],
     "explain": "Texte et image se complètent.",
     "n": "Relais"
    },
    {
     "q": "Selon Stuart Hall (1980), qu'est-ce que l'encodage ?",
     "a": "Organiser les signes pour une lecture préférée.",
     "wrong": [
      "Le travail d'interprétation des publics.",
      "La traduction d'un message en code binaire.",
      "Le rejet du message par le public."
     ],
     "explain": "L'émetteur encode en visant une lecture.",
     "n": "Encodage / décodage (Stuart Hall)"
    },
    {
     "q": "Selon Stuart Hall, qu'est-ce que le décodage ?",
     "a": "L'interprétation du public selon sa culture.",
     "wrong": [
      "L'organisation des signes par le concepteur.",
      "La transmission technique du signal.",
      "La vérification des faits par un journaliste."
     ],
     "explain": "Le public ne reçoit pas passivement.",
     "n": "Encodage / décodage (Stuart Hall)"
    },
    {
     "q": "Quelles sont les 3 positions de lecture selon Stuart Hall ?",
     "a": "Dominante, négociée, oppositionnelle.",
     "wrong": [
      "Cognitive, affective, conative.",
      "Locutoire, illocutoire, perlocutoire.",
      "Intime, sociale, publique."
     ],
     "explain": "Adhésion, adaptation, rejet.",
     "n": "3 positions de lecture"
    },
    {
     "q": "Qu'est-ce que la lecture « négociée » ?",
     "a": "Accepter globalement tout en discutant certains points.",
     "wrong": [
      "Adhérer totalement au cadre proposé.",
      "Comprendre le message mais rejeter tout le cadre de référence.",
      "Ne pas comprendre le message."
     ],
     "explain": "Position intermédiaire.",
     "n": "3 positions de lecture"
    },
    {
     "q": "Qu'est-ce que la lecture « oppositionnelle » ?",
     "a": "Comprendre, mais rejeter tout le cadre.",
     "wrong": [
      "Adhérer totalement au message.",
      "Accepter globalement en discutant des détails.",
      "Ne pas recevoir le message."
     ],
     "explain": "On comprend, mais on refuse.",
     "n": "3 positions de lecture"
    },
    {
     "q": "Une spectatrice comprend une pub pour un SUV « écolo » mais la juge mensongère et la rejette. Quelle position de lecture adopte-t-elle ?",
     "a": "Oppositionnelle.",
     "wrong": [
      "Dominante-hégémonique.",
      "Négociée.",
      "Connotative."
     ],
     "explain": "Elle comprend mais rejette le cadre.",
     "n": "3 positions de lecture"
    },
    {
     "q": "Quelle est la formule sémiologique clé du cours ?",
     "a": "« Le communicant propose, le public interprète. »",
     "wrong": [
      "« Le médium est le message. »",
      "« On ne peut pas ne pas communiquer. »",
      "« Informer, c'est questionner. »"
     ],
     "explain": "Elle résume l'encodage/décodage.",
     "n": "Formule sémiologique"
    }
   ],
   "vf": [
    {
     "s": "Chez Saussure, le signifié est l'objet réel.",
     "v": false,
     "explain": "C'est le concept, l'idée mentale, à ne pas confondre avec l'objet réel.",
     "n": "Signifiant / signifié"
    },
    {
     "s": "L'arbitraire du signe signifie que le lien signifiant/signifié repose sur une convention.",
     "v": true,
     "explain": "Convention sociale partagée.",
     "n": "Arbitraire du signe"
    },
    {
     "s": "La dénotation est le message symbolique d'une image.",
     "v": false,
     "explain": "La dénotation est le message littéral ; la connotation est symbolique.",
     "n": "Dénotation"
    },
    {
     "s": "Dans l'ancrage, le texte guide la lecture d'une image polysémique.",
     "v": true,
     "explain": "Il sélectionne une interprétation privilégiée.",
     "n": "Ancrage"
    },
    {
     "s": "Dans la lecture oppositionnelle, le public ne comprend pas le message.",
     "v": false,
     "explain": "Il le comprend, mais rejette le cadre de référence.",
     "n": "3 positions de lecture"
    },
    {
     "s": "L'analyse sémiologique commence par l'interprétation des connotations.",
     "v": false,
     "explain": "Elle commence par observer et décrire (dénotation).",
     "n": "Analyse sémiologique en 4 étapes"
    }
   ],
   "notions": [
    {
     "g": "saussure",
     "term": "Signe linguistique (Saussure)",
     "def": "Union d'un signifiant (forme sonore ou visuelle) et d'un signifié (concept, idée mentale).",
     "ex": "Le mot « chat » (signifiant) et l'idée de chat dans ta tête (signifié).",
     "tip": "Le signifié n'est pas l'objet réel."
    },
    {
     "g": "saussure",
     "term": "Signifiant / signifié",
     "def": "Signifiant = la forme matérielle (sons, lettres) ; signifié = le concept qu'elle évoque.",
     "ex": "« A-R-B-R-E » est le signifiant ; l'idée d'arbre est le signifié.",
     "tip": "Signifiant = forme ; signifié = idée."
    },
    {
     "g": "saussure",
     "term": "Arbitraire du signe",
     "def": "Le lien entre signifiant et signifié est une convention sociale partagée.",
     "ex": "On dit « arbre » en français et « tree » en anglais pour la même idée.",
     "tip": "Convention, pas ressemblance."
    },
    {
     "g": "barthes",
     "term": "Dénotation",
     "def": "Ce que l'image montre littéralement, identifiable par tous (le message littéral).",
     "ex": "Une pub montre une voiture rouge devant une villa.",
     "tip": "On décrit, on n'interprète pas."
    },
    {
     "g": "barthes",
     "term": "Connotation",
     "def": "Les significations culturelles, idées ou ambiances associées aux éléments dénotés (le message symbolique).",
     "ex": "Voiture rouge + villa = réussite, luxe, passion.",
     "tip": "On interprète grâce à des codes partagés."
    },
    {
     "g": "barthes",
     "term": "Polysémie",
     "def": "Capacité d'un signe à produire plusieurs significations ; une interprétation est légitime si elle s'appuie sur des indices observables.",
     "ex": "Une photo d'une main tendue : aide ? mendicité ? salut ?",
     "tip": "Plusieurs sens possibles."
    },
    {
     "g": "barthes",
     "term": "Analyse sémiologique en 4 étapes",
     "def": "1 Observer et décrire (dénotation), 2 Interpréter (connotations), 3 Contextualiser (public, codes), 4 Relier à l'objectif.",
     "ex": "Analyser une affiche : je décris, j'interprète, je pense au public, je vois si ça sert le but de la campagne.",
     "tip": "On commence toujours par décrire."
    },
    {
     "g": "barthes",
     "term": "Ancrage",
     "def": "Le texte guide la lecture d'une image polysémique et fixe une interprétation (par identification ou orientation).",
     "ex": "La légende « Manifestation pacifique » sous une photo de foule.",
     "tip": "Le texte fixe le sens de l'image."
    },
    {
     "g": "barthes",
     "term": "Relais",
     "def": "Le texte et l'image apportent des infos complémentaires et construisent ensemble un récit.",
     "ex": "Une BD : les bulles et les dessins racontent l'histoire ensemble.",
     "tip": "Texte + image = récit."
    },
    {
     "g": "hall",
     "term": "Encodage / décodage (Stuart Hall)",
     "def": "Encodage : le concepteur organise les signes pour une lecture préférentielle. Décodage : le public interprète selon sa position sociale et sa culture.",
     "ex": "Une pub encode « ce soda = fête », mais un public soucieux de santé le décode autrement.",
     "tip": "Le public n'est pas passif."
    },
    {
     "g": "hall",
     "term": "3 positions de lecture",
     "def": "Dominante-hégémonique (on adhère), négociée (on accepte en discutant certains points), oppositionnelle (on comprend mais on rejette le cadre).",
     "ex": "Pub « SUV écolo » : j'y crois / j'aime la voiture mais pas l'argument écolo / c'est du greenwashing.",
     "tip": "Adhérer, négocier, s'opposer."
    },
    {
     "g": "hall",
     "term": "Formule sémiologique",
     "def": "« Le communicant propose, le support oriente, le public interprète. »",
     "ex": "Une affiche (support) propose un message, mais chaque passant l'interprète à sa façon.",
     "tip": "Elle résume encodage et décodage."
    }
   ],
   "groups": {
    "saussure": "Saussure : le signe",
    "barthes": "Barthes : l'image",
    "hall": "Stuart Hall : la réception"
   }
  },
  {
   "key": "action",
   "label": "S6 · Action (Austin, Searle)",
   "emoji": "🗣️",
   "concepts": [],
   "qcm": [
    {
     "q": "Quelle distinction John L. Austin (1962) dépasse-t-il ?",
     "a": "Celle entre énoncés constatifs et performatifs.",
     "wrong": [
      "Celle entre signifiant et signifié.",
      "Celle entre contenu et relation.",
      "Celle entre scène et coulisses."
     ],
     "explain": "Austin montre que dire, c'est aussi faire.",
     "n": "Constatif / performatif (Austin)"
    },
    {
     "q": "Qu'est-ce qu'un énoncé performatif ?",
     "a": "Un énoncé qui accomplit une action en la disant.",
     "wrong": [
      "Un énoncé qui décrit un fait vrai ou faux.",
      "Un énoncé très long et argumenté.",
      "Un énoncé sans aucun effet."
     ],
     "explain": "Ex. : « Je vous déclare mari et femme ».",
     "n": "Constatif / performatif (Austin)"
    },
    {
     "q": "Quelles sont les 3 dimensions d'un acte de langage selon Austin ?",
     "a": "Locutoire, illocutoire, perlocutoire.",
     "wrong": [
      "Cognitive, affective, conative.",
      "Assertive, directive, commissive.",
      "Dénotation, connotation, polysémie."
     ],
     "explain": "Dire, faire en disant, effet produit par le fait de dire.",
     "n": "Locutoire, illocutoire, perlocutoire"
    },
    {
     "q": "Qu'est-ce que l'acte locutoire ?",
     "a": "Le simple fait de dire quelque chose.",
     "wrong": [
      "L'action accomplie en disant.",
      "L'effet produit sur l'auditeur.",
      "La condition de validité de l'acte."
     ],
     "explain": "Le simple fait de produire un énoncé.",
     "n": "Locutoire, illocutoire, perlocutoire"
    },
    {
     "q": "Qu'est-ce que l'acte illocutoire ?",
     "a": "L'action accomplie en disant (ordonner…).",
     "wrong": [
      "Le fait de prononcer des mots.",
      "L'effet réellement produit par le fait de dire.",
      "Une phrase mal construite."
     ],
     "explain": "« En » disant.",
     "n": "Locutoire, illocutoire, perlocutoire"
    },
    {
     "q": "Qu'est-ce que l'acte perlocutoire ?",
     "a": "L'effet produit par le fait de dire.",
     "wrong": [
      "L'action accomplie en disant.",
      "La signification des mots.",
      "La forme grammaticale de la phrase."
     ],
     "explain": "« Par » le fait de dire.",
     "n": "Locutoire, illocutoire, perlocutoire"
    },
    {
     "q": "« Fais attention, le sol est glissant » fait que l'ami ralentit. Ce ralentissement relève de… ?",
     "a": "L'acte perlocutoire.",
     "wrong": [
      "L'acte locutoire.",
      "L'acte illocutoire.",
      "La condition de félicité."
     ],
     "explain": "C'est l'effet produit par le fait de dire.",
     "n": "Locutoire, illocutoire, perlocutoire"
    },
    {
     "q": "Que sont les conditions de félicité ?",
     "a": "Les conditions pour que l'acte réussisse.",
     "wrong": [
      "Les émotions positives du public.",
      "Les règles de grammaire d'un énoncé.",
      "Le bonheur ressenti par l'émetteur."
     ],
     "explain": "Un passant ne peut pas marier deux personnes : il n'a pas l'autorité.",
     "n": "Conditions de félicité"
    },
    {
     "q": "Pourquoi « Je vous déclare mari et femme », dit par un inconnu dans la rue, échoue-t-il ?",
     "a": "Parce qu'il n'a pas l'autorité pour le faire.",
     "wrong": [
      "Parce que la phrase est grammaticalement fausse.",
      "Parce que c'est un acte assertif.",
      "Parce que c'est un acte perlocutoire."
     ],
     "explain": "Il faut l'autorité et le rituel adéquats.",
     "n": "Conditions de félicité"
    },
    {
     "q": "Combien de catégories d'actes illocutoires John R. Searle (1969) distingue-t-il ?",
     "a": "Cinq.",
     "wrong": [
      "Trois.",
      "Quatre.",
      "Sept."
     ],
     "explain": "Assertifs, directifs, commissifs, expressifs, déclarations.",
     "n": "Les 5 actes de Searle"
    },
    {
     "q": "Qu'est-ce qu'un acte assertif selon Searle ?",
     "a": "Présenter un fait comme vrai.",
     "wrong": [
      "Chercher à faire agir le destinataire.",
      "Engager le locuteur dans le futur.",
      "Exprimer un état affectif."
     ],
     "explain": "Ex. : « Les cours reprennent à 8 h ».",
     "n": "Actes assertifs"
    },
    {
     "q": "Qu'est-ce qu'un acte directif selon Searle ?",
     "a": "Chercher à faire agir l'autre.",
     "wrong": [
      "Présenter un fait comme vrai.",
      "S'engager pour le futur.",
      "Modifier la réalité institutionnelle."
     ],
     "explain": "Ex. : « Inscrivez-vous avant vendredi ».",
     "n": "Actes directifs"
    },
    {
     "q": "Qu'est-ce qu'un acte commissif selon Searle ?",
     "a": "S'engager pour le futur.",
     "wrong": [
      "Exprimer un sentiment.",
      "Faire agir le destinataire.",
      "Présenter un fait comme vrai."
     ],
     "explain": "Ex. : « Nous vous rembourserons en 48 h ».",
     "n": "Actes commissifs"
    },
    {
     "q": "Qu'est-ce qu'un acte expressif selon Searle ?",
     "a": "Exprimer une émotion.",
     "wrong": [
      "Promettre quelque chose.",
      "Donner un ordre.",
      "Déclarer une séance ouverte."
     ],
     "explain": "Ex. : « Merci pour votre soutien ».",
     "n": "Actes expressifs"
    },
    {
     "q": "Qu'est-ce qu'une déclaration selon Searle ?",
     "a": "Un acte qui change la réalité officielle.",
     "wrong": [
      "Un acte qui présente un fait comme vrai.",
      "Un acte qui exprime une émotion.",
      "Un acte qui demande une action."
     ],
     "explain": "Ex. : « Je déclare la séance ouverte ».",
     "n": "Déclarations"
    },
    {
     "q": "« Nous vous rembourserons sous 48 h » : quel type d'acte illocutoire est-ce ?",
     "a": "Un acte commissif.",
     "wrong": [
      "Un acte directif.",
      "Un acte assertif.",
      "Un acte expressif."
     ],
     "explain": "Le locuteur s'engage pour le futur.",
     "n": "Actes commissifs"
    },
    {
     "q": "« Inscrivez-vous avant vendredi » : quel type d'acte illocutoire est-ce ?",
     "a": "Un acte directif.",
     "wrong": [
      "Un acte commissif.",
      "Une déclaration.",
      "Un acte assertif."
     ],
     "explain": "On cherche à faire agir le destinataire.",
     "n": "Actes directifs"
    },
    {
     "q": "« Je déclare la séance ouverte » : quel type d'acte illocutoire est-ce ?",
     "a": "Une déclaration.",
     "wrong": [
      "Un acte assertif.",
      "Un acte expressif.",
      "Un acte directif."
     ],
     "explain": "L'énoncé change la réalité institutionnelle.",
     "n": "Déclarations"
    },
    {
     "q": "« Merci pour votre soutien » : quel type d'acte illocutoire est-ce ?",
     "a": "Un acte expressif.",
     "wrong": [
      "Un acte commissif.",
      "Un acte directif.",
      "Une déclaration."
     ],
     "explain": "Il exprime un état affectif.",
     "n": "Actes expressifs"
    },
    {
     "q": "« Les cours reprennent à 8 h » : quel type d'acte illocutoire est-ce ?",
     "a": "Un acte assertif.",
     "wrong": [
      "Un acte directif.",
      "Un acte commissif.",
      "Une déclaration."
     ],
     "explain": "On présente un fait comme vrai.",
     "n": "Actes assertifs"
    },
    {
     "q": "Qu'est-ce qu'un acte indirect ?",
     "a": "Un acte qui cache son intention (politesse).",
     "wrong": [
      "Un acte prononcé par une autre personne.",
      "Un acte écrit plutôt qu'oral.",
      "Un acte qui n'a aucune intention."
     ],
     "explain": "« Pouvez-vous fermer la porte ? » est une demande, pas une question sur la capacité.",
     "n": "Actes indirects"
    },
    {
     "q": "« Pouvez-vous fermer la porte ? » : quelle est l'intention réelle ?",
     "a": "Une demande (acte directif indirect).",
     "wrong": [
      "Une question sur la capacité physique de la personne.",
      "Une promesse.",
      "Une déclaration."
     ],
     "explain": "La forme interrogative masque une demande.",
     "n": "Actes indirects"
    }
   ],
   "vf": [
    {
     "s": "Un énoncé performatif accomplit une action en la disant.",
     "v": true,
     "explain": "Ex. : « Je déclare la séance ouverte ».",
     "n": "Constatif / performatif (Austin)"
    },
    {
     "s": "L'acte perlocutoire est l'action accomplie en disant.",
     "v": false,
     "explain": "C'est l'illocutoire ; le perlocutoire est l'effet produit par le fait de dire.",
     "n": "Locutoire, illocutoire, perlocutoire"
    },
    {
     "s": "Searle distingue cinq catégories d'actes illocutoires.",
     "v": true,
     "explain": "Assertifs, directifs, commissifs, expressifs, déclarations.",
     "n": "Les 5 actes de Searle"
    },
    {
     "s": "« Merci pour votre soutien » est un acte commissif.",
     "v": false,
     "explain": "C'est un acte expressif.",
     "n": "Actes expressifs"
    },
    {
     "s": "« Pouvez-vous fermer la porte ? » est un acte indirect.",
     "v": true,
     "explain": "La question masque une demande.",
     "n": "Actes indirects"
    }
   ],
   "notions": [
    {
     "g": "austin",
     "term": "Constatif / performatif (Austin)",
     "def": "Constatif : décrit un fait (vrai ou faux). Performatif : accomplit une action en la disant.",
     "ex": "« Il pleut » (constatif) vs « Je te promets de venir » (performatif).",
     "tip": "Dire, c'est parfois faire."
    },
    {
     "g": "austin",
     "term": "Locutoire, illocutoire, perlocutoire",
     "def": "Locutoire = dire des mots ; illocutoire = l'action faite EN disant (ordonner, promettre) ; perlocutoire = l'effet produit PAR le fait de dire.",
     "ex": "« Attention, ça glisse ! » : les mots (locutoire), l'avertissement (illocutoire), l'ami qui ralentit (perlocutoire).",
     "tip": "EN disant = illocutoire ; PAR le fait de dire = perlocutoire."
    },
    {
     "g": "austin",
     "term": "Conditions de félicité",
     "def": "Conditions nécessaires pour qu'un acte réussisse : autorité du locuteur, rituel, sincérité, cadre social.",
     "ex": "Un passant qui dit « Je vous déclare mari et femme » ne marie personne.",
     "tip": "Il faut l'autorité et le bon cadre."
    },
    {
     "g": "searle",
     "term": "Les 5 actes de Searle",
     "def": "John R. Searle (1969) classe les actes illocutoires en 5 catégories : assertifs, directifs, commissifs, expressifs, déclarations (+ les actes indirects).",
     "ex": "« Les cours reprennent à 8 h » (assertif), « Inscrivez-vous » (directif), « On vous rembourse » (commissif), « Merci » (expressif), « Séance ouverte » (déclaration).",
     "tip": "Astuce : « ADCED »."
    },
    {
     "g": "searle",
     "term": "Actes assertifs",
     "def": "Présenter un fait comme vrai : informer, expliquer, affirmer.",
     "ex": "« Les cours reprennent à 8 h. »",
     "tip": "Assertif = affirmer."
    },
    {
     "g": "searle",
     "term": "Actes directifs",
     "def": "Chercher à faire agir le destinataire : demander, ordonner, inviter.",
     "ex": "« Inscrivez-vous avant vendredi. »",
     "tip": "Directif = faire agir l'autre."
    },
    {
     "g": "searle",
     "term": "Actes commissifs",
     "def": "Engager le locuteur dans le futur : promettre, garantir.",
     "ex": "« Nous vous rembourserons sous 48 h. »",
     "tip": "Commissif = je m'engage."
    },
    {
     "g": "searle",
     "term": "Actes expressifs",
     "def": "Exprimer un état affectif : remercier, s'excuser, féliciter.",
     "ex": "« Merci pour votre soutien. »",
     "tip": "Expressif = émotion."
    },
    {
     "g": "searle",
     "term": "Déclarations",
     "def": "Modifier la réalité institutionnelle en le disant de façon officielle.",
     "ex": "« Je déclare la séance ouverte. »",
     "tip": "La parole change la réalité."
    },
    {
     "g": "searle",
     "term": "Actes indirects",
     "def": "La forme grammaticale cache l'intention réelle, souvent par politesse.",
     "ex": "« Pouvez-vous fermer la porte ? » = une demande, pas une question sur ta capacité.",
     "tip": "Forme ≠ intention."
    }
   ],
   "groups": {
    "austin": "Austin : dire, c'est faire",
    "searle": "Searle : les 5 actes"
   }
  },
  {
   "key": "infl",
   "label": "S7-8 · Influence et représentation",
   "emoji": "🧲",
   "concepts": [],
   "qcm": [
    {
     "q": "Quelle est la différence entre persuader et manipuler ?",
     "a": "Persuader se fait à découvert, manipuler en trompant.",
     "wrong": [
      "Persuader est toujours inconscient, manipuler toujours visible.",
      "Il n'y a aucune différence.",
      "Manipuler consiste à transmettre des données neutres."
     ],
     "explain": "Informer, persuader, influencer, manipuler : 4 notions distinctes.",
     "n": "Informer, persuader, influencer, manipuler"
    },
    {
     "q": "Que signifie « influencer » selon le cours ?",
     "a": "Orienter les pratiques, parfois sans le vouloir.",
     "wrong": [
      "Transmettre des données neutres.",
      "Chercher l'adhésion explicite à une attitude.",
      "Tromper de façon dissimulée."
     ],
     "explain": "L'influence peut être non intentionnelle.",
     "n": "Informer, persuader, influencer, manipuler"
    },
    {
     "q": "Que signifie « informer » selon le cours ?",
     "a": "Transmettre des données.",
     "wrong": [
      "Chercher l'adhésion explicite.",
      "Orienter les pratiques.",
      "Tromper le public."
     ],
     "explain": "Informer = transmettre.",
     "n": "Informer, persuader, influencer, manipuler"
    },
    {
     "q": "Quelles sont les trois preuves de la rhétorique d'Aristote ?",
     "a": "Ethos, logos, pathos.",
     "wrong": [
      "Inventio, dispositio, elocutio.",
      "Source, message, récepteur.",
      "Réciprocité, autorité, rareté."
     ],
     "explain": "Crédibilité, logique, émotion.",
     "n": "Ethos, logos, pathos"
    },
    {
     "q": "Qu'est-ce que l'ethos ?",
     "a": "La crédibilité et l'image du locuteur.",
     "wrong": [
      "La force logique des arguments.",
      "Les émotions suscitées chez l'auditoire.",
      "Le nombre de personnes touchées."
     ],
     "explain": "Ethos = qui parle.",
     "n": "Ethos, logos, pathos"
    },
    {
     "q": "Qu'est-ce que le logos ?",
     "a": "La logique des arguments.",
     "wrong": [
      "La crédibilité du locuteur.",
      "Les émotions suscitées.",
      "Le logo de la marque."
     ],
     "explain": "Logos = la raison.",
     "n": "Ethos, logos, pathos"
    },
    {
     "q": "Qu'est-ce que le pathos ?",
     "a": "Les émotions du public.",
     "wrong": [
      "La logique des arguments.",
      "L'image du locuteur.",
      "La structure du discours."
     ],
     "explain": "Pathos = l'émotion.",
     "n": "Ethos, logos, pathos"
    },
    {
     "q": "Une campagne montre un médecin célèbre recommandant un vaccin. Quelle preuve rhétorique est surtout mobilisée ?",
     "a": "L'ethos.",
     "wrong": [
      "Le pathos.",
      "Le logos.",
      "La réactance."
     ],
     "explain": "On s'appuie sur la crédibilité de la personne.",
     "n": "Ethos, logos, pathos"
    },
    {
     "q": "Une association montre un enfant en larmes pour récolter des dons. Quelle preuve rhétorique est surtout mobilisée ?",
     "a": "Le pathos.",
     "wrong": [
      "L'ethos.",
      "Le logos.",
      "L'ancrage."
     ],
     "explain": "On joue sur l'émotion.",
     "n": "Ethos, logos, pathos"
    },
    {
     "q": "Selon Carl Hovland (École de Yale), quelles sont les 3 variables de la persuasion ?",
     "a": "La source, le message et le récepteur.",
     "wrong": [
      "L'ethos, le logos et le pathos.",
      "La voie centrale, la voie périphérique et la réactance.",
      "Le signifiant, le signifié et le référent."
     ],
     "explain": "Source (crédibilité), message (clarté), récepteur (attention, implication).",
     "n": "Hovland (École de Yale)"
    },
    {
     "q": "Que propose le modèle ELM de Petty et Cacioppo (1980) ?",
     "a": "Deux voies : centrale et périphérique.",
     "wrong": [
      "Trois positions de lecture.",
      "Cinq catégories d'actes.",
      "Quatre fonctions du cadrage."
     ],
     "explain": "Elaboration Likelihood Model.",
     "n": "Modèle ELM"
    },
    {
     "q": "Qu'est-ce que la voie centrale dans le modèle ELM ?",
     "a": "Une analyse poussée des arguments.",
     "wrong": [
      "Un traitement rapide fondé sur des indices de surface.",
      "Le refus du message.",
      "L'imitation de la majorité."
     ],
     "explain": "Changement durable.",
     "n": "Modèle ELM"
    },
    {
     "q": "Qu'est-ce que la voie périphérique dans le modèle ELM ?",
     "a": "Un traitement rapide, sur des indices de surface.",
     "wrong": [
      "Un traitement approfondi des arguments.",
      "Une lecture oppositionnelle.",
      "La crédibilité du locuteur."
     ],
     "explain": "Changement plus fragile.",
     "n": "Modèle ELM"
    },
    {
     "q": "Un ado achète une boisson parce qu'elle a des millions de likes et une musique entraînante. Quelle voie (ELM) est en jeu ?",
     "a": "La voie périphérique.",
     "wrong": [
      "La voie centrale.",
      "La voie oppositionnelle.",
      "La voie symétrique."
     ],
     "explain": "Il se fie à des indices de surface.",
     "n": "Modèle ELM"
    },
    {
     "q": "Quels sont les principes de Cialdini cités dans le cours ?",
     "a": "Réciprocité, autorité, preuve sociale, rareté.",
     "wrong": [
      "Ethos, logos, pathos.",
      "Spécifique, mesurable, atteignable, réaliste.",
      "Ancrage et relais."
     ],
     "explain": "Leviers d'influence.",
     "n": "Principes de Cialdini"
    },
    {
     "q": "« Plus que 3 places disponibles ! » : quel principe de Cialdini est utilisé ?",
     "a": "La rareté.",
     "wrong": [
      "La réciprocité.",
      "La preuve sociale.",
      "L'autorité."
     ],
     "explain": "Ce qui est rare paraît plus désirable.",
     "n": "Principes de Cialdini"
    },
    {
     "q": "« 9 clients sur 10 recommandent ce produit » : quel principe de Cialdini est utilisé ?",
     "a": "La preuve sociale.",
     "wrong": [
      "La rareté.",
      "La réciprocité.",
      "L'autorité."
     ],
     "explain": "On imite la majorité.",
     "n": "Principes de Cialdini"
    },
    {
     "q": "Un magasin offre un petit cadeau puis propose un achat. Quel principe de Cialdini est utilisé ?",
     "a": "La réciprocité.",
     "wrong": [
      "La rareté.",
      "L'autorité.",
      "La preuve sociale."
     ],
     "explain": "On se sent redevable.",
     "n": "Principes de Cialdini"
    },
    {
     "q": "Selon Pierre Bourdieu, de quoi dépend la force d'une parole ?",
     "a": "De sa légitimité sociale (capital symbolique).",
     "wrong": [
      "Du volume de la voix.",
      "Du nombre de mots utilisés.",
      "Uniquement de la logique des arguments."
     ],
     "explain": "Le pouvoir symbolique.",
     "n": "Pouvoir symbolique (Bourdieu)"
    },
    {
     "q": "Qu'est-ce que la réactance psychologique (Jack Brehm, 1966) ?",
     "a": "Le rejet d'un message qui menace notre liberté.",
     "wrong": [
      "La tendance à imiter la majorité.",
      "Le fait de se sentir redevable après un cadeau.",
      "Le traitement approfondi des arguments."
     ],
     "explain": "Trop d'injonction peut produire l'effet contraire.",
     "n": "Réactance (Brehm)"
    },
    {
     "q": "Un message « Tu DOIS arrêter de fumer maintenant ! » pousse certains à fumer davantage. Quel phénomène est-ce ?",
     "a": "La réactance.",
     "wrong": [
      "La preuve sociale.",
      "La voie centrale.",
      "La mise à l'agenda."
     ],
     "explain": "La liberté de choix se sent menacée.",
     "n": "Réactance (Brehm)"
    },
    {
     "q": "Selon le cours, qu'est-ce qu'une représentation ?",
     "a": "Une sélection et un cadrage de la réalité.",
     "wrong": [
      "Une copie parfaite et neutre de la réalité.",
      "Une invention totale sans lien avec le réel.",
      "Un spectacle de théâtre."
     ],
     "explain": "Représenter, c'est choisir et cadrer.",
     "n": "Représentation"
    },
    {
     "q": "Selon Bourdieu, pourquoi tous les acteurs ne peuvent-ils pas imposer leur vision de la réalité ?",
     "a": "Parce que leurs accès aux médias sont inégaux.",
     "wrong": [
      "Parce que les médias sont tous neutres.",
      "Parce que seul l'État peut parler.",
      "Parce que le public ne lit plus."
     ],
     "explain": "Légitimité et pouvoir symbolique.",
     "n": "Pouvoir symbolique (Bourdieu)"
    },
    {
     "q": "Que dit la théorie de la mise à l'agenda (McCombs & Shaw, 1972) ?",
     "a": "Les médias disent à quoi penser, pas quoi penser.",
     "wrong": [
      "Les médias disent exactement quoi penser.",
      "Les médias n'ont aucun effet sur l'opinion.",
      "Le public choisit seul tous les sujets importants."
     ],
     "explain": "Agenda-setting.",
     "n": "Mise à l'agenda"
    },
    {
     "q": "Qu'est-ce que la saillance ?",
     "a": "La visibilité accordée à un thème.",
     "wrong": [
      "La crédibilité du locuteur.",
      "Le rejet d'un message.",
      "La façon de cadrer un problème."
     ],
     "explain": "Plus on en parle, plus ça semble important.",
     "n": "Mise à l'agenda"
    },
    {
     "q": "Selon Robert Entman (1993), que signifie « cadrer » (framing) ?",
     "a": "Mettre en avant certains aspects du réel.",
     "wrong": [
      "Mettre une image dans un cadre.",
      "Choisir les sujets dont on parle.",
      "Mesurer l'audience d'un média."
     ],
     "explain": "Le cadrage porte sur le « comment ».",
     "n": "Cadrage (Entman)"
    },
    {
     "q": "Quelles sont les 4 fonctions du cadrage selon Entman ?",
     "a": "Problème, causes, jugement moral, solutions.",
     "wrong": [
      "Observer, interpréter, contextualiser, relier.",
      "Attention, intérêt, désir, action.",
      "Informer, persuader, influencer, manipuler."
     ],
     "explain": "Les 4 fonctions du framing.",
     "n": "Cadrage (Entman)"
    },
    {
     "q": "Quelle question principale pose la mise à l'agenda ?",
     "a": "De quels sujets parle-t-on ?",
     "wrong": [
      "Comment en parle-t-on ?",
      "Qui a le droit de parler ?",
      "Qui finance les médias ?"
     ],
     "explain": "Agenda = quels sujets.",
     "n": "Mise à l'agenda"
    },
    {
     "q": "Quelle question principale pose le cadrage (Entman) ?",
     "a": "Comment en parle-t-on ?",
     "wrong": [
      "De quels sujets parle-t-on ?",
      "Qui a le droit de parler ?",
      "Combien de personnes écoutent ?"
     ],
     "explain": "Cadrage = angles, causes, jugements, solutions.",
     "n": "Cadrage (Entman)"
    },
    {
     "q": "Quelle question principale pose le pouvoir symbolique (Bourdieu) ?",
     "a": "Qui a le droit de parler ?",
     "wrong": [
      "De quels sujets parle-t-on ?",
      "Comment en parle-t-on ?",
      "Quel canal utilise-t-on ?"
     ],
     "explain": "Légitimité sociale de l'énonciateur.",
     "n": "Pouvoir symbolique (Bourdieu)"
    },
    {
     "q": "Un JT parle tous les soirs d'insécurité ; le public finit par la juger prioritaire. Quelle théorie l'explique ?",
     "a": "L'agenda-setting.",
     "wrong": [
      "La réactance psychologique.",
      "La double contrainte.",
      "L'ancrage."
     ],
     "explain": "La saillance accrue d'un thème augmente son importance perçue.",
     "n": "Mise à l'agenda"
    },
    {
     "q": "Un média présente une grève uniquement sous l'angle « usagers pris en otage ». Quel concept est-ce ?",
     "a": "Le cadrage (framing).",
     "wrong": [
      "La mise à l'agenda.",
      "La dénotation.",
      "L'acte commissif."
     ],
     "explain": "On sélectionne un aspect et on oriente le jugement.",
     "n": "Cadrage (Entman)"
    }
   ],
   "vf": [
    {
     "s": "Manipuler, c'est chercher l'adhésion explicite à une attitude.",
     "v": false,
     "explain": "Ça, c'est persuader ; manipuler est une influence dissimulée par la tromperie.",
     "n": "Informer, persuader, influencer, manipuler"
    },
    {
     "s": "Le pathos correspond aux émotions suscitées chez l'auditoire.",
     "v": true,
     "explain": "Ethos = crédibilité, logos = logique, pathos = émotion.",
     "n": "Ethos, logos, pathos"
    },
    {
     "s": "Dans le modèle ELM, la voie centrale produit un changement plus durable.",
     "v": true,
     "explain": "Traitement approfondi des arguments.",
     "n": "Modèle ELM"
    },
    {
     "s": "Selon McCombs et Shaw, les médias disent au public quoi penser.",
     "v": false,
     "explain": "Ils disent à quoi penser.",
     "n": "Mise à l'agenda"
    },
    {
     "s": "Le cadrage d'Entman a quatre fonctions.",
     "v": true,
     "explain": "Définir le problème, désigner les causes, juger, suggérer des solutions.",
     "n": "Cadrage (Entman)"
    },
    {
     "s": "La réactance pousse parfois à adopter le comportement inverse de celui demandé.",
     "v": true,
     "explain": "Brehm, 1966.",
     "n": "Réactance (Brehm)"
    }
   ],
   "notions": [
    {
     "g": "notions",
     "term": "Informer, persuader, influencer, manipuler",
     "def": "Informer = transmettre des données ; persuader = chercher l'adhésion de façon explicite ; influencer = orienter les pratiques, parfois sans le vouloir ; manipuler = influence cachée, basée sur la tromperie.",
     "ex": "Une pub qui dit « goûtez, c'est bon » persuade ; une fausse étude cachée dans un article manipule.",
     "tip": "Manipuler = caché + tromperie."
    },
    {
     "g": "theories",
     "term": "Ethos, logos, pathos",
     "def": "Les 3 preuves d'Aristote : ethos = crédibilité du locuteur ; logos = logique des arguments ; pathos = émotions du public.",
     "ex": "Un médecin (ethos) cite des chiffres (logos) et montre un patient guéri (pathos).",
     "tip": "Qui parle / quels arguments / quelle émotion."
    },
    {
     "g": "theories",
     "term": "Hovland (École de Yale)",
     "def": "La persuasion dépend de 3 variables : la source (crédibilité), le message (clarté, structure) et le récepteur (attention, implication).",
     "ex": "Un message clair, venant d'un expert, convainc mieux un public intéressé.",
     "tip": "Source, message, récepteur."
    },
    {
     "g": "theories",
     "term": "Modèle ELM",
     "def": "Petty et Cacioppo (1980) : voie centrale (on analyse les arguments, changement durable) ou voie périphérique (indices de surface : likes, célébrité, musique).",
     "ex": "Lire les avis détaillés d'un téléphone (centrale) vs l'acheter parce qu'un influenceur l'a (périphérique).",
     "tip": "Centrale = durable ; périphérique = fragile."
    },
    {
     "g": "theories",
     "term": "Principes de Cialdini",
     "def": "Réciprocité, autorité, preuve sociale (imiter la majorité), rareté.",
     "ex": "« Plus que 3 places ! » (rareté) ; « 9 clients sur 10 recommandent » (preuve sociale).",
     "tip": "4 leviers à reconnaître."
    },
    {
     "g": "theories",
     "term": "Pouvoir symbolique (Bourdieu)",
     "def": "La force d'une parole dépend du capital symbolique et de la légitimité sociale reconnue à celui qui parle.",
     "ex": "Le même conseil a plus de poids venant d'un professeur que d'un inconnu.",
     "tip": "Qui a le droit de parler ?"
    },
    {
     "g": "theories",
     "term": "Réactance (Brehm)",
     "def": "Quand on sent sa liberté menacée, on rejette le message ou on fait l'inverse.",
     "ex": "« Interdit de toucher ! » donne encore plus envie de toucher.",
     "tip": "Trop d'injonction = effet inverse."
    },
    {
     "g": "repr",
     "term": "Représentation",
     "def": "Une sélection, une dénomination et un cadrage de la réalité : elle propose une façon de comprendre le réel, sans l'inventer.",
     "ex": "Parler de « migrants » ou de « réfugiés » ne cadre pas la même réalité.",
     "tip": "Représenter = choisir et cadrer."
    },
    {
     "g": "repr",
     "term": "Mise à l'agenda",
     "def": "McCombs et Shaw (1972) : les médias ne disent pas quoi penser, mais à quoi penser. La saillance (visibilité, fréquence) d'un thème augmente son importance perçue.",
     "ex": "Si le JT parle d'insécurité tous les soirs, le public la juge prioritaire.",
     "tip": "Question : de quels sujets parle-t-on ?"
    },
    {
     "g": "repr",
     "term": "Cadrage (Entman)",
     "def": "Sélectionner certains aspects de la réalité pour les rendre saillants. 4 fonctions : définir le problème, désigner les causes, juger moralement, suggérer des solutions.",
     "ex": "Une grève présentée sous l'angle « usagers pris en otage ».",
     "tip": "Question : comment en parle-t-on ?"
    }
   ],
   "groups": {
    "notions": "Informer, persuader…",
    "theories": "Les théories de l'influence",
    "repr": "La représentation"
   }
  },
  {
   "key": "recap",
   "label": "Les 8 paradigmes et les auteurs",
   "emoji": "🗂️",
   "concepts": [],
   "qcm": [
    {
     "q": "Quel paradigme correspond à la séance 1 (Shannon, Weaver, Lasswell, Wiener) ?",
     "a": "La communication comme transmission.",
     "wrong": [
      "La communication comme relation.",
      "La communication comme action.",
      "La communication comme représentation."
     ],
     "explain": "S1 Transmission.",
     "n": "Modèle de Shannon"
    },
    {
     "q": "Quel paradigme correspond à la séance 2 (Palo Alto, Bateson, Watzlawick) ?",
     "a": "La communication comme relation.",
     "wrong": [
      "La communication comme interaction.",
      "La communication comme influence.",
      "La communication comme transmission."
     ],
     "explain": "S2 Relation.",
     "n": "École de Palo Alto"
    },
    {
     "q": "Quel paradigme correspond à la séance 3 (Birdwhistell, Hall, Goffman) ?",
     "a": "La communication comme interaction.",
     "wrong": [
      "La communication comme relation.",
      "La communication comme représentation.",
      "La production de sens."
     ],
     "explain": "S3 Interaction.",
     "n": "Kinésique (Birdwhistell)"
    },
    {
     "q": "Quel paradigme correspond aux séances 4 et 5 (Saussure, Barthes, Hall) ?",
     "a": "La production de sens.",
     "wrong": [
      "La communication comme action.",
      "La communication comme influence.",
      "La communication comme transmission."
     ],
     "explain": "S4-5 Sens.",
     "n": "Signe linguistique (Saussure)"
    },
    {
     "q": "Quel paradigme correspond à la séance 6 (Austin, Searle) ?",
     "a": "La communication comme action.",
     "wrong": [
      "La communication comme interaction.",
      "La production de sens.",
      "La communication comme influence."
     ],
     "explain": "S6 Action : la pragmatique.",
     "n": "Constatif / performatif (Austin)"
    },
    {
     "q": "Quel paradigme correspond à la séance 7 (Aristote, Hovland, ELM, Cialdini, Brehm) ?",
     "a": "La communication comme influence.",
     "wrong": [
      "La communication comme représentation.",
      "La communication comme relation.",
      "La communication comme action."
     ],
     "explain": "S7 Influence.",
     "n": "Ethos, logos, pathos"
    },
    {
     "q": "Quel paradigme correspond à la séance 8 (Bourdieu, McCombs & Shaw, Entman) ?",
     "a": "La communication comme représentation.",
     "wrong": [
      "La communication comme influence.",
      "La communication comme transmission.",
      "La production de sens."
     ],
     "explain": "S8 Représentation.",
     "n": "Représentation"
    },
    {
     "q": "Quel auteur associe-t-on au feedback ?",
     "a": "Norbert Wiener.",
     "wrong": [
      "Claude Shannon.",
      "Harold Lasswell.",
      "Gregory Bateson."
     ],
     "explain": "Wiener, cybernétique, 1948.",
     "n": "Feedback (Wiener)"
    },
    {
     "q": "Quel auteur associe-t-on aux 5 axiomes de la communication ?",
     "a": "Paul Watzlawick.",
     "wrong": [
      "Gregory Bateson.",
      "Erving Goffman.",
      "John Searle."
     ],
     "explain": "Watzlawick, 1967.",
     "n": "Les 5 axiomes de Watzlawick"
    },
    {
     "q": "Quel auteur associe-t-on à la mise en scène de la vie quotidienne ?",
     "a": "Erving Goffman.",
     "wrong": [
      "Edward T. Hall.",
      "Ray Birdwhistell.",
      "Pierre Bourdieu."
     ],
     "explain": "Scène et coulisses.",
     "n": "Mise en scène de soi (Goffman)"
    },
    {
     "q": "Quel auteur associe-t-on à l'ancrage et au relais ?",
     "a": "Roland Barthes.",
     "wrong": [
      "Ferdinand de Saussure.",
      "Stuart Hall.",
      "Robert Entman."
     ],
     "explain": "Rapport texte/image.",
     "n": "Ancrage"
    },
    {
     "q": "Quel auteur associe-t-on à l'encodage/décodage ?",
     "a": "Stuart Hall.",
     "wrong": [
      "Edward T. Hall.",
      "Roland Barthes.",
      "Carl Hovland."
     ],
     "explain": "Attention : Stuart Hall (sens) ≠ Edward T. Hall (proxémique).",
     "n": "Encodage / décodage (Stuart Hall)"
    },
    {
     "q": "Quel auteur associe-t-on à la proxémique ?",
     "a": "Edward T. Hall.",
     "wrong": [
      "Stuart Hall.",
      "Ray Birdwhistell.",
      "Paul Watzlawick."
     ],
     "explain": "Edward T. Hall, les 4 zones.",
     "n": "Proxémique (Edward T. Hall)"
    },
    {
     "q": "Quel auteur associe-t-on aux actes locutoire, illocutoire et perlocutoire ?",
     "a": "John L. Austin.",
     "wrong": [
      "John R. Searle.",
      "Ferdinand de Saussure.",
      "Harold Lasswell."
     ],
     "explain": "Austin, 1962.",
     "n": "Locutoire, illocutoire, perlocutoire"
    },
    {
     "q": "Quel auteur associe-t-on aux 5 catégories d'actes illocutoires ?",
     "a": "John R. Searle.",
     "wrong": [
      "John L. Austin.",
      "Robert Cialdini.",
      "Paul Watzlawick."
     ],
     "explain": "Searle, 1969.",
     "n": "Les 5 actes de Searle"
    },
    {
     "q": "Quel auteur associe-t-on au signifiant et au signifié ?",
     "a": "Ferdinand de Saussure.",
     "wrong": [
      "Roland Barthes.",
      "Stuart Hall.",
      "Claude Shannon."
     ],
     "explain": "Le signe linguistique.",
     "n": "Signifiant / signifié"
    },
    {
     "q": "Quel auteur associe-t-on à la double contrainte ?",
     "a": "Gregory Bateson.",
     "wrong": [
      "Paul Watzlawick.",
      "Jack Brehm.",
      "Erving Goffman."
     ],
     "explain": "Double bind.",
     "n": "Double contrainte"
    },
    {
     "q": "Quel auteur associe-t-on à la kinésique ?",
     "a": "Ray Birdwhistell.",
     "wrong": [
      "Edward T. Hall.",
      "Erving Goffman.",
      "Carl Hovland."
     ],
     "explain": "Gestes, mimiques, postures.",
     "n": "Kinésique (Birdwhistell)"
    },
    {
     "q": "Quel auteur associe-t-on à la réactance psychologique ?",
     "a": "Jack Brehm.",
     "wrong": [
      "Robert Cialdini.",
      "Richard Petty.",
      "Pierre Bourdieu."
     ],
     "explain": "Brehm, 1966.",
     "n": "Réactance (Brehm)"
    },
    {
     "q": "Quels auteurs associe-t-on au modèle ELM ?",
     "a": "Petty et Cacioppo.",
     "wrong": [
      "McCombs et Shaw.",
      "Shannon et Weaver.",
      "Bateson et Jackson."
     ],
     "explain": "ELM, 1980.",
     "n": "Modèle ELM"
    }
   ],
   "vf": [],
   "notions": [],
   "groups": {}
  }
 ]
};
});
