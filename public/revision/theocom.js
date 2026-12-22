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
     "explain": "Informare = donner une forme. Le sens évolue ensuite vers s'informer, diffuser une nouvelle, puis le contenu médiatique."
    },
    {
     "q": "D'où vient le mot « communication » ?",
     "a": "Du latin communicare, « rendre commun », lié à l'idée de communion et de partage.",
     "wrong": [
      "Du latin informare, « donner une forme ».",
      "Du grec kommunikos, « transmettre un signal ».",
      "Du français « commune », le lieu où l'on se réunit."
     ],
     "explain": "Communicare (XIVe s.) = rendre commun ; puis accès/passage, transmission technique, médias de masse."
    },
    {
     "q": "Comment Rieffel (1995) définit-il l'information ?",
     "a": "Un stock de données (messages, signaux, symboles) transformé par le processus de communication.",
     "wrong": [
      "L'action d'échanger des messages et le résultat de cet échange.",
      "La réduction d'incertitude mesurée mathématiquement.",
      "Ce qui est neuf, vrai et important pour le public."
     ],
     "explain": "Rieffel : l'information est un stock de données transformé par la communication."
    },
    {
     "q": "Comment Rieffel et Balle définissent-ils la communication ?",
     "a": "L'action d'échanger des messages et le résultat de cet échange.",
     "wrong": [
      "Un stock de données transformé par un processus.",
      "La transmission d'un signal avec un minimum d'erreur.",
      "L'étude des distances entre interlocuteurs."
     ],
     "explain": "Rieffel (1995) & Balle (1998) : action d'échanger des messages + résultat de l'échange."
    },
    {
     "q": "Quelles sont les 5 étapes de la préparation du discours dans la rhétorique d'Aristote ?",
     "a": "Inventio, dispositio, elocutio, memoria, actio.",
     "wrong": [
      "Ethos, logos, pathos, kairos, topos.",
      "Attention, intérêt, désir, action, fidélisation.",
      "Who, what, which channel, whom, what effect."
     ],
     "explain": "Trouver les arguments, les organiser, choisir le style, mémoriser, prononcer en public."
    },
    {
     "q": "Dans la rhétorique classique, à quoi correspond l'inventio ?",
     "a": "Trouver les arguments.",
     "wrong": [
      "Organiser les arguments.",
      "Choisir le style et les mots.",
      "Prononcer le discours en public."
     ],
     "explain": "Inventio = trouver ; dispositio = organiser ; elocutio = style ; memoria ; actio."
    },
    {
     "q": "Dans la rhétorique classique, à quoi correspond la dispositio ?",
     "a": "Organiser les arguments.",
     "wrong": [
      "Trouver les arguments.",
      "Mémoriser le discours.",
      "Choisir le style et les mots."
     ],
     "explain": "La dispositio est l'organisation du discours."
    },
    {
     "q": "Dans la rhétorique classique, à quoi correspond l'elocutio ?",
     "a": "Choisir le style et les mots.",
     "wrong": [
      "Prononcer le discours en public.",
      "Trouver les arguments.",
      "Organiser les parties du discours."
     ],
     "explain": "Elocutio = le style et le choix des mots."
    },
    {
     "q": "Dans la rhétorique classique, à quoi correspond l'actio (ou pronuntiatio) ?",
     "a": "Prononcer le discours en public.",
     "wrong": [
      "Mémoriser le discours.",
      "Trouver les arguments.",
      "Choisir les mots."
     ],
     "explain": "Actio/pronuntiatio = la prononciation devant le public."
    },
    {
     "q": "Quels sont les trois niveaux du contenu (message) dans la communication humaine ?",
     "a": "Le verbal, le para-verbal et le non-verbal.",
     "wrong": [
      "Le spatio-temporel, le culturel et le psychosociologique.",
      "Le technique, le sémantique et l'efficacité.",
      "Le digital, l'analogique et le symbolique."
     ],
     "explain": "Verbal = mots ; para-verbal = accent, intonation, prosodie ; non-verbal = gestes, regard, distances, tenues."
    },
    {
     "q": "L'intonation, l'accent et la prosodie relèvent de quel niveau du message ?",
     "a": "Le para-verbal.",
     "wrong": [
      "Le verbal.",
      "Le non-verbal.",
      "Le contexte culturel."
     ],
     "explain": "Le para-verbal concerne la voix : phonologie, intonation, accentuation."
    },
    {
     "q": "Les gestes, les mimiques, le regard et les tenues relèvent de quel niveau du message ?",
     "a": "Le non-verbal.",
     "wrong": [
      "Le para-verbal.",
      "Le verbal.",
      "Le contexte psychosociologique."
     ],
     "explain": "Le non-verbal : gestes, mimiques, postures, regard, distances, tenues."
    },
    {
     "q": "Selon DeVito (1993), quels sont les trois types de contexte ?",
     "a": "Spatio-temporel, culturel et psychosociologique.",
     "wrong": [
      "Verbal, para-verbal et non-verbal.",
      "Technique, sémantique et efficacité.",
      "Intime, personnel et social."
     ],
     "explain": "Spatio-temporel (lieu, moment, durée), culturel (valeurs, normes), psychosociologique (statuts, humeurs, formalisme)."
    },
    {
     "q": "Les statuts des interlocuteurs, leurs humeurs et le degré de formalisme relèvent de quel contexte (DeVito) ?",
     "a": "Le contexte psychosociologique.",
     "wrong": [
      "Le contexte culturel.",
      "Le contexte spatio-temporel.",
      "Le contexte technique."
     ],
     "explain": "Psychosociologique = statuts, humeurs, formalisme."
    },
    {
     "q": "Quel problème le modèle de Claude Shannon (1948) cherche-t-il à résoudre ?",
     "a": "Un problème d'ingénierie des télécoms : reproduire un signal à travers un canal avec le minimum d'erreur.",
     "wrong": [
      "Comprendre comment le public interprète un message selon sa culture.",
      "Expliquer comment la propagande influence les foules.",
      "Décrire les rites d'interaction de la vie quotidienne."
     ],
     "explain": "Shannon travaille aux Bell Labs : modèle technique qui dissocie transmission et sens."
    },
    {
     "q": "Quel est le schéma linéaire de Shannon ?",
     "a": "Source → émetteur → signal → canal (+ bruit) → récepteur → destination.",
     "wrong": [
      "Émetteur → message → récepteur → feedback → émetteur.",
      "Qui → dit quoi → par quel canal → à qui → avec quel effet.",
      "Encodage → décodage → position de lecture."
     ],
     "explain": "Le bruit perturbe le signal dans le canal."
    },
    {
     "q": "Que mesure l'« information » chez Shannon ?",
     "a": "La réduction d'incertitude (la surprise) : un message imprévisible contient beaucoup d'information.",
     "wrong": [
      "La vérité et l'importance d'un message pour le public.",
      "Le nombre de personnes touchées par un message.",
      "La compréhension du sens par le récepteur."
     ],
     "explain": "Chez Shannon, un message absurde mais imprévisible contient beaucoup d'information."
    },
    {
     "q": "Qu'est-ce que la redondance chez Shannon ?",
     "a": "La répétition d'éléments prévisibles, qui diminue l'information nouvelle mais rend le message plus robuste face au bruit.",
     "wrong": [
      "Le bruit qui perturbe le canal.",
      "La part du message qui n'est pas comprise.",
      "Le retour d'information vers l'émetteur."
     ],
     "explain": "Redondance = moins d'information nouvelle, mais plus de résistance au bruit."
    },
    {
     "q": "Que dissocie strictement le modèle de Shannon ?",
     "a": "La fidélité de la transmission technique et la compréhension du sens.",
     "wrong": [
      "L'émetteur et la source.",
      "Le verbal et le non-verbal.",
      "Le contenu et la relation."
     ],
     "explain": "Shannon s'intéresse au signal, pas au sens."
    },
    {
     "q": "Quels sont les trois niveaux distingués par Warren Weaver (1949) ?",
     "a": "Technique (précision des symboles), sémantique (fidélité du sens) et efficacité (modification de la conduite du récepteur).",
     "wrong": [
      "Verbal, para-verbal et non-verbal.",
      "Locutoire, illocutoire et perlocutoire.",
      "Cognitif, affectif et conatif."
     ],
     "explain": "Weaver élargit Shannon aux sciences humaines."
    },
    {
     "q": "Au niveau C de Weaver (efficacité), que regarde-t-on ?",
     "a": "Si le message modifie la conduite du récepteur.",
     "wrong": [
      "Si les symboles sont transmis avec précision.",
      "Si le sens est fidèlement véhiculé.",
      "Si le canal est exempt de bruit."
     ],
     "explain": "Niveau A technique, B sémantique, C efficacité."
    },
    {
     "q": "Quelles sont les 5 questions de Lasswell (1948) ?",
     "a": "Who, What, Which channel, Whom, What effect(s).",
     "wrong": [
      "Qui, quoi, où, quand, pourquoi.",
      "Inventio, dispositio, elocutio, memoria, actio.",
      "Attention, intérêt, désir, action, satisfaction."
     ],
     "explain": "Qui dit quoi, par quel canal, à qui, avec quels effets."
    },
    {
     "q": "Dans quel contexte Lasswell a-t-il élaboré son modèle ?",
     "a": "L'étude de la propagande.",
     "wrong": [
      "L'ingénierie des télécommunications.",
      "L'observation des familles en thérapie.",
      "L'étude des gestes et mimiques."
     ],
     "explain": "Lasswell étudie la propagande ; récepteur vu comme cible passive."
    },
    {
     "q": "Quelle critique peut-on faire au modèle de Lasswell ?",
     "a": "Il est linéaire et unidirectionnel : le récepteur est vu comme une cible passive.",
     "wrong": [
      "Il oublie complètement l'émetteur.",
      "Il ne s'intéresse qu'aux gestes.",
      "Il est circulaire et trop complexe."
     ],
     "explain": "Schéma linéaire, unidirectionnel."
    },
    {
     "q": "Quelle notion Norbert Wiener (1948) introduit-il ?",
     "a": "Le feedback (rétroaction), une boucle de retour permettant l'autorégulation.",
     "wrong": [
      "Le bruit dans le canal.",
      "La double contrainte.",
      "La mise à l'agenda."
     ],
     "explain": "La cybernétique rompt avec la linéarité : dynamique circulaire et systémique."
    },
    {
     "q": "En quoi la cybernétique de Wiener rompt-elle avec les modèles précédents ?",
     "a": "Elle passe d'une vision linéaire à une dynamique circulaire et systémique.",
     "wrong": [
      "Elle supprime la notion d'émetteur.",
      "Elle mesure l'information en bits.",
      "Elle se limite aux médias de masse."
     ],
     "explain": "Grâce au feedback, la communication devient un système qui s'autorégule."
    }
   ],
   "vf": [
    {
     "s": "Le modèle de Shannon s'intéresse avant tout à la compréhension du sens.",
     "v": false,
     "explain": "Non : il dissocie la transmission technique de la compréhension du sens."
    },
    {
     "s": "Chez Shannon, un message imprévisible contient beaucoup d'information.",
     "v": true,
     "explain": "L'information mesure la réduction d'incertitude, la surprise."
    },
    {
     "s": "La redondance augmente l'information nouvelle d'un message.",
     "v": false,
     "explain": "Elle la diminue, mais rend le message plus robuste face au bruit."
    },
    {
     "s": "Le modèle de Lasswell est linéaire et voit le récepteur comme une cible passive.",
     "v": true,
     "explain": "C'est sa principale limite."
    },
    {
     "s": "Wiener introduit la notion de feedback.",
     "v": true,
     "explain": "La rétroaction permet l'autorégulation du système."
    },
    {
     "s": "Weaver distingue trois niveaux : technique, sémantique et efficacité.",
     "v": true,
     "explain": "Niveaux A, B et C."
    },
    {
     "s": "« Communication » vient du latin informare.",
     "v": false,
     "explain": "Communicare (rendre commun) ; informare donne « information »."
    },
    {
     "s": "Le para-verbal concerne les gestes et les postures.",
     "v": false,
     "explain": "Le para-verbal concerne la voix (intonation, accent) ; les gestes sont non-verbaux."
    }
   ]
  },
  {
   "key": "rela",
   "label": "S2 · Relation (Palo Alto, Watzlawick)",
   "emoji": "🔁",
   "concepts": [],
   "qcm": [
    {
     "q": "Quand et où apparaît l'École de Palo Alto ?",
     "a": "Dans les années 1950, en Californie.",
     "wrong": [
      "Dans les années 1920, à Vienne.",
      "Dans les années 1970, à Paris.",
      "Au XIXe siècle, à Londres."
     ],
     "explain": "Le « collège invisible » : Bateson, Watzlawick, Jackson."
    },
    {
     "q": "Quelle métaphore l'École de Palo Alto abandonne-t-elle ?",
     "a": "Celle du télégraphe.",
     "wrong": [
      "Celle de l'orchestre.",
      "Celle du théâtre.",
      "Celle du thermomètre."
     ],
     "explain": "Palo Alto remplace le télégraphe (transmission) par l'orchestre (système d'interactions)."
    },
    {
     "q": "Comment l'École de Palo Alto conçoit-elle la communication ?",
     "a": "Comme un système d'interactions relationnelles où chaque comportement influence autrui.",
     "wrong": [
      "Comme la transmission d'un signal d'un point A à un point B.",
      "Comme un outil de propagande.",
      "Comme un code linguistique fixe."
     ],
     "explain": "Approche systémique."
    },
    {
     "q": "Que signifie la circularité des comportements chez Bateson ?",
     "a": "Chaque acte est à la fois stimulus et réponse (A → B → A → B).",
     "wrong": [
      "L'émetteur parle toujours en premier.",
      "Le message revient toujours identique.",
      "Les comportements se répètent chaque jour."
     ],
     "explain": "Pas de début ni de fin : chacun réagit à l'autre."
    },
    {
     "q": "Que dit la métaphore de l'orchestre (Bateson) ?",
     "a": "La communication est un orchestre sans chef ni partition, où chacun ajuste son jeu aux autres avec plusieurs instruments (mots, gestes, postures).",
     "wrong": [
      "Un chef d'orchestre décide de tout ce qui est dit.",
      "Chaque musicien joue seul sans écouter les autres.",
      "La communication suit une partition écrite à l'avance."
     ],
     "explain": "Personne ne dirige : on s'ajuste en permanence."
    },
    {
     "q": "Qu'est-ce que la double contrainte (double bind) ?",
     "a": "Une situation paradoxale où l'on subit des injonctions contradictoires répétées, dans une relation de dépendance, sans pouvoir s'échapper ni dénoncer le paradoxe.",
     "wrong": [
      "Le fait de communiquer à la fois par des mots et des gestes.",
      "Une négociation entre deux parties égales.",
      "Le fait de répondre deux fois à la même question."
     ],
     "explain": "Exemple typique : « Sois spontané ! »."
    },
    {
     "q": "Combien d'axiomes Paul Watzlawick (1967) a-t-il formulés ?",
     "a": "Cinq.",
     "wrong": [
      "Trois.",
      "Quatre.",
      "Sept."
     ],
     "explain": "Les 5 axiomes de la communication."
    },
    {
     "q": "Que dit le premier axiome de Watzlawick ?",
     "a": "On ne peut pas ne pas communiquer : tout comportement en interaction a valeur de message.",
     "wrong": [
      "Toute communication a un contenu et une relation.",
      "La communication est symétrique ou complémentaire.",
      "Chacun ponctue les séquences à sa manière."
     ],
     "explain": "Même se taire ou ignorer est un message."
    },
    {
     "q": "Quelqu'un ignore volontairement son collègue dans l'ascenseur. Quel axiome illustre cette situation ?",
     "a": "On ne peut pas ne pas communiquer.",
     "wrong": [
      "Digital et analogique.",
      "Symétrie et complémentarité.",
      "Ponctuation des séquences."
     ],
     "explain": "Ignorer est un comportement qui a valeur de message."
    },
    {
     "q": "Selon le 2e axiome, que distingue-t-on dans toute communication ?",
     "a": "Le contenu (ce qui est dit) et la relation (comment le comprendre, qui situe les acteurs).",
     "wrong": [
      "Le signal et le bruit.",
      "Le signifiant et le signifié.",
      "L'encodage et le décodage."
     ],
     "explain": "La relation donne la clé de lecture du contenu."
    },
    {
     "q": "Que dit l'axiome de la ponctuation des séquences ?",
     "a": "Chaque partenaire découpe la chaîne des faits à sa manière et voit son acte comme une simple réaction à l'autre.",
     "wrong": [
      "Il faut toujours ponctuer ses phrases correctement.",
      "Le message doit avoir un début et une fin clairs.",
      "La communication est toujours linéaire."
     ],
     "explain": "« Je crie parce que tu te tais » / « Je me tais parce que tu cries »."
    },
    {
     "q": "« Je me renferme parce que tu me critiques » / « Je te critique parce que tu te renfermes ». Quel axiome cela illustre-t-il ?",
     "a": "La ponctuation des séquences.",
     "wrong": [
      "Contenu et relation.",
      "Digital et analogique.",
      "On ne peut pas ne pas communiquer."
     ],
     "explain": "Chacun voit son comportement comme une réaction à celui de l'autre."
    },
    {
     "q": "Qu'est-ce que le mode « digital » chez Watzlawick ?",
     "a": "Des signes conventionnels codés, sans lien de ressemblance (les mots).",
     "wrong": [
      "Les gestes, le ton et les mimiques.",
      "Les messages envoyés par ordinateur.",
      "Les échanges basés sur l'égalité."
     ],
     "explain": "Digital = mots ; analogique = ressemblance (gestes, ton…)."
    },
    {
     "q": "Qu'est-ce que le mode « analogique » chez Watzlawick ?",
     "a": "Une relation de ressemblance ou de correspondance directe (gestes, ton, mimiques, postures).",
     "wrong": [
      "Des signes conventionnels sans ressemblance, comme les mots.",
      "Les messages transmis par radio.",
      "Les échanges fondés sur la différence des positions."
     ],
     "explain": "Le mode analogique passe par le corps et la voix."
    },
    {
     "q": "Qu'est-ce qu'un échange « symétrique » ?",
     "a": "Un échange fondé sur l'égalité et la similitude, avec un risque d'escalade.",
     "wrong": [
      "Un échange fondé sur la différence et l'articulation des positions.",
      "Un échange où l'un parle et l'autre écoute.",
      "Un échange qui suit une question-réponse."
     ],
     "explain": "Symétrique = égalité ; complémentaire = différence."
    },
    {
     "q": "Qu'est-ce qu'un échange « complémentaire » ?",
     "a": "Un échange fondé sur la différence et l'articulation des positions (question/réponse, consigne/exécution).",
     "wrong": [
      "Un échange fondé sur l'égalité, avec risque d'escalade.",
      "Un échange où personne ne parle.",
      "Un échange entre deux personnes identiques."
     ],
     "explain": "Ex. : enseignant/élève, consigne/exécution."
    },
    {
     "q": "Deux collègues surenchérissent pour montrer qui a la meilleure idée. Quel type d'échange est-ce ?",
     "a": "Symétrique.",
     "wrong": [
      "Complémentaire.",
      "Analogique.",
      "Ponctué."
     ],
     "explain": "L'égalité recherchée crée un risque d'escalade."
    }
   ],
   "vf": [
    {
     "s": "Selon Watzlawick, il est possible de ne pas communiquer en se taisant.",
     "v": false,
     "explain": "Premier axiome : on ne peut pas ne pas communiquer."
    },
    {
     "s": "L'École de Palo Alto utilise la métaphore du télégraphe.",
     "v": false,
     "explain": "Elle l'abandonne au profit de l'orchestre."
    },
    {
     "s": "Dans un échange symétrique, il y a un risque d'escalade.",
     "v": true,
     "explain": "Il repose sur l'égalité et la similitude."
    },
    {
     "s": "Le mode digital correspond aux gestes et aux mimiques.",
     "v": false,
     "explain": "Digital = mots ; analogique = gestes, ton, mimiques."
    },
    {
     "s": "La double contrainte implique des injonctions contradictoires dans une relation de dépendance.",
     "v": true,
     "explain": "On ne peut ni s'échapper ni dénoncer le paradoxe."
    },
    {
     "s": "Dans la métaphore de l'orchestre, un chef dirige la communication.",
     "v": false,
     "explain": "Il n'y a ni chef ni partition."
    }
   ]
  },
  {
   "key": "inter",
   "label": "S3 · Interaction (Hall, Goffman)",
   "emoji": "🎭",
   "concepts": [],
   "qcm": [
    {
     "q": "Qu'étudie la kinésique de Ray Birdwhistell ?",
     "a": "Les mouvements corporels communicatifs : gestes, mimiques, postures, regards.",
     "wrong": [
      "L'usage de l'espace et des distances.",
      "Les signes linguistiques.",
      "Les effets des médias sur l'opinion."
     ],
     "explain": "Birdwhistell refuse un dictionnaire universel des gestes."
    },
    {
     "q": "Que refuse Birdwhistell à propos des gestes ?",
     "a": "L'idée d'un dictionnaire universel : le sens dépend toujours du contexte social et culturel.",
     "wrong": [
      "L'idée que les gestes communiquent.",
      "L'étude des mimiques.",
      "L'idée que le contexte compte."
     ],
     "explain": "Un même geste peut signifier autre chose selon la culture."
    },
    {
     "q": "Qu'étudie la proxémique d'Edward T. Hall ?",
     "a": "L'usage de l'espace et des distances interpersonnelles.",
     "wrong": [
      "Les mouvements du corps.",
      "Les actes de langage.",
      "La mise en scène de soi."
     ],
     "explain": "Hall identifie 4 zones : intime, personnelle, sociale, publique."
    },
    {
     "q": "Quelles sont les 4 zones de distance identifiées par Hall ?",
     "a": "Intime, personnelle, sociale, publique.",
     "wrong": [
      "Privée, familiale, professionnelle, publique.",
      "Proche, moyenne, lointaine, infinie.",
      "Scène, coulisses, public, extérieur."
     ],
     "explain": "Leur interprétation varie selon les cultures et les situations."
    },
    {
     "q": "Selon Hall, l'interprétation de la proximité est-elle la même partout ?",
     "a": "Non, elle varie selon les cultures et les situations.",
     "wrong": [
      "Oui, elle est universelle.",
      "Oui, mais seulement en Europe.",
      "Non, elle dépend uniquement de l'âge."
     ],
     "explain": "La proxémique est culturelle."
    },
    {
     "q": "Quelle métaphore Erving Goffman utilise-t-il pour analyser les interactions ?",
     "a": "Le théâtre : l'individu gère l'impression qu'il produit sur son public.",
     "wrong": [
      "L'orchestre sans chef.",
      "Le télégraphe.",
      "Le thermomètre."
     ],
     "explain": "La mise en scène de la vie quotidienne."
    },
    {
     "q": "Chez Goffman, qu'est-ce que la « scène » (front stage) ?",
     "a": "L'espace d'interaction où l'individu offre une image sélectionnée et contrôlée de lui-même.",
     "wrong": [
      "L'espace privé où l'on relâche son rôle.",
      "Le lieu où l'on prépare sa prestation.",
      "Le public qui regarde la représentation."
     ],
     "explain": "Sur scène, on contrôle l'image donnée."
    },
    {
     "q": "Chez Goffman, que sont les « coulisses » (back stage) ?",
     "a": "Les espaces privés hors de la vue du public, où l'on relâche son rôle ou prépare sa prestation.",
     "wrong": [
      "L'espace où l'on montre une image contrôlée.",
      "Le lieu public où l'on rencontre des inconnus.",
      "Le moment où l'on salue le public."
     ],
     "explain": "En coulisses, on peut tomber le masque."
    },
    {
     "q": "Comment Goffman s'applique-t-il aux réseaux sociaux selon le cours ?",
     "a": "Instagram ou LinkedIn rendent explicite la scène (photos choisies, retouchées), par opposition aux coulisses (essais ratés, doutes, quotidien).",
     "wrong": [
      "Les réseaux sociaux n'ont aucun rapport avec Goffman.",
      "Les réseaux sociaux montrent uniquement les coulisses.",
      "Les réseaux sociaux suppriment la mise en scène de soi."
     ],
     "explain": "Le feed est une scène ; les ratés restent en coulisses."
    },
    {
     "q": "Une influenceuse poste uniquement des photos retouchées et choisies. Selon Goffman, que montre-t-elle ?",
     "a": "La scène (front stage).",
     "wrong": [
      "Les coulisses (back stage).",
      "Une double contrainte.",
      "Une position oppositionnelle."
     ],
     "explain": "Image sélectionnée et contrôlée = la scène."
    }
   ],
   "vf": [
    {
     "s": "Birdwhistell pense qu'il existe un dictionnaire universel des gestes.",
     "v": false,
     "explain": "Il le refuse : le sens dépend du contexte social et culturel."
    },
    {
     "s": "Edward T. Hall identifie 4 zones de distance.",
     "v": true,
     "explain": "Intime, personnelle, sociale, publique."
    },
    {
     "s": "Chez Goffman, les coulisses sont l'espace où l'on contrôle l'image donnée au public.",
     "v": false,
     "explain": "C'est la scène ; en coulisses, on relâche son rôle."
    },
    {
     "s": "Goffman analyse les interactions à travers une métaphore théâtrale.",
     "v": true,
     "explain": "La présentation de soi."
    }
   ]
  },
  {
   "key": "sens",
   "label": "S4-5 · Production de sens (Saussure, Barthes, Hall)",
   "emoji": "🔍",
   "concepts": [],
   "qcm": [
    {
     "q": "Selon Saussure, de quoi est composé le signe linguistique ?",
     "a": "D'un signifiant (forme matérielle, acoustique ou visuelle) et d'un signifié (concept, idée mentale).",
     "wrong": [
      "D'une dénotation et d'une connotation.",
      "D'un contenu et d'une relation.",
      "D'un encodage et d'un décodage."
     ],
     "explain": "Deux éléments mentaux inséparables."
    },
    {
     "q": "Qu'est-ce que le signifié chez Saussure ?",
     "a": "Le concept abstrait, l'idée mentale, à ne pas confondre avec l'objet réel.",
     "wrong": [
      "La forme sonore ou écrite du mot.",
      "L'objet réel désigné par le mot.",
      "L'émotion suscitée par le mot."
     ],
     "explain": "Le signifié n'est pas la chose elle-même."
    },
    {
     "q": "Qu'est-ce que le signifiant chez Saussure ?",
     "a": "La forme matérielle, acoustique ou visuelle du signe.",
     "wrong": [
      "L'idée mentale associée au mot.",
      "L'objet réel.",
      "La connotation culturelle."
     ],
     "explain": "Le signifiant est la face « matérielle »."
    },
    {
     "q": "Que signifie « l'arbitraire du signe » ?",
     "a": "Le lien entre signifiant et signifié repose sur une convention sociale partagée.",
     "wrong": [
      "Chaque personne invente ses propres mots.",
      "Les signes ressemblent toujours à ce qu'ils désignent.",
      "Le sens d'un mot ne change jamais."
     ],
     "explain": "Rien dans « arbre » ne ressemble à un arbre : c'est une convention."
    },
    {
     "q": "Chez Barthes, qu'est-ce que la dénotation ?",
     "a": "Ce que l'image montre de façon littérale et objectivement identifiable par tous.",
     "wrong": [
      "Les significations culturelles associées aux éléments.",
      "La capacité d'un signe à produire plusieurs sens.",
      "Le texte qui guide la lecture de l'image."
     ],
     "explain": "Dénotation = message littéral."
    },
    {
     "q": "Chez Barthes, qu'est-ce que la connotation ?",
     "a": "Les significations culturelles, idées ou ambiances associées aux éléments dénotés, à partir de codes partagés.",
     "wrong": [
      "Ce que l'image montre littéralement.",
      "La forme matérielle d'un signe.",
      "La position de lecture du public."
     ],
     "explain": "Connotation = message symbolique."
    },
    {
     "q": "Une pub montre une voiture rouge devant une villa. « Voiture rouge, villa » relève de… ?",
     "a": "La dénotation.",
     "wrong": [
      "La connotation.",
      "Le relais.",
      "L'ancrage."
     ],
     "explain": "C'est ce qu'on voit littéralement ; « luxe, réussite » serait la connotation."
    },
    {
     "q": "Une pub montre une voiture rouge devant une villa. L'idée de « réussite sociale » relève de… ?",
     "a": "La connotation.",
     "wrong": [
      "La dénotation.",
      "Le signifiant.",
      "L'arbitraire du signe."
     ],
     "explain": "C'est une signification culturelle associée."
    },
    {
     "q": "Qu'est-ce que la polysémie d'un signe ?",
     "a": "Sa capacité à produire plusieurs significations.",
     "wrong": [
      "Le fait qu'il n'ait qu'un seul sens.",
      "Le fait qu'il soit écrit en plusieurs langues.",
      "Le fait qu'il soit répété plusieurs fois."
     ],
     "explain": "Une interprétation est légitime si elle repose sur des indices observables et argumentés."
    },
    {
     "q": "Quand une interprétation d'une image polysémique est-elle légitime ?",
     "a": "Quand elle repose sur des indices observables et argumentés.",
     "wrong": [
      "Quand elle correspond à l'avis personnel de chacun.",
      "Seulement quand l'auteur de l'image la confirme.",
      "Jamais : une image n'a qu'un seul sens."
     ],
     "explain": "Il faut s'appuyer sur ce qu'on observe."
    },
    {
     "q": "Quelles sont les 4 étapes de l'analyse sémiologique ?",
     "a": "Observer et décrire, interpréter, contextualiser, relier à l'objectif.",
     "wrong": [
      "Inventio, dispositio, elocutio, actio.",
      "Attention, intérêt, désir, action.",
      "Encoder, transmettre, décoder, répondre."
     ],
     "explain": "1 dénotation, 2 connotations, 3 public et codes, 4 intention de communication."
    },
    {
     "q": "Dans l'analyse sémiologique, à quoi correspond l'étape « observer et décrire » ?",
     "a": "La dénotation objective des éléments visibles (mots, images, couleurs, typographies).",
     "wrong": [
      "Les connotations suggérées.",
      "Le public visé et les codes culturels.",
      "L'adéquation avec l'intention de communication."
     ],
     "explain": "On décrit d'abord, sans interpréter."
    },
    {
     "q": "Dans l'analyse sémiologique, à quoi correspond l'étape « contextualiser » ?",
     "a": "Identifier le public visé et les codes culturels mobilisés.",
     "wrong": [
      "Décrire objectivement l'image.",
      "Relier les choix à l'objectif.",
      "Lister les couleurs utilisées."
     ],
     "explain": "3e étape : le contexte de réception."
    },
    {
     "q": "Chez Barthes, qu'est-ce que l'ancrage ?",
     "a": "Le texte guide la lecture d'une image polysémique en sélectionnant une interprétation privilégiée.",
     "wrong": [
      "Le texte et l'image apportent des infos complémentaires et construisent ensemble un récit.",
      "L'image remplace complètement le texte.",
      "Le public rejette le cadre proposé."
     ],
     "explain": "L'ancrage agit par identification (nommer) ou orientation (cadrer l'interprétation)."
    },
    {
     "q": "Chez Barthes, qu'est-ce que le relais ?",
     "a": "Le texte et l'image apportent des informations complémentaires que l'un ou l'autre ne fournit pas seul, et construisent ensemble un récit.",
     "wrong": [
      "Le texte fixe une seule lecture de l'image.",
      "Le texte répète exactement ce que montre l'image.",
      "L'image est supprimée au profit du texte."
     ],
     "explain": "Typique de la BD : bulles + dessins."
    },
    {
     "q": "Une légende de photo dit « Manifestation pacifique à Bruxelles ». Quelle fonction remplit-elle ?",
     "a": "L'ancrage.",
     "wrong": [
      "Le relais.",
      "La connotation.",
      "La double contrainte."
     ],
     "explain": "Le texte oriente la lecture de l'image."
    },
    {
     "q": "Dans une bande dessinée, les bulles et les dessins font avancer l'histoire ensemble. Quelle fonction est-ce ?",
     "a": "Le relais.",
     "wrong": [
      "L'ancrage.",
      "La dénotation.",
      "L'encodage."
     ],
     "explain": "Texte et image se complètent."
    },
    {
     "q": "Selon Stuart Hall (1980), qu'est-ce que l'encodage ?",
     "a": "L'organisation des signes lors de la conception pour privilégier une lecture préférentielle.",
     "wrong": [
      "Le travail d'interprétation des publics.",
      "La traduction d'un message en code binaire.",
      "Le rejet du message par le public."
     ],
     "explain": "L'émetteur encode en visant une lecture."
    },
    {
     "q": "Selon Stuart Hall, qu'est-ce que le décodage ?",
     "a": "Le travail d'interprétation des publics, selon leur position sociale et leurs cadres culturels.",
     "wrong": [
      "L'organisation des signes par le concepteur.",
      "La transmission technique du signal.",
      "La vérification des faits par un journaliste."
     ],
     "explain": "Le public ne reçoit pas passivement."
    },
    {
     "q": "Quelles sont les 3 positions de lecture selon Stuart Hall ?",
     "a": "Dominante-hégémonique, négociée, oppositionnelle.",
     "wrong": [
      "Cognitive, affective, conative.",
      "Locutoire, illocutoire, perlocutoire.",
      "Intime, sociale, publique."
     ],
     "explain": "Adhésion, adaptation, rejet."
    },
    {
     "q": "Qu'est-ce que la lecture « négociée » ?",
     "a": "Accepter globalement le message tout en adaptant ou discutant certains éléments.",
     "wrong": [
      "Adhérer totalement au cadre proposé.",
      "Comprendre le message mais rejeter tout le cadre de référence.",
      "Ne pas comprendre le message."
     ],
     "explain": "Position intermédiaire."
    },
    {
     "q": "Qu'est-ce que la lecture « oppositionnelle » ?",
     "a": "Comprendre le message mais rejeter totalement le cadre de référence.",
     "wrong": [
      "Adhérer totalement au message.",
      "Accepter globalement en discutant des détails.",
      "Ne pas recevoir le message."
     ],
     "explain": "On comprend, mais on refuse."
    },
    {
     "q": "Une spectatrice comprend une pub pour un SUV « écolo » mais la juge mensongère et la rejette. Quelle position de lecture adopte-t-elle ?",
     "a": "Oppositionnelle.",
     "wrong": [
      "Dominante-hégémonique.",
      "Négociée.",
      "Connotative."
     ],
     "explain": "Elle comprend mais rejette le cadre."
    },
    {
     "q": "Quelle est la formule sémiologique clé du cours ?",
     "a": "« Le communicant propose, le support oriente, le public interprète. »",
     "wrong": [
      "« Le médium est le message. »",
      "« On ne peut pas ne pas communiquer. »",
      "« Informer, c'est questionner. »"
     ],
     "explain": "Elle résume l'encodage/décodage."
    }
   ],
   "vf": [
    {
     "s": "Chez Saussure, le signifié est l'objet réel.",
     "v": false,
     "explain": "C'est le concept, l'idée mentale, à ne pas confondre avec l'objet réel."
    },
    {
     "s": "L'arbitraire du signe signifie que le lien signifiant/signifié repose sur une convention.",
     "v": true,
     "explain": "Convention sociale partagée."
    },
    {
     "s": "La dénotation est le message symbolique d'une image.",
     "v": false,
     "explain": "La dénotation est le message littéral ; la connotation est symbolique."
    },
    {
     "s": "Dans l'ancrage, le texte guide la lecture d'une image polysémique.",
     "v": true,
     "explain": "Il sélectionne une interprétation privilégiée."
    },
    {
     "s": "Dans la lecture oppositionnelle, le public ne comprend pas le message.",
     "v": false,
     "explain": "Il le comprend, mais rejette le cadre de référence."
    },
    {
     "s": "L'analyse sémiologique commence par l'interprétation des connotations.",
     "v": false,
     "explain": "Elle commence par observer et décrire (dénotation)."
    }
   ]
  },
  {
   "key": "action",
   "label": "S6 · Action (Austin, Searle)",
   "emoji": "🗣️",
   "concepts": [],
   "qcm": [
    {
     "q": "Quelle distinction John L. Austin (1962) dépasse-t-il ?",
     "a": "Celle entre énoncés constatifs (décrire des faits vrais/faux) et performatifs (accomplir une action en la disant).",
     "wrong": [
      "Celle entre signifiant et signifié.",
      "Celle entre contenu et relation.",
      "Celle entre scène et coulisses."
     ],
     "explain": "Austin montre que dire, c'est aussi faire."
    },
    {
     "q": "Qu'est-ce qu'un énoncé performatif ?",
     "a": "Un énoncé qui accomplit une action par le fait même de le dire.",
     "wrong": [
      "Un énoncé qui décrit un fait vrai ou faux.",
      "Un énoncé très long et argumenté.",
      "Un énoncé sans aucun effet."
     ],
     "explain": "Ex. : « Je vous déclare mari et femme »."
    },
    {
     "q": "Quelles sont les 3 dimensions d'un acte de langage selon Austin ?",
     "a": "Locutoire, illocutoire, perlocutoire.",
     "wrong": [
      "Cognitive, affective, conative.",
      "Assertive, directive, commissive.",
      "Dénotation, connotation, polysémie."
     ],
     "explain": "Dire, faire en disant, effet produit par le fait de dire."
    },
    {
     "q": "Qu'est-ce que l'acte locutoire ?",
     "a": "Le fait linguistique de dire quelque chose (la signification des mots).",
     "wrong": [
      "L'action accomplie en disant.",
      "L'effet produit sur l'auditeur.",
      "La condition de validité de l'acte."
     ],
     "explain": "Le simple fait de produire un énoncé."
    },
    {
     "q": "Qu'est-ce que l'acte illocutoire ?",
     "a": "L'action accomplie en disant le message (informer, ordonner, promettre, remercier…).",
     "wrong": [
      "Le fait de prononcer des mots.",
      "L'effet réellement produit par le fait de dire.",
      "Une phrase mal construite."
     ],
     "explain": "« En » disant."
    },
    {
     "q": "Qu'est-ce que l'acte perlocutoire ?",
     "a": "Les effets psychologiques ou comportementaux produits par le fait de dire (convaincre, rassurer, inquiéter, faire agir).",
     "wrong": [
      "L'action accomplie en disant.",
      "La signification des mots.",
      "La forme grammaticale de la phrase."
     ],
     "explain": "« Par » le fait de dire."
    },
    {
     "q": "« Fais attention, le sol est glissant » fait que l'ami ralentit. Ce ralentissement relève de… ?",
     "a": "L'acte perlocutoire.",
     "wrong": [
      "L'acte locutoire.",
      "L'acte illocutoire.",
      "La condition de félicité."
     ],
     "explain": "C'est l'effet produit par le fait de dire."
    },
    {
     "q": "Que sont les conditions de félicité ?",
     "a": "Les conditions de validité (autorité du locuteur, rituels, sincérité, cadre social) indispensables pour réussir l'acte.",
     "wrong": [
      "Les émotions positives du public.",
      "Les règles de grammaire d'un énoncé.",
      "Le bonheur ressenti par l'émetteur."
     ],
     "explain": "Un passant ne peut pas marier deux personnes : il n'a pas l'autorité."
    },
    {
     "q": "Pourquoi « Je vous déclare mari et femme », dit par un inconnu dans la rue, échoue-t-il ?",
     "a": "Parce que les conditions de félicité (autorité, cadre officiel) ne sont pas remplies.",
     "wrong": [
      "Parce que la phrase est grammaticalement fausse.",
      "Parce que c'est un acte assertif.",
      "Parce que c'est un acte perlocutoire."
     ],
     "explain": "Il faut l'autorité et le rituel adéquats."
    },
    {
     "q": "Combien de catégories d'actes illocutoires John R. Searle (1969) distingue-t-il ?",
     "a": "Cinq.",
     "wrong": [
      "Trois.",
      "Quatre.",
      "Sept."
     ],
     "explain": "Assertifs, directifs, commissifs, expressifs, déclarations."
    },
    {
     "q": "Qu'est-ce qu'un acte assertif selon Searle ?",
     "a": "Présenter un fait comme vrai (informer, expliquer, affirmer).",
     "wrong": [
      "Chercher à faire agir le destinataire.",
      "Engager le locuteur dans le futur.",
      "Exprimer un état affectif."
     ],
     "explain": "Ex. : « Les cours reprennent à 8 h »."
    },
    {
     "q": "Qu'est-ce qu'un acte directif selon Searle ?",
     "a": "Chercher à faire agir le destinataire (demander, ordonner, inviter).",
     "wrong": [
      "Présenter un fait comme vrai.",
      "S'engager pour le futur.",
      "Modifier la réalité institutionnelle."
     ],
     "explain": "Ex. : « Inscrivez-vous avant vendredi »."
    },
    {
     "q": "Qu'est-ce qu'un acte commissif selon Searle ?",
     "a": "Engager le locuteur dans le futur (promettre, garantir).",
     "wrong": [
      "Exprimer un sentiment.",
      "Faire agir le destinataire.",
      "Présenter un fait comme vrai."
     ],
     "explain": "Ex. : « Nous vous rembourserons en 48 h »."
    },
    {
     "q": "Qu'est-ce qu'un acte expressif selon Searle ?",
     "a": "Exprimer un état affectif (remercier, s'excuser, féliciter).",
     "wrong": [
      "Promettre quelque chose.",
      "Donner un ordre.",
      "Déclarer une séance ouverte."
     ],
     "explain": "Ex. : « Merci pour votre soutien »."
    },
    {
     "q": "Qu'est-ce qu'une déclaration selon Searle ?",
     "a": "Un acte qui modifie la réalité institutionnelle par son énonciation formalisée.",
     "wrong": [
      "Un acte qui présente un fait comme vrai.",
      "Un acte qui exprime une émotion.",
      "Un acte qui demande une action."
     ],
     "explain": "Ex. : « Je déclare la séance ouverte »."
    },
    {
     "q": "« Nous vous rembourserons sous 48 h » : quel type d'acte illocutoire est-ce ?",
     "a": "Un acte commissif.",
     "wrong": [
      "Un acte directif.",
      "Un acte assertif.",
      "Un acte expressif."
     ],
     "explain": "Le locuteur s'engage pour le futur."
    },
    {
     "q": "« Inscrivez-vous avant vendredi » : quel type d'acte illocutoire est-ce ?",
     "a": "Un acte directif.",
     "wrong": [
      "Un acte commissif.",
      "Une déclaration.",
      "Un acte assertif."
     ],
     "explain": "On cherche à faire agir le destinataire."
    },
    {
     "q": "« Je déclare la séance ouverte » : quel type d'acte illocutoire est-ce ?",
     "a": "Une déclaration.",
     "wrong": [
      "Un acte assertif.",
      "Un acte expressif.",
      "Un acte directif."
     ],
     "explain": "L'énoncé change la réalité institutionnelle."
    },
    {
     "q": "« Merci pour votre soutien » : quel type d'acte illocutoire est-ce ?",
     "a": "Un acte expressif.",
     "wrong": [
      "Un acte commissif.",
      "Un acte directif.",
      "Une déclaration."
     ],
     "explain": "Il exprime un état affectif."
    },
    {
     "q": "« Les cours reprennent à 8 h » : quel type d'acte illocutoire est-ce ?",
     "a": "Un acte assertif.",
     "wrong": [
      "Un acte directif.",
      "Un acte commissif.",
      "Une déclaration."
     ],
     "explain": "On présente un fait comme vrai."
    },
    {
     "q": "Qu'est-ce qu'un acte indirect ?",
     "a": "Un acte dont la forme grammaticale masque l'intention réelle, souvent par politesse.",
     "wrong": [
      "Un acte prononcé par une autre personne.",
      "Un acte écrit plutôt qu'oral.",
      "Un acte qui n'a aucune intention."
     ],
     "explain": "« Pouvez-vous fermer la porte ? » est une demande, pas une question sur la capacité."
    },
    {
     "q": "« Pouvez-vous fermer la porte ? » : quelle est l'intention réelle ?",
     "a": "Une demande (acte directif indirect).",
     "wrong": [
      "Une question sur la capacité physique de la personne.",
      "Une promesse.",
      "Une déclaration."
     ],
     "explain": "La forme interrogative masque une demande."
    }
   ],
   "vf": [
    {
     "s": "Un énoncé performatif accomplit une action en la disant.",
     "v": true,
     "explain": "Ex. : « Je déclare la séance ouverte »."
    },
    {
     "s": "L'acte perlocutoire est l'action accomplie en disant.",
     "v": false,
     "explain": "C'est l'illocutoire ; le perlocutoire est l'effet produit par le fait de dire."
    },
    {
     "s": "Searle distingue cinq catégories d'actes illocutoires.",
     "v": true,
     "explain": "Assertifs, directifs, commissifs, expressifs, déclarations."
    },
    {
     "s": "« Merci pour votre soutien » est un acte commissif.",
     "v": false,
     "explain": "C'est un acte expressif."
    },
    {
     "s": "« Pouvez-vous fermer la porte ? » est un acte indirect.",
     "v": true,
     "explain": "La question masque une demande."
    }
   ]
  },
  {
   "key": "infl",
   "label": "S7-8 · Influence et représentation",
   "emoji": "🧲",
   "concepts": [],
   "qcm": [
    {
     "q": "Quelle est la différence entre persuader et manipuler ?",
     "a": "Persuader cherche l'adhésion explicite ; manipuler est une influence dissimulée basée sur la tromperie.",
     "wrong": [
      "Persuader est toujours inconscient, manipuler toujours visible.",
      "Il n'y a aucune différence.",
      "Manipuler consiste à transmettre des données neutres."
     ],
     "explain": "Informer, persuader, influencer, manipuler : 4 notions distinctes."
    },
    {
     "q": "Que signifie « influencer » selon le cours ?",
     "a": "Orienter largement, et parfois non intentionnellement, les pratiques.",
     "wrong": [
      "Transmettre des données neutres.",
      "Chercher l'adhésion explicite à une attitude.",
      "Tromper de façon dissimulée."
     ],
     "explain": "L'influence peut être non intentionnelle."
    },
    {
     "q": "Que signifie « informer » selon le cours ?",
     "a": "Transmettre des données.",
     "wrong": [
      "Chercher l'adhésion explicite.",
      "Orienter les pratiques.",
      "Tromper le public."
     ],
     "explain": "Informer = transmettre."
    },
    {
     "q": "Quelles sont les trois preuves de la rhétorique d'Aristote ?",
     "a": "Ethos, logos, pathos.",
     "wrong": [
      "Inventio, dispositio, elocutio.",
      "Source, message, récepteur.",
      "Réciprocité, autorité, rareté."
     ],
     "explain": "Crédibilité, logique, émotion."
    },
    {
     "q": "Qu'est-ce que l'ethos ?",
     "a": "La crédibilité et l'image du locuteur.",
     "wrong": [
      "La force logique des arguments.",
      "Les émotions suscitées chez l'auditoire.",
      "Le nombre de personnes touchées."
     ],
     "explain": "Ethos = qui parle."
    },
    {
     "q": "Qu'est-ce que le logos ?",
     "a": "La force de la démonstration et la logique des arguments.",
     "wrong": [
      "La crédibilité du locuteur.",
      "Les émotions suscitées.",
      "Le logo de la marque."
     ],
     "explain": "Logos = la raison."
    },
    {
     "q": "Qu'est-ce que le pathos ?",
     "a": "Les émotions suscitées chez l'auditoire.",
     "wrong": [
      "La logique des arguments.",
      "L'image du locuteur.",
      "La structure du discours."
     ],
     "explain": "Pathos = l'émotion."
    },
    {
     "q": "Une campagne montre un médecin célèbre recommandant un vaccin. Quelle preuve rhétorique est surtout mobilisée ?",
     "a": "L'ethos.",
     "wrong": [
      "Le pathos.",
      "Le logos.",
      "La réactance."
     ],
     "explain": "On s'appuie sur la crédibilité de la personne."
    },
    {
     "q": "Une association montre un enfant en larmes pour récolter des dons. Quelle preuve rhétorique est surtout mobilisée ?",
     "a": "Le pathos.",
     "wrong": [
      "L'ethos.",
      "Le logos.",
      "L'ancrage."
     ],
     "explain": "On joue sur l'émotion."
    },
    {
     "q": "Selon Carl Hovland (École de Yale), quelles sont les 3 variables de la persuasion ?",
     "a": "La source, le message et le récepteur.",
     "wrong": [
      "L'ethos, le logos et le pathos.",
      "La voie centrale, la voie périphérique et la réactance.",
      "Le signifiant, le signifié et le référent."
     ],
     "explain": "Source (crédibilité), message (clarté), récepteur (attention, implication)."
    },
    {
     "q": "Que propose le modèle ELM de Petty et Cacioppo (1980) ?",
     "a": "Deux voies de persuasion : centrale (arguments approfondis) et périphérique (indices de surface).",
     "wrong": [
      "Trois positions de lecture.",
      "Cinq catégories d'actes.",
      "Quatre fonctions du cadrage."
     ],
     "explain": "Elaboration Likelihood Model."
    },
    {
     "q": "Qu'est-ce que la voie centrale dans le modèle ELM ?",
     "a": "Un traitement approfondi des arguments, avec une motivation élevée et un changement durable.",
     "wrong": [
      "Un traitement rapide fondé sur des indices de surface.",
      "Le refus du message.",
      "L'imitation de la majorité."
     ],
     "explain": "Changement durable."
    },
    {
     "q": "Qu'est-ce que la voie périphérique dans le modèle ELM ?",
     "a": "Un traitement rapide fondé sur des indices de surface (likes, notoriété, musique).",
     "wrong": [
      "Un traitement approfondi des arguments.",
      "Une lecture oppositionnelle.",
      "La crédibilité du locuteur."
     ],
     "explain": "Changement plus fragile."
    },
    {
     "q": "Un ado achète une boisson parce qu'elle a des millions de likes et une musique entraînante. Quelle voie (ELM) est en jeu ?",
     "a": "La voie périphérique.",
     "wrong": [
      "La voie centrale.",
      "La voie oppositionnelle.",
      "La voie symétrique."
     ],
     "explain": "Il se fie à des indices de surface."
    },
    {
     "q": "Quels sont les principes de Cialdini cités dans le cours ?",
     "a": "Réciprocité, autorité, preuve sociale, rareté.",
     "wrong": [
      "Ethos, logos, pathos.",
      "Spécifique, mesurable, atteignable, réaliste.",
      "Ancrage et relais."
     ],
     "explain": "Leviers d'influence."
    },
    {
     "q": "« Plus que 3 places disponibles ! » : quel principe de Cialdini est utilisé ?",
     "a": "La rareté.",
     "wrong": [
      "La réciprocité.",
      "La preuve sociale.",
      "L'autorité."
     ],
     "explain": "Ce qui est rare paraît plus désirable."
    },
    {
     "q": "« 9 clients sur 10 recommandent ce produit » : quel principe de Cialdini est utilisé ?",
     "a": "La preuve sociale.",
     "wrong": [
      "La rareté.",
      "La réciprocité.",
      "L'autorité."
     ],
     "explain": "On imite la majorité."
    },
    {
     "q": "Un magasin offre un petit cadeau puis propose un achat. Quel principe de Cialdini est utilisé ?",
     "a": "La réciprocité.",
     "wrong": [
      "La rareté.",
      "L'autorité.",
      "La preuve sociale."
     ],
     "explain": "On se sent redevable."
    },
    {
     "q": "Selon Pierre Bourdieu, de quoi dépend la force d'une parole ?",
     "a": "Du capital symbolique et de la légitimité sociale reconnue à celui qui parle.",
     "wrong": [
      "Du volume de la voix.",
      "Du nombre de mots utilisés.",
      "Uniquement de la logique des arguments."
     ],
     "explain": "Le pouvoir symbolique."
    },
    {
     "q": "Qu'est-ce que la réactance psychologique (Jack Brehm, 1966) ?",
     "a": "Un sentiment de menace sur sa liberté de choix, qui pousse à rejeter le message ou à faire l'inverse.",
     "wrong": [
      "La tendance à imiter la majorité.",
      "Le fait de se sentir redevable après un cadeau.",
      "Le traitement approfondi des arguments."
     ],
     "explain": "Trop d'injonction peut produire l'effet contraire."
    },
    {
     "q": "Un message « Tu DOIS arrêter de fumer maintenant ! » pousse certains à fumer davantage. Quel phénomène est-ce ?",
     "a": "La réactance psychologique.",
     "wrong": [
      "La preuve sociale.",
      "La voie centrale.",
      "La mise à l'agenda."
     ],
     "explain": "La liberté de choix se sent menacée."
    },
    {
     "q": "Selon le cours, qu'est-ce qu'une représentation ?",
     "a": "Une sélection, une dénomination et un cadrage de la réalité, qui propose une intelligibilité particulière sans créer le réel de toutes pièces.",
     "wrong": [
      "Une copie parfaite et neutre de la réalité.",
      "Une invention totale sans lien avec le réel.",
      "Un spectacle de théâtre."
     ],
     "explain": "Représenter, c'est choisir et cadrer."
    },
    {
     "q": "Selon Bourdieu, pourquoi tous les acteurs ne peuvent-ils pas imposer leur vision de la réalité ?",
     "a": "Parce qu'ils ont des accès inégaux aux canaux médiatiques et au pouvoir.",
     "wrong": [
      "Parce que les médias sont tous neutres.",
      "Parce que seul l'État peut parler.",
      "Parce que le public ne lit plus."
     ],
     "explain": "Légitimité et pouvoir symbolique."
    },
    {
     "q": "Que dit la théorie de la mise à l'agenda (McCombs & Shaw, 1972) ?",
     "a": "Les médias ne disent pas quoi penser, mais à quoi il faut penser.",
     "wrong": [
      "Les médias disent exactement quoi penser.",
      "Les médias n'ont aucun effet sur l'opinion.",
      "Le public choisit seul tous les sujets importants."
     ],
     "explain": "Agenda-setting."
    },
    {
     "q": "Qu'est-ce que la saillance ?",
     "a": "La visibilité et la fréquence accordées à un thème, qui accroissent son importance perçue.",
     "wrong": [
      "La crédibilité du locuteur.",
      "Le rejet d'un message.",
      "La façon de cadrer un problème."
     ],
     "explain": "Plus on en parle, plus ça semble important."
    },
    {
     "q": "Selon Robert Entman (1993), que signifie « cadrer » (framing) ?",
     "a": "Sélectionner certains aspects de la réalité pour les rendre plus saillants.",
     "wrong": [
      "Mettre une image dans un cadre.",
      "Choisir les sujets dont on parle.",
      "Mesurer l'audience d'un média."
     ],
     "explain": "Le cadrage porte sur le « comment »."
    },
    {
     "q": "Quelles sont les 4 fonctions du cadrage selon Entman ?",
     "a": "Définir le problème, désigner les causes, porter un jugement moral, suggérer des solutions.",
     "wrong": [
      "Observer, interpréter, contextualiser, relier.",
      "Attention, intérêt, désir, action.",
      "Informer, persuader, influencer, manipuler."
     ],
     "explain": "Les 4 fonctions du framing."
    },
    {
     "q": "Quelle question principale pose la mise à l'agenda ?",
     "a": "De quels sujets parle-t-on ?",
     "wrong": [
      "Comment en parle-t-on ?",
      "Qui a le droit de parler ?",
      "Qui finance les médias ?"
     ],
     "explain": "Agenda = quels sujets."
    },
    {
     "q": "Quelle question principale pose le cadrage (Entman) ?",
     "a": "Comment en parle-t-on ?",
     "wrong": [
      "De quels sujets parle-t-on ?",
      "Qui a le droit de parler ?",
      "Combien de personnes écoutent ?"
     ],
     "explain": "Cadrage = angles, causes, jugements, solutions."
    },
    {
     "q": "Quelle question principale pose le pouvoir symbolique (Bourdieu) ?",
     "a": "Qui a le droit de parler ?",
     "wrong": [
      "De quels sujets parle-t-on ?",
      "Comment en parle-t-on ?",
      "Quel canal utilise-t-on ?"
     ],
     "explain": "Légitimité sociale de l'énonciateur."
    },
    {
     "q": "Un JT parle tous les soirs d'insécurité ; le public finit par la juger prioritaire. Quelle théorie l'explique ?",
     "a": "La mise à l'agenda (agenda-setting).",
     "wrong": [
      "La réactance psychologique.",
      "La double contrainte.",
      "L'ancrage."
     ],
     "explain": "La saillance accrue d'un thème augmente son importance perçue."
    },
    {
     "q": "Un média présente une grève uniquement sous l'angle « usagers pris en otage ». Quel concept est-ce ?",
     "a": "Le cadrage (framing).",
     "wrong": [
      "La mise à l'agenda.",
      "La dénotation.",
      "L'acte commissif."
     ],
     "explain": "On sélectionne un aspect et on oriente le jugement."
    }
   ],
   "vf": [
    {
     "s": "Manipuler, c'est chercher l'adhésion explicite à une attitude.",
     "v": false,
     "explain": "Ça, c'est persuader ; manipuler est une influence dissimulée par la tromperie."
    },
    {
     "s": "Le pathos correspond aux émotions suscitées chez l'auditoire.",
     "v": true,
     "explain": "Ethos = crédibilité, logos = logique, pathos = émotion."
    },
    {
     "s": "Dans le modèle ELM, la voie centrale produit un changement plus durable.",
     "v": true,
     "explain": "Traitement approfondi des arguments."
    },
    {
     "s": "Selon McCombs et Shaw, les médias disent au public quoi penser.",
     "v": false,
     "explain": "Ils disent à quoi penser."
    },
    {
     "s": "Le cadrage d'Entman a quatre fonctions.",
     "v": true,
     "explain": "Définir le problème, désigner les causes, juger, suggérer des solutions."
    },
    {
     "s": "La réactance pousse parfois à adopter le comportement inverse de celui demandé.",
     "v": true,
     "explain": "Brehm, 1966."
    }
   ]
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
     "explain": "S1 Transmission."
    },
    {
     "q": "Quel paradigme correspond à la séance 2 (Palo Alto, Bateson, Watzlawick) ?",
     "a": "La communication comme relation.",
     "wrong": [
      "La communication comme interaction.",
      "La communication comme influence.",
      "La communication comme transmission."
     ],
     "explain": "S2 Relation."
    },
    {
     "q": "Quel paradigme correspond à la séance 3 (Birdwhistell, Hall, Goffman) ?",
     "a": "La communication comme interaction.",
     "wrong": [
      "La communication comme relation.",
      "La communication comme représentation.",
      "La production de sens."
     ],
     "explain": "S3 Interaction."
    },
    {
     "q": "Quel paradigme correspond aux séances 4 et 5 (Saussure, Barthes, Hall) ?",
     "a": "La production de sens.",
     "wrong": [
      "La communication comme action.",
      "La communication comme influence.",
      "La communication comme transmission."
     ],
     "explain": "S4-5 Sens."
    },
    {
     "q": "Quel paradigme correspond à la séance 6 (Austin, Searle) ?",
     "a": "La communication comme action.",
     "wrong": [
      "La communication comme interaction.",
      "La production de sens.",
      "La communication comme influence."
     ],
     "explain": "S6 Action : la pragmatique."
    },
    {
     "q": "Quel paradigme correspond à la séance 7 (Aristote, Hovland, ELM, Cialdini, Brehm) ?",
     "a": "La communication comme influence.",
     "wrong": [
      "La communication comme représentation.",
      "La communication comme relation.",
      "La communication comme action."
     ],
     "explain": "S7 Influence."
    },
    {
     "q": "Quel paradigme correspond à la séance 8 (Bourdieu, McCombs & Shaw, Entman) ?",
     "a": "La communication comme représentation.",
     "wrong": [
      "La communication comme influence.",
      "La communication comme transmission.",
      "La production de sens."
     ],
     "explain": "S8 Représentation."
    },
    {
     "q": "Quel auteur associe-t-on au feedback ?",
     "a": "Norbert Wiener.",
     "wrong": [
      "Claude Shannon.",
      "Harold Lasswell.",
      "Gregory Bateson."
     ],
     "explain": "Wiener, cybernétique, 1948."
    },
    {
     "q": "Quel auteur associe-t-on aux 5 axiomes de la communication ?",
     "a": "Paul Watzlawick.",
     "wrong": [
      "Gregory Bateson.",
      "Erving Goffman.",
      "John Searle."
     ],
     "explain": "Watzlawick, 1967."
    },
    {
     "q": "Quel auteur associe-t-on à la mise en scène de la vie quotidienne ?",
     "a": "Erving Goffman.",
     "wrong": [
      "Edward T. Hall.",
      "Ray Birdwhistell.",
      "Pierre Bourdieu."
     ],
     "explain": "Scène et coulisses."
    },
    {
     "q": "Quel auteur associe-t-on à l'ancrage et au relais ?",
     "a": "Roland Barthes.",
     "wrong": [
      "Ferdinand de Saussure.",
      "Stuart Hall.",
      "Robert Entman."
     ],
     "explain": "Rapport texte/image."
    },
    {
     "q": "Quel auteur associe-t-on à l'encodage/décodage ?",
     "a": "Stuart Hall.",
     "wrong": [
      "Edward T. Hall.",
      "Roland Barthes.",
      "Carl Hovland."
     ],
     "explain": "Attention : Stuart Hall (sens) ≠ Edward T. Hall (proxémique)."
    },
    {
     "q": "Quel auteur associe-t-on à la proxémique ?",
     "a": "Edward T. Hall.",
     "wrong": [
      "Stuart Hall.",
      "Ray Birdwhistell.",
      "Paul Watzlawick."
     ],
     "explain": "Edward T. Hall, les 4 zones."
    },
    {
     "q": "Quel auteur associe-t-on aux actes locutoire, illocutoire et perlocutoire ?",
     "a": "John L. Austin.",
     "wrong": [
      "John R. Searle.",
      "Ferdinand de Saussure.",
      "Harold Lasswell."
     ],
     "explain": "Austin, 1962."
    },
    {
     "q": "Quel auteur associe-t-on aux 5 catégories d'actes illocutoires ?",
     "a": "John R. Searle.",
     "wrong": [
      "John L. Austin.",
      "Robert Cialdini.",
      "Paul Watzlawick."
     ],
     "explain": "Searle, 1969."
    },
    {
     "q": "Quel auteur associe-t-on au signifiant et au signifié ?",
     "a": "Ferdinand de Saussure.",
     "wrong": [
      "Roland Barthes.",
      "Stuart Hall.",
      "Claude Shannon."
     ],
     "explain": "Le signe linguistique."
    },
    {
     "q": "Quel auteur associe-t-on à la double contrainte ?",
     "a": "Gregory Bateson.",
     "wrong": [
      "Paul Watzlawick.",
      "Jack Brehm.",
      "Erving Goffman."
     ],
     "explain": "Double bind."
    },
    {
     "q": "Quel auteur associe-t-on à la kinésique ?",
     "a": "Ray Birdwhistell.",
     "wrong": [
      "Edward T. Hall.",
      "Erving Goffman.",
      "Carl Hovland."
     ],
     "explain": "Gestes, mimiques, postures."
    },
    {
     "q": "Quel auteur associe-t-on à la réactance psychologique ?",
     "a": "Jack Brehm.",
     "wrong": [
      "Robert Cialdini.",
      "Richard Petty.",
      "Pierre Bourdieu."
     ],
     "explain": "Brehm, 1966."
    },
    {
     "q": "Quels auteurs associe-t-on au modèle ELM ?",
     "a": "Petty et Cacioppo.",
     "wrong": [
      "McCombs et Shaw.",
      "Shannon et Weaver.",
      "Bateson et Jackson."
     ],
     "explain": "ELM, 1980."
    }
   ],
   "vf": []
  }
 ]
};
});
