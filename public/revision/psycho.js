// Fini les bêtises — matière : Psychologie (d'après les synthèses du cours)
// Sans ce qui n'est pas à l'examen (faux souvenirs, méthode de validation, intelligence ; décision et performance collectives, identité sociale, groupes minimaux, hypothèse de contact ; troubles alimentaires, mécanismes de défense, axiomes de la communication, thérapies humanistes).
// concepts : { term, def, g, ex, tip } — groups : nom des familles g
// qcm : { q, a, wrong, explain, ex? } — vf : { s, v, explain, ex? }
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else (root.REV_SUBJECTS = root.REV_SUBJECTS || []).push(factory());
})(typeof self !== 'undefined' ? self : this, function () {
  return {
 "key": "psycho",
 "label": "Psychologie",
 "emoji": "🧠",
 "parts": [
  {
   "key": "cognitive",
   "label": "Psychologie cognitive",
   "emoji": "🧩",
   "concepts": [
    {
     "g": "cerveau",
     "term": "Spécialisation hémisphérique",
     "def": "Division du cerveau en deux parties, chacune plus activée par les mouvements et informations venant du côté opposé du corps.",
     "ex": "Si tu bouges ta main gauche, c'est surtout ton hémisphère droit qui travaille.",
     "tip": "Retenir le croisement : chaque hémisphère gère le côté opposé du corps."
    },
    {
     "g": "cerveau",
     "term": "Plasticité cérébrale",
     "def": "Le cerveau n'est pas câblé de façon figée : un hémisphère peut parfois compenser une perte de fonction quand l'autre a été endommagé.",
     "ex": "Après un AVC qui touche l'hémisphère gauche, une personne peut récupérer une partie de la parole grâce à l'autre hémisphère.",
     "tip": "Le cerveau n'est pas figé : il se réorganise."
    },
    {
     "g": "cerveau",
     "term": "Thérapie par le miroir",
     "def": "Bouger le membre valide devant un miroir pour tromper le cerveau par un retour visuel et effacer la douleur liée au membre paralysé ou amputé.",
     "ex": "Une personne amputée de la main droite bouge sa main gauche devant un miroir : son cerveau « voit » la main manquante bouger et la douleur fantôme diminue.",
     "tip": "On bouge le membre VALIDE, pas le membre paralysé."
    },
    {
     "g": "perception",
     "term": "Attention",
     "def": "Compétence mobilisée dans toutes les activités cognitives, vue comme la capacité à se concentrer ou comme un réservoir de ressources mentales.",
     "ex": "Lire ce quiz, écouter un prof, conduire : tout cela mobilise ton attention.",
     "tip": "Deux visions : capacité à se concentrer, ou réservoir de ressources mentales qui s'épuise."
    },
    {
     "g": "perception",
     "term": "Perception",
     "def": "Processus de sélection, d'organisation et d'interprétation des données sensorielles en représentations mentales utilisables.",
     "ex": "Tu vois des taches noires et blanches et tu reconnais un dalmatien : ton cerveau a sélectionné, organisé et interprété.",
     "tip": "Trois étapes : sélection → organisation → interprétation."
    },
    {
     "g": "selection",
     "term": "Habituation sensorielle",
     "def": "Diminution ou disparition de la réponse sensorielle quand la stimulation est inchangée ou répétitive.",
     "ex": "Après quelques minutes, tu ne sens plus ton parfum ni le tic-tac de l'horloge.",
     "tip": "Stimulation inchangée = réponse qui diminue."
    },
    {
     "g": "selection",
     "term": "Seuil absolu",
     "def": "Limites physiologiques de notre perception (par exemple, on n'entend pas les ultrasons et on ne voit pas les infrarouges).",
     "ex": "Un sifflet à ultrasons pour chien : le chien l'entend, toi non.",
     "tip": "Seuil absolu = limite de ce qu'on peut percevoir ; à ne pas confondre avec le seuil différentiel (plus petite DIFFÉRENCE)."
    },
    {
     "g": "selection",
     "term": "Perception subliminale",
     "def": "Traitement par le cerveau d'informations sensorielles qui se produisent en dessous de notre niveau de conscience.",
     "ex": "Une image qui apparaît trop vite pour être vue consciemment peut quand même être traitée par le cerveau.",
     "tip": "Sub-liminal = sous le seuil de la conscience."
    },
    {
     "g": "selection",
     "term": "Seuil différentiel",
     "def": "Plus petite différence détectable entre deux stimuli.",
     "ex": "Tu remarques que ta valise est plus lourde si on ajoute 2 kg, mais pas si on ajoute 20 g.",
     "tip": "C'est la plus petite différence détectable entre deux stimuli."
    },
    {
     "g": "selection",
     "term": "Apprentissage perceptif",
     "def": "Deux messages identiques pour un profane seront différents pour un spécialiste, qui a appris à percevoir de plus petites différences.",
     "ex": "Un sommelier distingue deux vins qui ont le même goût pour toi.",
     "tip": "On apprend à percevoir des différences plus fines avec l'expérience."
    },
    {
     "g": "selection",
     "term": "Facteurs psychologiques (perception)",
     "def": "Influence de notre état, notamment de la motivation, sur la sélection de ce que nous percevons.",
     "ex": "Quand tu as faim, tu remarques toutes les boulangeries de la rue.",
     "tip": "Notre état (motivation, besoins) influence ce qu'on remarque."
    },
    {
     "g": "gestalt",
     "term": "Figure et fond",
     "def": "Principe d'organisation selon lequel l'arrière-plan paraît toujours plus éloigné de nous que l'élément mis en avant.",
     "ex": "Dans l'image du vase de Rubin, tu vois soit un vase, soit deux visages : ce qui est au fond paraît plus loin.",
     "tip": "L'arrière-plan paraît toujours plus éloigné que la figure."
    },
    {
     "g": "gestalt",
     "term": "Proximité",
     "def": "Principe d'organisation : nous regroupons les objets physiquement rapprochés et les percevons comme une seule réalité.",
     "ex": "Six points rangés en trois paires : tu vois trois groupes, pas six points.",
     "tip": "Proches dans l'espace = vus comme un seul ensemble."
    },
    {
     "g": "gestalt",
     "term": "Continuité",
     "def": "Principe d'organisation : nous regroupons en une seule réalité les objets qui s'étendent dans une direction, même si leur succession est interrompue.",
     "ex": "Une ligne cachée en partie par un poteau : tu la vois quand même comme une seule ligne.",
     "tip": "Ce qui suit une même direction est vu comme continu."
    },
    {
     "g": "gestalt",
     "term": "Fermeture",
     "def": "Principe d'organisation : nous percevons des entités disjointes comme des entités complètes et fermées.",
     "ex": "Un cercle dessiné avec des trous : tu vois quand même un cercle complet.",
     "tip": "Le cerveau « ferme » les formes incomplètes (comme le logo WWF)."
    },
    {
     "g": "gestalt",
     "term": "Similitude",
     "def": "Principe d'organisation : nous percevons comme identiques les objets dont l'apparence ou le fonctionnement sont semblables.",
     "ex": "Dans un damier de ronds rouges et bleus, tu vois des lignes de rouges et des lignes de bleus.",
     "tip": "Ce qui se ressemble (couleur, forme) est regroupé."
    },
    {
     "g": "attention",
     "term": "Attention sélective",
     "def": "Traiter une information plus profondément parmi d'autres.",
     "ex": "Dans une soirée bruyante, tu suis la conversation de ton ami en ignorant les autres.",
     "tip": "Une info traitée plus profondément parmi d'autres."
    },
    {
     "g": "attention",
     "term": "Attention divisée",
     "def": "Accomplir plusieurs tâches en même temps.",
     "ex": "Écouter un podcast en cuisinant.",
     "tip": "Plusieurs tâches en même temps."
    },
    {
     "g": "attention",
     "term": "Attention soutenue",
     "def": "Maintenir sa concentration pendant une période continue malgré les autres stimuli environnants.",
     "ex": "Rester concentré deux heures sur un examen malgré le bruit autour.",
     "tip": "Concentration maintenue dans la durée."
    },
    {
     "g": "attention",
     "term": "Attention exogène",
     "def": "Attention déclenchée par un stimulus externe.",
     "ex": "Ta tête se tourne quand une sirène retentit.",
     "tip": "Exo = vient de l'extérieur (un stimulus)."
    },
    {
     "g": "attention",
     "term": "Attention endogène",
     "def": "Attention déclenchée par le sujet lui-même.",
     "ex": "Tu décides toi-même de chercher ton ami dans la foule.",
     "tip": "Endo = vient de l'intérieur (ta volonté)."
    },
    {
     "g": "effetsAttention",
     "term": "Effet Stroop",
     "def": "Quand la lecture est automatique, elle interfère avec une autre tâche (dire la couleur d'un mot qui désigne une autre couleur), ce qui augmente le temps de réaction.",
     "ex": "Le mot « ROUGE » écrit en bleu : dire « bleu » prend plus de temps, car tu lis automatiquement le mot.",
     "tip": "La lecture automatique interfère avec la tâche demandée."
    },
    {
     "g": "effetsAttention",
     "term": "Effet d'incubation",
     "def": "Face à beaucoup d'informations, on résout mieux un problème si le cerveau cesse d'y être attentif activement et le traite de façon plus inconsciente.",
     "ex": "Tu bloques sur un exercice, tu vas te promener… et la solution te vient d'un coup.",
     "tip": "On arrête d'y penser activement et le cerveau continue en arrière-plan."
    },
    {
     "g": "memoire",
     "term": "Mémoire sensorielle",
     "def": "Premier stockage de l'information, qui dure quelques centièmes de seconde (jusqu'à une seconde pour le visuel).",
     "ex": "L'image d'une lumière qui persiste une fraction de seconde après l'avoir regardée.",
     "tip": "Durée : quelques centièmes de seconde (jusqu'à 1 s pour le visuel)."
    },
    {
     "g": "memoire",
     "term": "Mémoire à court terme",
     "def": "Mécanisme qui permet de manipuler une quantité limitée d'informations (7 ± 2) pendant un bref instant.",
     "ex": "Retenir un numéro de téléphone le temps de le taper.",
     "tip": "7 ± 2 éléments, quelques secondes."
    },
    {
     "g": "memoire",
     "term": "Mémoire de travail",
     "def": "Concept plus récent qui ajoute une dimension active de manipulation de l'information, par exemple résoudre un problème en gardant des informations en tête.",
     "ex": "Calculer 23 × 4 de tête : tu gardes des résultats intermédiaires et tu les manipules.",
     "tip": "Différence avec la MCT : on ne fait pas que retenir, on MANIPULE l'info."
    },
    {
     "g": "memoire",
     "term": "Mémoire à long terme",
     "def": "Système qui stocke les informations de façon permanente, de manière implicite ou explicite, avec malgré tout une certaine dose d'oubli.",
     "ex": "Te souvenir de ton premier jour d'école, du sens du mot « chat » ou de comment faire du vélo.",
     "tip": "Stockage permanent, avec quand même de l'oubli."
    },
    {
     "g": "mlt",
     "term": "Mémoire épisodique",
     "def": "Conservation des événements personnellement vécus.",
     "ex": "Te souvenir de ton dernier anniversaire.",
     "tip": "Épisode = événement vécu personnellement."
    },
    {
     "g": "mlt",
     "term": "Mémoire sémantique",
     "def": "Mémoire catégorielle qui ne tient pas compte du contexte dans lequel les informations ont été apprises.",
     "ex": "Savoir que Paris est la capitale de la France, sans te rappeler quand tu l'as appris.",
     "tip": "Connaissances générales, sans le contexte d'apprentissage."
    },
    {
     "g": "mlt",
     "term": "Mémoire procédurale",
     "def": "Stockage durable des séquences de gestes pour accomplir une tâche ; un savoir-faire devenu implicite.",
     "ex": "Faire du vélo même après 10 ans sans en faire.",
     "tip": "Savoir-faire devenu automatique (implicite)."
    },
    {
     "g": "encodage",
     "term": "Tronçonnage (chunk)",
     "def": "Technique qui améliore l'encodage en mémoire à court terme en regroupant les informations en blocs.",
     "ex": "Retenir 0475 12 34 56 en 4 blocs plutôt que 10 chiffres séparés.",
     "tip": "On regroupe pour dépasser la limite de 7 ± 2."
    },
    {
     "g": "encodage",
     "term": "Méthode des loci",
     "def": "Associer des informations à des emplacements précis dans un parcours pour les faire passer en mémoire à long terme.",
     "ex": "Pour retenir une liste de courses, tu imagines chaque produit dans une pièce de ta maison.",
     "tip": "Associer chaque info à un lieu d'un parcours connu."
    },
    {
     "g": "effetsMemoire",
     "term": "Effet de primauté (mémoire)",
     "def": "Meilleur rappel des informations présentées au début d'une liste.",
     "ex": "Dans une liste de 15 mots, tu retiens mieux les premiers.",
     "tip": "Début de liste = meilleur rappel. Attention, il existe aussi un effet de primauté en psycho sociale (première impression)."
    },
    {
     "g": "effetsMemoire",
     "term": "Effet de récence",
     "def": "Meilleur rappel, en mémoire à court terme, des derniers éléments présentés dans une liste.",
     "ex": "Dans une liste de 15 mots, tu retiens aussi les derniers, entendus juste avant.",
     "tip": "Fin de liste = meilleur rappel (encore en mémoire à court terme)."
    },
    {
     "g": "decision",
     "term": "Système 1 / Système 2",
     "def": "Théorie de deux modes de pensée : l'un automatique et rapide, l'autre conscient et plus coûteux en énergie.",
     "ex": "2 + 2 : réponse immédiate (système 1). 17 × 24 : tu dois réfléchir (système 2).",
     "tip": "Système 1 = rapide et automatique ; système 2 = lent, conscient, fatigant."
    },
    {
     "g": "decision",
     "term": "Biais cognitif",
     "def": "Mécanisme de pensée automatique qui entraîne des erreurs de logique dans l'interprétation de la réalité.",
     "ex": "Croire qu'un produit à 9,99 € est beaucoup moins cher qu'à 10 €.",
     "tip": "Raccourci automatique de la pensée qui fausse le raisonnement."
    },
    {
     "g": "biais",
     "term": "Biais d'inertie",
     "def": "Tendance à privilégier le statu quo dans nos décisions.",
     "ex": "Garder le même opérateur téléphonique depuis 10 ans alors qu'il existe moins cher.",
     "tip": "On préfère ne rien changer (statu quo)."
    },
    {
     "g": "biais",
     "term": "Effet de simple exposition",
     "def": "Présenter régulièrement un objet pour le rendre familier, afin qu'il soit davantage apprécié.",
     "ex": "Une chanson qui t'énervait au début te plaît après l'avoir entendue partout.",
     "tip": "Plus c'est familier, plus on aime."
    },
    {
     "g": "biais",
     "term": "Effet de raréfaction",
     "def": "La rareté d'un produit modifie le jugement qu'on en a et sa valeur perçue.",
     "ex": "« Édition limitée » ou « plus que 2 en stock » : le produit paraît plus précieux.",
     "tip": "Rare = jugé plus désirable."
    },
    {
     "g": "biais",
     "term": "Amorçage",
     "def": "Une stimulation reçue influence, souvent inconsciemment, le traitement d'une information ultérieure, en activant des représentations déjà présentes.",
     "ex": "Après avoir vu le mot « jaune », tu penses plus vite à « banane ».",
     "tip": "Une stimulation préalable active des idées liées, souvent sans qu'on s'en rende compte."
    },
    {
     "g": "biais",
     "term": "Effet d'ancrage",
     "def": "La première valeur numérique retenue sert de point de repère pour toutes les estimations suivantes, même si elle est arbitraire.",
     "ex": "Un pull « 120 € soldé à 60 € » paraît une bonne affaire parce que 120 € sert de point de repère.",
     "tip": "Le premier chiffre entendu influence toutes les estimations suivantes."
    },
    {
     "g": "biais",
     "term": "Aversion à la perte",
     "def": "Nous sommes environ deux fois plus sensibles à une perte qu'à un gain équivalent, ce qui nourrit la résistance au changement.",
     "ex": "Perdre 50 € te fait plus mal que trouver 50 € ne te fait plaisir.",
     "tip": "Environ 2× plus sensible à une perte ; explique la résistance au changement."
    },
    {
     "g": "biais",
     "term": "Effet de preuve sociale",
     "def": "En cas d'incertitude, on suit l'avis de la majorité en supposant qu'elle doit avoir raison.",
     "ex": "Tu choisis le restaurant plein plutôt que le restaurant vide.",
     "tip": "Dans le doute, on suit la majorité."
    },
    {
     "g": "biais",
     "term": "Effet de leurre",
     "def": "Ajouter une troisième option proche de l'une des deux premières pour que celle-ci paraisse beaucoup plus avantageuse.",
     "ex": "Popcorn petit 3 €, moyen 6,50 €, grand 7 € : le moyen sert de leurre pour te faire prendre le grand.",
     "tip": "On ajoute une 3e option pour rendre une autre plus attractive."
    }
   ],
   "qcm": [
    {
     "q": "Combien d'informations la mémoire à court terme peut-elle manipuler ?",
     "a": "7 ± 2",
     "wrong": [
      "3 ± 1",
      "5 ± 1",
      "10 ± 3",
      "12 ± 2",
      "4 ± 2",
      "15 ± 5"
     ],
     "explain": "La MCT manipule une quantité limitée d'informations : 7 ± 2, pendant un bref instant.",
     "ex": "Exemple : retenir 0475 12 34 56 est plus facile en blocs (tronçonnage) qu'en 10 chiffres séparés."
    },
    {
     "q": "Combien de temps dure la mémoire sensorielle ?",
     "a": "Quelques centièmes de seconde (jusqu'à 1 s pour le visuel)",
     "wrong": [
      "Quelques secondes",
      "Environ 30 secondes",
      "Quelques minutes",
      "Environ une heure",
      "Quelques jours"
     ],
     "explain": "Mémoire sensorielle : quelques centièmes de seconde, jusqu'à une seconde pour le visuel. Puis MCT (quelques secondes), puis MLT (permanent).",
     "ex": "Exemple : l'image d'un flash persiste une fraction de seconde après qu'il s'est éteint."
    },
    {
     "q": "Combien de temps dure la mémoire à court terme ?",
     "a": "Quelques secondes",
     "wrong": [
      "Quelques centièmes de seconde",
      "Environ une heure",
      "Une journée",
      "Plusieurs semaines",
      "De façon permanente"
     ],
     "explain": "La mémoire à court terme garde les informations quelques secondes.",
     "ex": "Exemple : tu retiens un code le temps de le taper, puis tu l'oublies."
    },
    {
     "q": "Dans quel ordre l'information passe-t-elle par les mémoires ?",
     "a": "Sensorielle → court terme → long terme",
     "wrong": [
      "Court terme → sensorielle → long terme",
      "Long terme → court terme → sensorielle",
      "Sensorielle → long terme → court terme",
      "Court terme → long terme → sensorielle"
     ],
     "explain": "L'information passe d'abord par la mémoire sensorielle, puis la mémoire à court terme, enfin la mémoire à long terme.",
     "ex": "Exemple : tu vois un numéro (sensorielle), tu le répètes (court terme), puis à force de l'utiliser tu le connais par cœur (long terme)."
    },
    {
     "q": "Jusqu'à quelle distance un bébé de moins d'un an perçoit-il correctement ?",
     "a": "Environ 19 cm du visage",
     "wrong": [
      "Environ 5 cm du visage",
      "Environ 50 cm du visage",
      "Environ 1 mètre",
      "Environ 3 mètres",
      "Aucune distance, il ne voit que des ombres"
     ],
     "explain": "Avant 1 an, le bébé perçoit correctement jusqu'à 19 cm du visage et préfère le visage humain.",
     "ex": "Exemple : c'est à peu près la distance entre le visage du bébé et celui de la personne qui le tient dans ses bras."
    },
    {
     "q": "À partir de quel âge le bébé distingue-t-il les couleurs ?",
     "a": "À partir de 4 mois",
     "wrong": [
      "Dès la naissance",
      "À partir de 1 mois",
      "À partir de 1 an",
      "À partir de 18 mois",
      "À partir de 2 ans"
     ],
     "explain": "À partir de 4 mois, le bébé distingue les couleurs, avec une préférence pour le bleu et le rouge."
    },
    {
     "q": "Pour quelles couleurs le bébé a-t-il une préférence ?",
     "a": "Le bleu et le rouge",
     "wrong": [
      "Le vert et le jaune",
      "Le noir et le blanc",
      "Le rose et le violet",
      "L'orange et le vert",
      "Le jaune et le rouge"
     ],
     "explain": "À partir de 4 mois, le bébé distingue les couleurs et préfère le bleu et le rouge."
    },
    {
     "q": "Quand le bébé commence-t-il à percevoir la profondeur ?",
     "a": "Entre 4 et 5 mois",
     "wrong": [
      "Dès la naissance",
      "Vers 1 mois",
      "Vers 1 an",
      "Vers 2 ans",
      "Vers 3 ans"
     ],
     "explain": "Le bébé commence à percevoir la profondeur entre 4 et 5 mois."
    },
    {
     "q": "Quels sens du nouveau-né sont particulièrement efficaces selon le cours ?",
     "a": "L'odorat et le toucher avec la bouche",
     "wrong": [
      "La vue de loin et l'ouïe",
      "Le goût et la vue des couleurs",
      "L'ouïe et l'équilibre",
      "La vue en profondeur"
     ],
     "explain": "On sait maintenant que le bébé possède des organes sensoriels efficaces, notamment l'odorat et le toucher au moyen de sa bouche."
    },
    {
     "q": "Quel hémisphère est plus activé par ce qui vient du côté gauche du corps ?",
     "a": "L'hémisphère droit",
     "wrong": [
      "L'hémisphère gauche",
      "Les deux de façon égale",
      "Le cervelet",
      "Aucun des deux"
     ],
     "explain": "L'hémisphère droit traite surtout le côté gauche du corps et de l'environnement, et inversement.",
     "ex": "Exemple : si on te touche la main gauche, c'est surtout ton hémisphère droit qui traite l'information."
    },
    {
     "q": "Environ combien de fois sommes-nous plus sensibles à une perte qu'à un gain équivalent ?",
     "a": "Environ 2 fois",
     "wrong": [
      "Environ 1,2 fois",
      "Environ 5 fois",
      "Environ 10 fois",
      "Autant (1 fois)",
      "Environ 4 fois"
     ],
     "explain": "Aversion à la perte : nous sommes environ deux fois plus sensibles à une perte qu'à un gain équivalent.",
     "ex": "Exemple : perdre 20 € gâche plus ta journée que gagner 20 € ne l'améliore."
    },
    {
     "q": "Qu'est-ce qui améliore l'encodage en mémoire à court terme ?",
     "a": "La répétition et le tronçonnage",
     "wrong": [
      "L'habituation et l'amorçage",
      "L'incubation et l'ancrage",
      "La perception subliminale",
      "Le biais d'inertie",
      "La continuité et la fermeture"
     ],
     "explain": "L'encodage de la MCT est amélioré par la répétition et le tronçonnage (chunk).",
     "ex": "Exemple : répéter un numéro à voix basse ou le découper en blocs de 2 chiffres."
    },
    {
     "q": "Quel exemple illustre le seuil absolu ?",
     "a": "Ne pas entendre les ultrasons",
     "wrong": [
      "Ne plus sentir sa montre au poignet",
      "Repérer une faute de goût de spécialiste",
      "Voir un visage dans un nuage",
      "Lire un mot sans le vouloir"
     ],
     "explain": "Seuil absolu = limites physiologiques de la perception, comme les ultrasons ou les infrarouges.",
     "ex": "Exemple : un sifflet pour chien, que le chien entend mais pas toi."
    }
   ],
   "vf": [
    {
     "s": "Le cerveau interprète les informations en fonction du contexte dans lequel elles se trouvent.",
     "v": true,
     "explain": "C'est le point « à retenir » du chapitre sur la perception."
    },
    {
     "s": "On pensait autrefois que le bébé était incapable de décoder son environnement.",
     "v": true,
     "explain": "Auparavant, on le pensait ; on sait maintenant qu'il a des organes sensoriels efficaces."
    },
    {
     "s": "La mémoire de travail se limite à répéter une information pour la retenir.",
     "v": false,
     "explain": "La mémoire de travail ajoute une dimension active : manipuler l'information, par exemple résoudre un problème.",
     "ex": "Exemple : calculer 17 × 3 de tête demande de garder « 51 » en mémoire tout en vérifiant : c'est la mémoire de travail."
    },
    {
     "s": "La mémoire procédurale peut conserver un savoir-faire même s'il n'est plus utilisé pendant longtemps.",
     "v": true,
     "explain": "Mémoire procédurale : stockage durable des séquences de gestes, même inutilisées longtemps.",
     "ex": "Exemple : on sait toujours nager après des années sans aller à la piscine."
    },
    {
     "s": "Le système 2 est le mode de pensée automatique et rapide.",
     "v": false,
     "explain": "Le système 1 est automatique et rapide ; le système 2 est conscient et plus coûteux en énergie.",
     "ex": "Exemple : 2 + 2 = réponse automatique (système 1) ; 37 × 14 = calcul conscient (système 2)."
    },
    {
     "s": "L'effet d'ancrage peut jouer même si la première valeur est sans rapport avec l'estimation.",
     "v": true,
     "explain": "La première valeur sert de repère, même si elle est arbitraire ou sans rapport.",
     "ex": "Exemple : si on te demande d'abord si le Mont-Blanc fait plus ou moins de 10 000 m, ton estimation de sa hauteur sera plus élevée."
    },
    {
     "s": "Les premières expériences sensorielles du bébé jouent un rôle critique dans l'acquisition de certaines compétences.",
     "v": true,
     "explain": "Le cours le souligne dans le développement de la perception chez l'enfant."
    },
    {
     "s": "La thérapie par le miroir consiste à bouger le membre paralysé devant un miroir.",
     "v": false,
     "explain": "On bouge le membre resté valide devant le miroir, pour tromper le cerveau."
    }
   ],
   "groups": {
    "cerveau": "Le cerveau",
    "perception": "Attention et perception",
    "selection": "Sélection de l'information",
    "gestalt": "Organisation (Gestalt)",
    "attention": "Les formes d'attention",
    "effetsAttention": "Effets liés à l'attention",
    "memoire": "Les mémoires",
    "mlt": "Types de connaissances en MLT",
    "encodage": "Encoder en mémoire",
    "effetsMemoire": "Effets de mémoire",
    "decision": "La prise de décision",
    "biais": "Biais et effets cognitifs"
   }
  },
  {
   "key": "clinique",
   "label": "Psychologie clinique",
   "emoji": "🩺",
   "concepts": [
    {
     "g": "test",
     "term": "Test psychologique",
     "def": "Outil qui, pour être considéré comme scientifique, doit remplir trois critères : être fidèle, valide et standardisé.",
     "ex": "Un test de personnalité trouvé sur Instagram n'est pas scientifique : il n'est ni fidèle, ni validé, ni standardisé.",
     "tip": "3 critères : fidèle, valide, standardisé."
    },
    {
     "g": "test",
     "term": "Fidélité (test)",
     "def": "Critère d'un test scientifique : constance des résultats pour une même personne.",
     "ex": "Si tu passes le même test deux fois à une semaine d'intervalle, tu dois obtenir à peu près le même résultat.",
     "tip": "Fidèle = résultats constants."
    },
    {
     "g": "test",
     "term": "Validité (test)",
     "def": "Critère d'un test scientifique : mesurer ce qu'il est censé mesurer.",
     "ex": "Un test d'anxiété doit mesurer l'anxiété, pas la fatigue.",
     "tip": "Valide = mesure bien ce qu'il prétend mesurer."
    },
    {
     "g": "test",
     "term": "Standardisation (test)",
     "def": "Critère d'un test scientifique : procédures uniformes pour pouvoir se référer à la même norme.",
     "ex": "Tout le monde passe le test dans les mêmes conditions, avec les mêmes consignes et le même temps.",
     "tip": "Standardisé = mêmes procédures, pour comparer à une norme."
    },
    {
     "g": "test",
     "term": "Effet Barnum",
     "def": "Biais qui pousse une personne à accepter une description vague et générale de sa personnalité comme si elle s'appliquait spécifiquement à elle.",
     "ex": "Un horoscope « Tu es parfois sûr de toi, parfois tu doutes » : tout le monde s'y reconnaît.",
     "tip": "Une description vague semble faite pour nous."
    },
    {
     "g": "troubles",
     "term": "Trouble du spectre de la schizophrénie",
     "def": "Désordres cognitifs, perceptuels, langagiers, comportementaux et émotifs importants, avec notamment délires et hallucinations.",
     "ex": "Une personne entend des voix qui la critiquent et croit qu'on lit dans ses pensées.",
     "tip": "Principaux signes : délires et hallucinations, avec des désordres cognitifs, langagiers, comportementaux et émotifs."
    },
    {
     "g": "troubles",
     "term": "Trouble bipolaire",
     "def": "Surplus d'énergie et d'activité (phase « maniaque ») alternant avec des périodes de dépression.",
     "ex": "Une personne dort 3 h par nuit et enchaîne les projets pendant des semaines, puis tombe en dépression.",
     "tip": "Alternance phase maniaque (surplus d'énergie) / phase dépressive."
    },
    {
     "g": "troubles",
     "term": "Troubles anxieux",
     "def": "Peurs et anxiété exagérées entraînant des malaises accompagnés de comportements d'évitement.",
     "ex": "Une personne évite de prendre le métro par peur intense d'y faire une crise.",
     "tip": "Peur exagérée + comportements d'évitement."
    },
    {
     "g": "troubles",
     "term": "Trouble obsessionnel-compulsif",
     "def": "Pensées envahissantes et incontrôlables entraînant des actions qui visent à calmer l'anxiété qui y est liée.",
     "ex": "Vérifier 20 fois que la porte est fermée pour calmer l'angoisse d'un cambriolage.",
     "tip": "Obsession (pensée envahissante) → compulsion (action qui calme l'anxiété)."
    },
    {
     "g": "troubles",
     "term": "Trouble de stress post-traumatique",
     "def": "Symptômes anxieux liés au souvenir d'un événement tragique face auquel la personne s'est sentie impuissante, avec évitement, altération de l'humeur et hyperréactivité.",
     "ex": "Après un attentat, une personne revit la scène, évite les foules et sursaute au moindre bruit.",
     "tip": "Souvenir d'un événement où l'on s'est senti impuissant + évitement, humeur altérée, hyperréactivité."
    },
    {
     "g": "schizo",
     "term": "Délires",
     "def": "Idées erronées s'appuyant sur une mauvaise interprétation de la réalité.",
     "ex": "Être persuadé d'être surveillé par les services secrets sans aucune preuve.",
     "tip": "Délire = idée fausse (pensée) ; hallucination = perception fausse (sens)."
    },
    {
     "g": "schizo",
     "term": "Hallucinations",
     "def": "Perceptions fausses apparaissant en l'absence de stimulations sensorielles.",
     "ex": "Entendre une voix alors que personne ne parle.",
     "tip": "Perception sans stimulation réelle."
    },
    {
     "g": "therapies",
     "term": "EMDR",
     "def": "Approche qui utilise les mouvements oculaires pour « digérer » les informations d'un trauma restées non traitées et diminuer son impact.",
     "ex": "Une victime d'accident suit des yeux les doigts du thérapeute en repensant à l'accident, jusqu'à ce que le souvenir devienne moins douloureux.",
     "tip": "EMDR = mouvements oculaires pour « digérer » un trauma."
    },
    {
     "g": "therapies",
     "term": "Thérapie psychodynamique",
     "def": "Approche issue de la pensée psychanalytique qui voit les troubles comme l'expression de forces inconscientes et met l'accent sur l'écoute de la souffrance.",
     "ex": "Le patient parle librement de ses rêves et de son enfance pour donner du sens à sa souffrance.",
     "tip": "Issue de la psychanalyse : forces inconscientes, écoute."
    },
    {
     "g": "therapies",
     "term": "Thérapie cognitivo-comportementale (TCC)",
     "def": "Approche qui combine un volet sur l'interprétation des événements et un volet qui remplace les comportements indésirables par d'autres plus souhaitables.",
     "ex": "Une personne qui a peur des chiens apprend à changer ses pensées et s'approche petit à petit de chiens.",
     "tip": "Deux volets : cognitif (pensées) + comportemental (comportements)."
    },
    {
     "g": "therapies",
     "term": "Thérapie systémique",
     "def": "Approche qui soigne la personne dans son environnement, en tenant compte de l'ensemble des personnes qui l'entourent en interaction dynamique.",
     "ex": "Un ado en échec scolaire vient en thérapie avec toute sa famille, car le problème est vu dans le système familial.",
     "tip": "On soigne la personne DANS son environnement."
    },
    {
     "g": "therapies",
     "term": "Hypnose thérapeutique",
     "def": "Outil qui met le patient dans un état de réceptivité aux suggestions, qui peuvent moduler sa mémoire, sa perception de la douleur ou du temps.",
     "ex": "Sous hypnose, un patient ressent moins la douleur pendant un soin dentaire.",
     "tip": "État de réceptivité aux suggestions."
    },
    {
     "g": "psychodyn",
     "term": "Association libre",
     "def": "Dire tout ce qui passe par l'esprit sans se censurer, méthode utilisée notamment pour interpréter les rêves.",
     "ex": "Le patient dit tout ce qui lui passe par la tête, même si ça lui semble bête ou gênant.",
     "tip": "Sans se censurer."
    },
    {
     "g": "psychodyn",
     "term": "Transfert",
     "def": "Déplacement sur le ou la thérapeute de ressentis liés à des relations vécues ailleurs.",
     "ex": "Une patiente s'énerve contre son thérapeute comme elle s'énervait contre son père.",
     "tip": "On déplace sur le thérapeute des ressentis vécus ailleurs."
    },
    {
     "g": "tcc",
     "term": "Thérapie cognitive",
     "def": "Volet selon lequel c'est notre interprétation des événements, plus que les événements eux-mêmes, qui nous influence ; on remplace la pensée inadaptée par une réflexion adaptative.",
     "ex": "« J'ai raté un exam, je suis nul » devient « J'ai raté un exam, je dois revoir ma méthode ».",
     "tip": "Ce n'est pas l'événement mais notre interprétation qui nous fait souffrir."
    },
    {
     "g": "tcc",
     "term": "Thérapie comportementale",
     "def": "Volet selon lequel le symptôme est la maladie, et qu'on peut remplacer un comportement indésirable par d'autres plus souhaitables.",
     "ex": "Remplacer l'habitude de grignoter devant la télé par une balade.",
     "tip": "Le symptôme est la maladie : on change le comportement."
    },
    {
     "g": "tcc",
     "term": "Exposition progressive",
     "def": "Exposer le sujet à un stimulus de faible intensité qu'on augmente peu à peu, selon une hiérarchie des situations redoutées.",
     "ex": "Pour la peur des araignées : photo → vidéo → araignée dans une boîte → araignée à proximité.",
     "tip": "Hiérarchie de situations, de la moins à la plus anxiogène."
    },
    {
     "g": "tcc",
     "term": "Restructuration cognitive",
     "def": "Identifier les croyances irrationnelles pour en proposer une nouvelle interprétation, plus réaliste.",
     "ex": "« Tout le monde doit m'aimer » est remplacé par « Je ne peux pas plaire à tout le monde, et c'est normal ».",
     "tip": "On repère une croyance irrationnelle et on la réinterprète."
    },
    {
     "g": "systemique",
     "term": "Homéostasie",
     "def": "Équilibre qu'un système cherche à retrouver après une crise, en s'adaptant aux nouveaux besoins de ses membres.",
     "ex": "Après un divorce, la famille réorganise ses habitudes pour retrouver un équilibre.",
     "tip": "Retour à l'équilibre du système après une crise."
    },
    {
     "g": "systemique",
     "term": "Génogramme",
     "def": "Représentation schématique des liens familiaux, qui aide à repérer les conflits de loyauté et les schémas transgénérationnels.",
     "ex": "Un arbre familial annoté montre que les hommes de la famille quittent tous leur foyer vers 40 ans.",
     "tip": "Schéma des liens familiaux : conflits de loyauté, répétitions."
    },
    {
     "g": "systemique",
     "term": "Conflit de loyauté",
     "def": "Tension ressentie quand on est écartelé entre sa loyauté envers deux personnes.",
     "ex": "Un enfant de parents séparés n'ose pas dire qu'il s'amuse chez son père de peur de blesser sa mère.",
     "tip": "Écartelé entre deux personnes."
    },
    {
     "g": "systemique",
     "term": "Prescription de tâches",
     "def": "Méthode qui fait explorer de nouveaux modes relationnels qui ne sont pas apparus naturellement dans les échanges familiaux.",
     "ex": "Le thérapeute demande à une famille de faire un repas ensemble chaque dimanche.",
     "tip": "On fait essayer de nouveaux modes de relation."
    },
    {
     "g": "systemique",
     "term": "Schémas transgénérationnels",
     "def": "Répétitions qui se transmettent d'une génération à l'autre dans une famille, qu'on peut repérer avec un schéma des liens familiaux.",
     "ex": "Trois générations de femmes qui se marient très jeunes pour quitter le foyer familial.",
     "tip": "Répétitions d'une génération à l'autre."
    },
    {
     "g": "systemique",
     "term": "Exploration des rôles",
     "def": "Méthode systémique qui examine la place de chacun dans le système, par exemple quand un enfant joue le rôle de parent.",
     "ex": "Le thérapeute remarque que la fille aînée gère tout le budget familial.",
     "tip": "On examine la place de chacun dans le système."
    },
    {
     "g": "systemique",
     "term": "Parentification",
     "def": "Rôle du responsable attribué à un enfant, qui fonctionne alors comme le parent de ses propres parents.",
     "ex": "Un enfant de 12 ans console sa mère, gère les courses et s'occupe de ses frères.",
     "tip": "Problématique surtout quand elle n'est pas reconnue."
    },
    {
     "g": "frontiere",
     "term": "Frontière perméable",
     "def": "Système confronté régulièrement à de nouvelles informations, avec des échanges faciles avec l'extérieur mais peu de moments tranquilles entre ses membres.",
     "ex": "Une famille toujours entourée d'amis et de voisins, sans moment à elle : on lui propose une activité entre ses membres seulement.",
     "tip": "Perméable → activité ENTRE les membres."
    },
    {
     "g": "frontiere",
     "term": "Frontière imperméable",
     "def": "Système qui a du mal à s'adapter aux situations nouvelles et a peu de relations significatives avec l'extérieur.",
     "ex": "Une famille repliée sur elle-même, sans contact extérieur : on propose une activité chacun pour soi.",
     "tip": "Imperméable → activité chacun·e pour soi."
    }
   ],
   "qcm": [
    {
     "q": "Lequel n'est PAS un des trois critères d'un test psychologique scientifique ?",
     "a": "Rapide",
     "wrong": [
      "Fidèle",
      "Valide",
      "Standardisé"
     ],
     "explain": "Un test scientifique doit être fidèle, valide et standardisé.",
     "ex": "Un test scientifique est fidèle (mêmes résultats si on le repasse), valide (mesure bien ce qu'il doit mesurer) et standardisé (mêmes conditions pour tous). Être rapide n'est pas un critère."
    },
    {
     "q": "Quelle tâche propose-t-on à un système à frontière perméable ?",
     "a": "Une activité juste entre les membres du système",
     "wrong": [
      "Une activité chacun·e pour soi",
      "Une sortie avec des personnes extérieures",
      "Une séance d'hypnose collective",
      "Un génogramme dessiné par chacun",
      "Une exposition progressive"
     ],
     "explain": "Frontière perméable : beaucoup d'échanges avec l'extérieur, peu de moments entre membres → on propose une activité juste entre eux.",
     "ex": "Exemple : une famille toujours entourée d'amis : on lui propose un repas juste entre eux."
    },
    {
     "q": "Quelle tâche propose-t-on à un système à frontière imperméable ?",
     "a": "Une activité chacun·e pour soi",
     "wrong": [
      "Une activité juste entre les membres du système",
      "Un repas de famille obligatoire",
      "Une thérapie de groupe avec d'autres familles",
      "Une séance d'association libre",
      "Une exposition progressive"
     ],
     "explain": "Frontière imperméable : peu de relations avec l'extérieur → on propose une activité chacun·e pour soi.",
     "ex": "Exemple : une famille repliée sur elle-même : chacun s'inscrit à une activité de son côté (sport, club…)."
    },
    {
     "q": "Selon la TCC, qu'est-ce qui nous influence le plus ?",
     "a": "Notre interprétation des événements",
     "wrong": [
      "Les événements eux-mêmes",
      "Nos forces inconscientes",
      "Notre entourage familial",
      "Nos souvenirs d'enfance",
      "Nos mouvements oculaires"
     ],
     "explain": "Thérapie cognitive : c'est notre interprétation des événements et notre façon d'y réagir qui nous influencent, plus que les événements eux-mêmes.",
     "ex": "Exemple : rater un examen ne rend pas triste en soi ; c'est penser « je suis nul » qui fait souffrir."
    },
    {
     "q": "Sur quelle pensée s'appuie la thérapie psychodynamique ?",
     "a": "La pensée psychanalytique",
     "wrong": [
      "La pensée comportementale",
      "La pensée systémique",
      "Les neurosciences",
      "La psychologie sociale"
     ],
     "explain": "La thérapie psychodynamique s'appuie sur la pensée psychanalytique et voit les troubles comme l'expression de forces inconscientes."
    },
    {
     "q": "Qu'utilise l'EMDR pour diminuer l'impact d'un trauma ?",
     "a": "Les mouvements oculaires",
     "wrong": [
      "La respiration",
      "Un miroir",
      "Des suggestions sous hypnose",
      "Le dessin",
      "La musique",
      "Un génogramme"
     ],
     "explain": "Dans l'EMDR, les mouvements oculaires permettent de « digérer » les informations du trauma.",
     "ex": "Exemple : le patient suit des yeux les doigts du thérapeute qui bougent de gauche à droite en repensant au trauma."
    },
    {
     "q": "Quels sont les symptômes du TSPT, en plus de l'anxiété liée au souvenir ?",
     "a": "Évitement, altération de l'humeur et hyperréactivité",
     "wrong": [
      "Délires et hallucinations",
      "Phases maniaques et dépressives",
      "Pensées envahissantes et compulsions",
      "Refus de s'alimenter",
      "Perte de mémoire procédurale"
     ],
     "explain": "TSPT : symptômes anxieux liés au souvenir d'un événement tragique, plus évitement, altération de l'humeur et hyperréactivité.",
     "ex": "Exemple : après un accident de voiture, refuser de reprendre le volant (évitement), être irritable et sursauter au moindre bruit."
    },
    {
     "q": "Quand la parentification est-elle surtout problématique ?",
     "a": "Quand elle n'est pas reconnue",
     "wrong": [
      "Quand l'enfant est l'aîné",
      "Quand les parents travaillent",
      "Dès qu'un enfant aide à la maison",
      "Quand la famille est nombreuse",
      "Quand elle dure moins d'un an"
     ],
     "explain": "Elle est dysfonctionnelle quand le processus est caché, et surtout problématique quand elle n'est pas reconnue.",
     "ex": "Exemple : un enfant qui s'occupe de ses parents sans que personne ne s'en rende compte ni ne le dise."
    },
    {
     "q": "Que fait-on dans l'exposition progressive ?",
     "a": "On augmente peu à peu un stimulus redouté, de la situation la moins à la plus anxiogène",
     "wrong": [
      "On affronte directement la situation la plus redoutée",
      "On évite le stimulus jusqu'à ce que la peur disparaisse",
      "On interprète les rêves liés à la peur",
      "On dessine les liens familiaux",
      "On utilise des mouvements oculaires"
     ],
     "explain": "On construit une hiérarchie des situations redoutées, de la moins à la plus anxiogène, et on y reste assez longtemps pour réduire la réaction.",
     "ex": "Exemple pour la peur des chiens : regarder une photo, puis une vidéo, puis un chien de loin, puis le caresser."
    }
   ],
   "vf": [
    {
     "s": "Pour la thérapie comportementale, le symptôme est la maladie.",
     "v": true,
     "explain": "C'est le principe du volet comportemental de la TCC.",
     "ex": "Exemple : pour quelqu'un qui se ronge les ongles, on travaille directement sur ce comportement."
    },
    {
     "s": "L'association libre consiste à choisir soigneusement ses mots avant de parler.",
     "v": false,
     "explain": "Au contraire : dire tout ce qui passe par l'esprit, sans se censurer.",
     "ex": "Exemple : le patient dit « je pense à ma grand-mère… à un gâteau… à la colère » sans trier."
    },
    {
     "s": "En thérapie systémique, des symptômes peuvent apparaître pour protéger un système trop peu flexible.",
     "v": true,
     "explain": "Quand le système est trop peu flexible pour supporter le changement, des symptômes peuvent apparaître pour le protéger."
    },
    {
     "s": "Dans le trouble bipolaire, la phase « maniaque » correspond à une baisse d'énergie.",
     "v": false,
     "explain": "La phase maniaque est un surplus d'énergie et d'activité, qui alterne avec des périodes de dépression.",
     "ex": "Exemple : pendant la phase maniaque, la personne dort très peu, parle vite et lance plein de projets."
    },
    {
     "s": "Sous hypnose thérapeutique, la personne réduit ses interactions avec l'environnement et s'immerge dans son monde intérieur.",
     "v": true,
     "explain": "C'est ce qui la rend réceptive aux suggestions."
    },
    {
     "s": "Le génogramme permet de repérer les schémas transgénérationnels.",
     "v": true,
     "explain": "Il sert à identifier les conflits de loyauté et à repérer les schémas transgénérationnels.",
     "ex": "Exemple : on remarque que trois générations de femmes ont quitté la maison très jeunes."
    }
   ],
   "groups": {
    "test": "Les tests psychologiques",
    "troubles": "Les troubles psychologiques",
    "schizo": "Schizophrénie : symptômes",
    "therapies": "Les approches thérapeutiques",
    "psychodyn": "Thérapie psychodynamique : méthodes",
    "tcc": "TCC : volets et méthodes",
    "systemique": "Thérapie systémique : méthodes",
    "frontiere": "Frontières du système"
   }
  },
  {
   "key": "sociale",
   "label": "Psychologie sociale",
   "emoji": "👥",
   "concepts": [
    {
     "g": "lien",
     "term": "Attachement",
     "def": "Besoin fondamental qui commence par un lien indispensable entre un bébé et un adulte de référence, pour lui assurer sécurité et équilibre émotionnel.",
     "ex": "Un bébé pleure quand sa mère quitte la pièce et se calme quand elle revient.",
     "tip": "Lien de sécurité avec un adulte de référence."
    },
    {
     "g": "lien",
     "term": "Hospitalisme",
     "def": "État dépressif chez certains enfants séparés précocement de leur figure d'attachement.",
     "ex": "Des bébés placés en institution sans figure d'attachement deviennent apathiques et dépressifs.",
     "tip": "Conséquence d'une séparation précoce."
    },
    {
     "g": "lien",
     "term": "Distance sociale",
     "def": "« Bulle » de sécurité individuelle autour de nous, dont la taille varie selon les cultures et les statuts.",
     "ex": "Dans un ascenseur, tu te sens mal à l'aise si un inconnu se colle à toi.",
     "tip": "Taille de la bulle variable selon les cultures et les statuts."
    },
    {
     "g": "lien",
     "term": "Imitation sociale",
     "def": "Reproduction, souvent inconsciente, des mouvements et de la façon de parler de l'autre quand on converse positivement.",
     "ex": "Pendant une bonne discussion, tu croises les bras sans t'en rendre compte comme ton ami.",
     "tip": "Reproduction inconsciente des gestes et de la façon de parler."
    },
    {
     "g": "medias",
     "term": "Effet Werther",
     "def": "Augmentation du risque de suicides par imitation quand les médias répètent l'annonce d'un suicide et décrivent précisément comment il a eu lieu.",
     "ex": "Après la médiatisation détaillée du suicide d'une célébrité, on observe une hausse des suicides.",
     "tip": "Les médias doivent éviter les détails sur la méthode."
    },
    {
     "g": "medias",
     "term": "Effet Papageno",
     "def": "Portée préventive des messages médiatiques quand ils présentent d'autres solutions que le suicide et les organismes à contacter.",
     "ex": "Un article qui parle d'un suicide en donnant des numéros d'aide et des témoignages de personnes qui s'en sont sorties.",
     "tip": "Effet PRÉVENTIF, à l'inverse de Werther."
    },
    {
     "g": "moral",
     "term": "Empathie",
     "def": "Capacité à identifier les émotions d'autrui pour le comprendre, sans viser à créer un lien affectif.",
     "ex": "Tu comprends qu'un camarade est stressé avant son exam en voyant ses mains trembler.",
     "tip": "Comprendre l'émotion de l'autre, sans forcément créer un lien affectif (≠ sympathie)."
    },
    {
     "g": "moral",
     "term": "Sens moral",
     "def": "Système de valeurs et de règles qui permet de juger ce qui est bien et mal.",
     "ex": "Trouver injuste qu'un élève soit puni à la place d'un autre.",
     "tip": "Valeurs et règles pour juger le bien et le mal."
    },
    {
     "g": "moral",
     "term": "Déshumanisation",
     "def": "Fait d'enlever à l'autre une capacité humaine, son appartenance à un groupe et sa singularité.",
     "ex": "Parler d'un groupe de personnes comme d'une « vague » ou d'une « invasion ».",
     "tip": "On retire à l'autre son humanité et sa singularité."
    },
    {
     "g": "deshum",
     "term": "Déshumanisation mécaniste",
     "def": "Forme de déshumanisation qui relègue l'autre au rang d'objet.",
     "ex": "Traiter des employés comme de simples « ressources » interchangeables.",
     "tip": "Ramener l'autre à un OBJET."
    },
    {
     "g": "deshum",
     "term": "Déshumanisation animale",
     "def": "Forme de déshumanisation qui compare l'autre à un animal.",
     "ex": "Traiter un groupe de « rats » ou de « cafards ».",
     "tip": "Comparer l'autre à un ANIMAL."
    },
    {
     "g": "deshum",
     "term": "Infrahumanisation",
     "def": "Forme de déshumanisation qui prête à l'autre une infériorité morale et une absence d'émotions secondaires typiquement humaines.",
     "ex": "Penser que « eux » ne ressentent pas vraiment la honte ou la nostalgie comme « nous ».",
     "tip": "On leur nie les émotions secondaires (honte, nostalgie…) typiquement humaines."
    },
    {
     "g": "jugement",
     "term": "Comparaison sociale",
     "def": "Nous évaluons nos opinions et nos capacités en fonction des autres.",
     "ex": "Tu es content de ton 14/20 jusqu'à ce que tu apprennes que toute la classe a eu 18.",
     "tip": "On se juge en se comparant aux autres."
    },
    {
     "g": "jugement",
     "term": "Perception sociale",
     "def": "Ensemble des processus mentaux pour observer, décoder, interpréter et juger les comportements et caractéristiques des autres.",
     "ex": "En voyant quelqu'un arriver en costume, tu en déduis qu'il a un poste important.",
     "tip": "Observer, décoder, interpréter et juger les autres."
    },
    {
     "g": "jugement",
     "term": "Effet de primauté (impression)",
     "def": "Tendance à accorder plus d'importance à la toute première information reçue sur quelqu'un pour s'en faire une impression générale.",
     "ex": "Un candidat en retard à l'entretien reste « pas sérieux » même s'il est brillant ensuite.",
     "tip": "La première info sur quelqu'un pèse le plus. ≠ effet de primauté en mémoire (début de liste)."
    },
    {
     "g": "jugement",
     "term": "Effet de Halo",
     "def": "Une caractéristique jugée positive chez une personne rend plus positives ses autres caractéristiques.",
     "ex": "On juge une personne belle comme plus intelligente et plus gentille.",
     "tip": "Une qualité « contamine » le jugement des autres."
    },
    {
     "g": "jugement",
     "term": "Erreur fondamentale d'attribution",
     "def": "Tendance à privilégier les causes internes, liées à la personne, plutôt que le contexte, surtout pour expliquer le comportement des autres.",
     "ex": "Quelqu'un te coupe la route : « Quel idiot ! » plutôt que « Il est peut-être pressé pour une urgence ».",
     "tip": "On explique le comportement des AUTRES par leur personnalité, en oubliant le contexte."
    },
    {
     "g": "jugement",
     "term": "Biais d'auto-complaisance",
     "def": "En cas d'échec personnel, tendance à invoquer surtout le contexte.",
     "ex": "« J'ai raté parce que le prof a mis des questions pièges » ; « J'ai réussi parce que je suis doué ».",
     "tip": "Mes échecs = la faute du contexte ; mes réussites = grâce à moi."
    },
    {
     "g": "jugement",
     "term": "Effet Pygmalion",
     "def": "Les attentes d'une personne envers une autre finissent par influencer la performance réelle de celle-ci.",
     "ex": "Un prof qui croit qu'un élève est brillant l'encourage davantage, et l'élève progresse vraiment.",
     "tip": "Les attentes deviennent réalité (prophétie autoréalisatrice)."
    },
    {
     "g": "jugement",
     "term": "Biais de confirmation d'hypothèse",
     "def": "On recherche activement les informations qui vont dans le sens de sa croyance et on met de côté celles qui la contredisent.",
     "ex": "Convaincu que ton voisin est méchant, tu ne remarques que ses mauvais côtés.",
     "tip": "On cherche ce qui confirme et on ignore ce qui contredit."
    },
    {
     "g": "foule",
     "term": "Conformisme ambiant",
     "def": "L'individu capte l'ambiance de son environnement et la reproduit dans ses comportements.",
     "ex": "Dans une bibliothèque silencieuse, tu chuchotes ; dans un stade, tu cries.",
     "tip": "On reproduit l'ambiance du lieu."
    },
    {
     "g": "foule",
     "term": "Flânerie collective",
     "def": "Face à un objectif commun, la responsabilité se disperse et le rendement individuel de chacun diminue.",
     "ex": "Dans un travail de groupe à 6, chacun en fait moins que s'il travaillait seul.",
     "tip": "La responsabilité se dilue dans le groupe."
    },
    {
     "g": "foule",
     "term": "Désindividualisation",
     "def": "Perte du sentiment de responsabilité personnelle parce qu'on est anonyme (dans une foule, derrière un masque…).",
     "ex": "Des supporters cagoulés commettent des violences qu'ils ne feraient pas seuls à visage découvert.",
     "tip": "Anonymat → perte du sentiment de responsabilité."
    },
    {
     "g": "foule",
     "term": "Effet spectateur",
     "def": "Plus il y a de personnes face à quelqu'un qui a besoin d'aide, moins chacune a tendance à réagir.",
     "ex": "Une personne fait un malaise dans une gare bondée et personne ne s'arrête.",
     "tip": "Cas particulier de la désindividualisation qui porte sur le comportement d'aide ; il s'explique par la diffusion de la responsabilité."
    },
    {
     "g": "foule",
     "term": "Diffusion de la responsabilité",
     "def": "Quand plusieurs personnes sont présentes, la responsabilité se répartit entre elles et chacune se sent moins tenue d'agir.",
     "ex": "« Quelqu'un d'autre a sûrement déjà appelé les secours. »",
     "tip": "La responsabilité se répartit entre les personnes présentes."
    },
    {
     "g": "foule",
     "term": "Affiliation sociale",
     "def": "Dans une situation anxiogène, tendance à se regrouper avec ceux qui vivent la même situation.",
     "ex": "Les passagers d'un avion bloqué à l'aéroport se mettent à discuter ensemble.",
     "tip": "Situation anxiogène → on se rapproche de ceux qui vivent la même chose."
    },
    {
     "g": "foule",
     "term": "Solidarité",
     "def": "Lien moral qui pousse les personnes à s'entraider et à se soutenir sans rien attendre en retour.",
     "ex": "Des voisins qui font les courses d'une personne âgée pendant le confinement, sans rien attendre.",
     "tip": "Entraide sans contrepartie."
    },
    {
     "g": "foule",
     "term": "Pair-aidance",
     "def": "Entraide entre personnes souffrant ou ayant souffert d'une même maladie, devenues actrices de leur rétablissement.",
     "ex": "Une ancienne personne dépendante à l'alcool accompagne d'autres personnes dans leur sevrage.",
     "tip": "Entraide entre personnes qui ont vécu la même maladie."
    },
    {
     "g": "foule",
     "term": "Rumeur",
     "def": "Récit non vérifié transmettant une information qui sort de l'ordinaire, diffusé de bouche-à-oreille et par les médias.",
     "ex": "« Il paraît que le prof va annuler l'exam » circule dans toute l'école.",
     "tip": "Pas forcément fausse : elle peut aussi contester une version officielle."
    },
    {
     "g": "attraction",
     "term": "Homophilie",
     "def": "Loi de l'attraction sociale : les gens qui se ressemblent ont tendance à devenir amis.",
     "ex": "Les fans de foot de la classe deviennent amis entre eux.",
     "tip": "Qui se ressemble s'assemble."
    },
    {
     "g": "attraction",
     "term": "Fermeture triadique",
     "def": "Loi de l'attraction sociale : deux personnes qui ont un ami en commun ont de fortes chances de devenir amies.",
     "ex": "Tu deviens amie avec la meilleure amie de ta meilleure amie.",
     "tip": "Ami en commun → amitié probable."
    },
    {
     "g": "attraction",
     "term": "Attachement préférentiel",
     "def": "Loi de l'attraction sociale : plus on a de contacts, plus on en accumulera de nouveaux.",
     "ex": "Un influenceur avec 1 million d'abonnés en gagne bien plus vite qu'un compte à 100 abonnés.",
     "tip": "Plus on a de contacts, plus on en gagne."
    },
    {
     "g": "groupe",
     "term": "Attraction sociale",
     "def": "Processus de formation des groupes qui repose sur trois lois : homophilie, fermeture triadique et attachement préférentiel.",
     "ex": "Une classe se divise en petits groupes d'amis selon les ressemblances, les amis communs et la popularité.",
     "tip": "3 lois : homophilie, fermeture triadique, attachement préférentiel."
    },
    {
     "g": "groupe",
     "term": "Théorie de la conversion",
     "def": "Processus en quatre étapes par lequel une minorité tente d'influencer le groupe pour signaler l'existence de normes alternatives.",
     "ex": "Les premiers militants écologistes, d'abord marginaux, finissent par faire changer les idées de la majorité.",
     "tip": "4 phases : révélation → incubation → conversion → innovation."
    },
    {
     "g": "groupe",
     "term": "Appartenance sociale",
     "def": "Fait d'être reconnu comme membre d'un groupe ou d'une classe sociale.",
     "ex": "Être reconnu comme membre du club de foot ou comme « étudiant de l'ISFSC ».",
     "tip": "Être reconnu membre d'un groupe."
    },
    {
     "g": "groupe",
     "term": "Normalisation",
     "def": "Émergence rapide de normes quand un groupe se constitue, qui expriment les croyances ou les désirs de la majorité.",
     "ex": "Dans une nouvelle classe, une règle implicite apparaît vite : tout le monde s'assoit toujours à la même place.",
     "tip": "Des normes apparaissent vite quand un groupe se forme."
    },
    {
     "g": "conformisme",
     "term": "Conformisme de complaisance",
     "def": "Suivre la norme pour obtenir l'approbation du groupe, même si l'adhésion n'est que temporaire.",
     "ex": "Rire à la blague du chef alors que tu ne la trouves pas drôle.",
     "tip": "On suit pour être approuvé, sans y croire (temporaire)."
    },
    {
     "g": "conformisme",
     "term": "Conformisme d'identification",
     "def": "Suivre la norme parce qu'on crée un lien avec les membres du groupe et qu'on les imite.",
     "ex": "S'habiller comme les membres d'un groupe qu'on admire.",
     "tip": "On imite parce qu'on se sent lié au groupe."
    },
    {
     "g": "conformisme",
     "term": "Conformisme d'intériorisation",
     "def": "Suivre la norme parce qu'elle est très proche de ses propres valeurs.",
     "ex": "Trier ses déchets dans un groupe écolo parce que tu crois vraiment à l'écologie.",
     "tip": "La norme correspond à tes propres valeurs."
    },
    {
     "g": "conformisme",
     "term": "Conformisme compensatoire",
     "def": "Suivre la norme de manière exagérée parce qu'on n'a pas d'emblée toutes les caractéristiques pour faire partie du groupe.",
     "ex": "Un nouveau dans un club de rugby qui en fait trop pour prouver qu'il est « un vrai ».",
     "tip": "On exagère la norme pour compenser ce qui nous manque."
    },
    {
     "g": "conversion",
     "term": "Phase de révélation",
     "def": "Étape de la théorie de la conversion où une minorité arrive sur la scène publique et se rend visible grâce au conflit.",
     "ex": "Une minorité manifeste et crée le conflit pour se rendre visible.",
     "tip": "1re phase : la minorité apparaît publiquement grâce au conflit."
    },
    {
     "g": "conversion",
     "term": "Phase d'incubation",
     "def": "Étape de la théorie de la conversion où la majorité commence à examiner le pour et le contre et à intérioriser le conflit.",
     "ex": "La majorité commence à se demander si la minorité n'a pas un peu raison.",
     "tip": "2e phase : on pèse le pour et le contre."
    },
    {
     "g": "conversion",
     "term": "Phase de conversion",
     "def": "Étape de la théorie de la conversion où la majorité commence à être convaincue, mais à un niveau privé.",
     "ex": "Des gens sont convaincus mais n'osent pas encore le dire publiquement.",
     "tip": "3e phase : changement PRIVÉ."
    },
    {
     "g": "conversion",
     "term": "Phase d'innovation",
     "def": "Étape de la théorie de la conversion où les nouvelles idées peuvent s'exprimer publiquement.",
     "ex": "Les nouvelles idées sont défendues ouvertement, voire deviennent la norme.",
     "tip": "4e phase : expression PUBLIQUE."
    },
    {
     "g": "leader",
     "term": "Rôle expressif (socio-émotionnel)",
     "def": "Rôle de leadership centré sur les relations : soutenir les relations et les interactions des membres.",
     "ex": "Le délégué qui veille à ce que tout le monde se sente bien dans le groupe et règle les tensions.",
     "tip": "Centré sur les RELATIONS."
    },
    {
     "g": "leader",
     "term": "Rôle instrumental",
     "def": "Rôle de leadership centré sur la tâche : trouver des solutions pratiques et viser les objectifs du groupe.",
     "ex": "Celui qui répartit les tâches et fixe les deadlines du travail de groupe.",
     "tip": "Centré sur la TÂCHE."
    },
    {
     "g": "leader",
     "term": "Leadership",
     "def": "Aptitude à mobiliser et à guider un groupe.",
     "ex": "La capitaine d'équipe qui motive et organise les joueuses.",
     "tip": "Mobiliser et guider un groupe."
    },
    {
     "g": "leader",
     "term": "Soumission à l'autorité",
     "def": "Obéir à une personne qui paraît légitime, parce qu'on ne se sent plus responsable de ses actes ou qu'on a intériorisé la norme d'obéissance.",
     "ex": "Dans l'expérience de Milgram, des participants infligent des chocs électriques (fictifs) parce qu'un chercheur en blouse le demande.",
     "tip": "On obéit à qui paraît légitime."
    },
    {
     "g": "leader",
     "term": "État d'agent",
     "def": "État où l'on ne se sent plus responsable de ses actes parce qu'on obéit à quelqu'un qui paraît légitime.",
     "ex": "« Je n'ai fait qu'obéir aux ordres. »",
     "tip": "On se voit comme un simple exécutant, plus responsable de ses actes."
    },
    {
     "g": "leader",
     "term": "Engagement",
     "def": "Le choix d'un comportement nous incite à le répéter et à aller jusqu'au bout de ce qu'on nous demande, même si c'est absurde ou inacceptable.",
     "ex": "Après avoir accepté un petit service, on accepte plus facilement d'en rendre un plus grand.",
     "tip": "Un premier choix pousse à continuer dans la même voie."
    },
    {
     "g": "leader",
     "term": "Effets du pouvoir",
     "def": "Changements chez celui qui exerce le pouvoir : baisse de l'empathie, surévaluation de son jugement, plus d'impulsivité.",
     "ex": "Un manager promu devient moins attentif aux émotions de son équipe et prend des décisions impulsives.",
     "tip": "Moins d'empathie, trop de confiance en son jugement, plus d'impulsivité."
    },
    {
     "g": "experiences",
     "term": "Expérience de Zimbardo",
     "def": "Simulation d'une prison avec prisonniers et gardiens, interrompue au bout de six jours à cause de la violence et de la détresse observées.",
     "ex": "Des étudiants « gardiens » humilient rapidement les étudiants « prisonniers » dans une fausse prison.",
     "tip": "Interrompue après 6 jours sur 14 ; limite : failles méthodologiques."
    },
    {
     "g": "experiences",
     "term": "Expérience de la Classe Divisée",
     "def": "Animation qui divise une classe en deux groupes, favorisés puis défavorisés tour à tour, pour faire vivre la discrimination de l'intérieur.",
     "ex": "Une institutrice dit que les enfants aux yeux bleus sont supérieurs, puis inverse le lendemain : des tensions apparaissent très vite.",
     "tip": "Limite : questions éthiques (stress psychologique)."
    },
    {
     "g": "prejuges",
     "term": "Stéréotype",
     "def": "Croyance sur les caractéristiques partagées par les membres d'un groupe social.",
     "ex": "« Les Belges mangent des frites tous les jours. »",
     "tip": "Stéréotype = CROYANCE ; préjugé = ATTITUDE (jugement) ; discrimination = ACTE."
    },
    {
     "g": "prejuges",
     "term": "Préjugé",
     "def": "Attitude généralement négative envers les membres d'un groupe sur la seule base de leur appartenance à ce groupe.",
     "ex": "« Je n'aime pas les gens de cette ville » sans les connaître.",
     "tip": "Attitude souvent négative basée sur l'appartenance au groupe."
    },
    {
     "g": "prejuges",
     "term": "Discrimination",
     "def": "Défavoriser ou privilégier un individu sur la base de son appartenance à un groupe.",
     "ex": "Refuser un logement à quelqu'un à cause de son origine.",
     "tip": "C'est un acte. On parle aujourd'hui d'« égalité des chances » plutôt que de discrimination positive."
    },
    {
     "g": "prejuges",
     "term": "Effet rebond",
     "def": "Réapparition brutale d'un comportement qu'on a voulu empêcher pendant un certain temps.",
     "ex": "Après un régime très strict, la personne se met à manger encore plus qu'avant.",
     "tip": "Ce qu'on réprime revient plus fort."
    },
    {
     "g": "prejuges",
     "term": "Effet d'homogénéité de l'exogroupe",
     "def": "Tendance à surestimer les différences entre les groupes et les ressemblances à l'intérieur des groupes.",
     "ex": "« Ces gens-là sont tous pareils », alors que dans son propre groupe, on voit bien que chacun est différent.",
     "tip": "Exogroupe = l'autre groupe, vu comme homogène."
    },
    {
     "g": "prejuges",
     "term": "Menace du stéréotype",
     "def": "Baisse de performance parce qu'on craint de confirmer un stéréotype négatif associé à son groupe.",
     "ex": "Des filles réussissent moins bien un test de maths quand on leur rappelle avant le stéréotype « les filles sont nulles en maths ».",
     "tip": "La peur de confirmer le stéréotype fait baisser la performance."
    },
    {
     "g": "identite",
     "term": "Erreur ultime d'attribution",
     "def": "Le positif de notre groupe vient de ses qualités et son négatif de la situation, alors que pour l'autre groupe c'est l'inverse.",
     "ex": "« Notre équipe a gagné parce qu'on est forts ; eux ont gagné par chance. »",
     "tip": "Version « groupe » de l'erreur fondamentale d'attribution."
    }
   ],
   "qcm": [
    {
     "q": "Lequel n'est PAS un des 4 facteurs qui font varier la flânerie collective ?",
     "a": "L'âge des membres",
     "wrong": [
      "Le rendement discernable ou non",
      "La taille du groupe",
      "La cohésion du groupe",
      "La nature de la tâche"
     ],
     "explain": "Les 4 facteurs : rendement discernable ou non, taille du groupe, cohésion du groupe, nature de la tâche.",
     "ex": "Exemple : dans un groupe de 8 où personne ne sait qui a fait quoi, chacun en fait moins (rendement non discernable, grande taille)."
    },
    {
     "q": "Lequel n'est PAS un effet du pouvoir selon le cours ?",
     "a": "Une hausse de l'empathie",
     "wrong": [
      "Une baisse de l'empathie",
      "Une surévaluation de son jugement",
      "Une accentuation de l'impulsivité"
     ],
     "explain": "Le pouvoir entraîne une baisse de l'empathie, une surévaluation de son jugement et plus d'impulsivité.",
     "ex": "Exemple : un chef nouvellement promu écoute moins son équipe et prend des décisions sur un coup de tête."
    },
    {
     "q": "Au bout de combien de jours l'expérience de Zimbardo a-t-elle été interrompue ?",
     "a": "6 jours",
     "wrong": [
      "2 jours",
      "10 jours",
      "14 jours",
      "1 jour",
      "3 semaines",
      "1 mois"
     ],
     "explain": "Prévue pour deux semaines, elle a été interrompue au bout de six jours à cause de la violence et de la détresse observées.",
     "ex": "Prévue pour 14 jours, l'expérience a été arrêtée au bout de 6 jours."
    },
    {
     "q": "Quelle limite le cours attribue-t-il à l'expérience de Zimbardo ?",
     "a": "De nombreuses failles méthodologiques",
     "wrong": [
      "Elle n'a jamais été publiée",
      "Elle a duré plus longtemps que prévu",
      "Elle ne portait que sur des enfants",
      "Elle a été menée sans gardiens",
      "Elle a été réalisée en dehors d'une université"
     ],
     "explain": "Elle contient de nombreuses failles méthodologiques ; ses résultats ne sont donc pas complètement fiables."
    },
    {
     "q": "Quelle limite le cours attribue-t-il à l'expérience de la Classe Divisée ?",
     "a": "Des questions éthiques liées au stress psychologique provoqué",
     "wrong": [
      "Elle n'a jamais pu être reproduite",
      "Elle ne créait aucune tension",
      "Elle portait sur des adultes seulement",
      "Elle a été interrompue au bout de six jours",
      "Elle reposait sur un faux tribunal"
     ],
     "explain": "Elle a soulevé des questions éthiques à cause du stress psychologique provoqué ; on propose aujourd'hui des mises en situation plus sécurisées."
    },
    {
     "q": "Quelle est la 2ᵉ phase de la théorie de la conversion ?",
     "a": "L'incubation",
     "wrong": [
      "La révélation",
      "La conversion",
      "L'innovation"
     ],
     "explain": "Ordre : révélation → incubation → conversion → innovation.",
     "ex": "Ordre à retenir : Révélation → Incubation → Conversion → Innovation (« RICI »)."
    },
    {
     "q": "Quelle est la dernière phase de la théorie de la conversion ?",
     "a": "L'innovation",
     "wrong": [
      "La révélation",
      "L'incubation",
      "La conversion"
     ],
     "explain": "Ordre : révélation → incubation → conversion → innovation.",
     "ex": "Ordre à retenir : Révélation → Incubation → Conversion → Innovation (« RICI »)."
    },
    {
     "q": "Quels termes sont aujourd'hui préférés à « discrimination positive » ?",
     "a": "Égalité des chances et mesures positives",
     "wrong": [
      "Discrimination inversée",
      "Préférence sociale",
      "Justice compensatoire",
      "Quotas obligatoires",
      "Traitement différencié",
      "Favoritisme encadré"
     ],
     "explain": "« Discrimination positive » est jugé paradoxal ; on privilégie « égalité des chances » et « mesures positives »."
    },
    {
     "q": "Pour expliquer le comportement des autres, on privilégie surtout…",
     "a": "Les causes internes (liées à la personne)",
     "wrong": [
      "Les causes externes (liées au contexte)",
      "Le hasard",
      "Les causes biologiques uniquement",
      "L'avis de la majorité"
     ],
     "explain": "C'est l'erreur fondamentale d'attribution : on privilégie les causes internes, surtout pour les autres.",
     "ex": "Exemple : « Il est arrivé en retard parce qu'il est désorganisé » au lieu de penser aux embouteillages."
    },
    {
     "q": "En cas d'échec personnel, on invoque surtout…",
     "a": "Le contexte (causes externes)",
     "wrong": [
      "Ses propres défauts (causes internes)",
      "Le hasard",
      "Les autres membres du groupe",
      "Son manque d'intelligence"
     ],
     "explain": "Biais d'auto-complaisance : pour nos propres échecs, on évoque davantage le contexte.",
     "ex": "Exemple : « J'ai raté parce que l'exam était mal fait », mais « j'ai réussi grâce à mon travail »."
    },
    {
     "q": "Qu'est-ce qui différencie l'empathie de la sympathie ?",
     "a": "L'empathie vise la compréhension d'autrui, pas un lien affectif",
     "wrong": [
      "L'empathie crée un lien affectif fort",
      "L'empathie ne concerne que les proches",
      "L'empathie est innée et ne change pas avec l'âge",
      "L'empathie ne concerne que les émotions positives"
     ],
     "explain": "L'empathie vise à comprendre autrui, et non à établir des liens affectifs ; elle se développe avec l'âge.",
     "ex": "Exemple : tu comprends que ton collègue est stressé (empathie) sans pour autant devenir son ami (sympathie)."
    },
    {
     "q": "Qu'est-ce qui différencie l'effet Papageno de l'effet Werther ?",
     "a": "Les médias présentent d'autres solutions et les organismes à contacter",
     "wrong": [
      "Les médias ne parlent pas du tout du suicide",
      "Les médias décrivent précisément le suicide",
      "Le message vient des proches et non des médias",
      "Il ne concerne que les personnalités célèbres"
     ],
     "explain": "Werther : la description répétée augmente le risque. Papageno : présenter d'autres solutions et des contacts a une portée préventive.",
     "ex": "Exemple : un article sur un suicide qui donne le numéro d'une ligne d'écoute et des témoignages de personnes qui s'en sont sorties (Papageno)."
    }
   ],
   "vf": [
    {
     "s": "Une rumeur est toujours fausse.",
     "v": false,
     "explain": "Une rumeur n'est pas toujours fausse : elle peut même être un contre-pouvoir face à une réalité officielle.",
     "ex": "Exemple : une rumeur sur un scandale peut se révéler vraie et contester une version officielle."
    },
    {
     "s": "L'empathie s'active de la même façon que l'autre personne nous ressemble ou non.",
     "v": false,
     "explain": "Elle n'est pas activée de la même façon selon que l'autre nous ressemble ou pas."
    },
    {
     "s": "La taille de la « bulle » de distance sociale varie selon les cultures et les statuts.",
     "v": true,
     "explain": "La dimension de cette bulle varie selon les cultures et les statuts des interlocuteurs."
    },
    {
     "s": "L'effet spectateur est un cas particulier de la désindividualisation.",
     "v": true,
     "explain": "C'est le cas particulier qui porte sur le comportement d'aide.",
     "ex": "Exemple : une personne fait un malaise dans une foule et personne ne réagit, chacun pensant qu'un autre va le faire."
    },
    {
     "s": "L'image que nous avons de nous-mêmes dépend fortement du contexte social.",
     "v": true,
     "explain": "C'est la conséquence de la comparaison sociale."
    },
    {
     "s": "Le stéréotype est une attitude, le préjugé est une croyance.",
     "v": false,
     "explain": "C'est l'inverse : le stéréotype est une croyance, le préjugé une attitude (généralement négative).",
     "ex": "Stéréotype = croyance (« ils sont tous paresseux ») ; préjugé = attitude (« je ne les aime pas ») ; discrimination = acte (« je ne les engage pas »)."
    },
    {
     "s": "L'expérience de Zimbardo était prévue pour durer deux semaines.",
     "v": true,
     "explain": "Prévue pour deux semaines, elle a été interrompue au bout de six jours."
    },
    {
     "s": "Dans la soumission à l'autorité, l'engagement nous pousse à aller jusqu'au bout de ce qu'on nous demande.",
     "v": true,
     "explain": "Le choix d'un comportement nous incite à le répéter et à aller jusqu'au bout, même si c'est absurde (engagement)."
    },
    {
     "s": "La discrimination ne peut être que négative.",
     "v": false,
     "explain": "Elle peut défavoriser (négative) ou privilégier (positive) un individu.",
     "ex": "Exemple de « mesure positive » : réserver des places à des personnes en situation de handicap."
    },
    {
     "s": "Dans la théorie de la conversion, la phase de conversion est publique.",
     "v": false,
     "explain": "La majorité est convaincue à un niveau privé ; c'est à la phase d'innovation que les idées s'expriment publiquement.",
     "ex": "Ordre : révélation → incubation → conversion (privée) → innovation (publique)."
    }
   ],
   "groups": {
    "lien": "Moi et l'autre : le lien",
    "medias": "Médias et imitation",
    "moral": "Empathie et sens moral",
    "deshum": "Formes de déshumanisation",
    "jugement": "Perception et jugement d'autrui",
    "foule": "Moi dans la foule",
    "attraction": "Les lois de l'attraction sociale",
    "groupe": "Formation du groupe",
    "conformisme": "Les formes de conformisme",
    "conversion": "Théorie de la conversion : les phases",
    "leader": "Leadership et autorité",
    "experiences": "Expériences sur les relations intergroupes",
    "prejuges": "Stéréotypes, préjugés et discrimination",
    "identite": "Attribution entre groupes"
   }
  }
 ]
};
});
