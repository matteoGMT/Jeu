// Paquet « Humour noir » — format { a, b }
// Ajoute / retire des lignes librement. L'hôte peut aussi ajouter ses propres questions depuis le salon.

const QUESTIONS = [
  // --- Exemples du cahier des charges ---
  { a: 'Le 11 septembre', b: 'Le 7 octobre' },
  { a: 'Ben Laden', b: 'Hitler' },

  // --- Les pires CV de l'Histoire ---
  { a: 'Staline comme coloc', b: 'Mao comme coloc' },
  { a: 'Pol Pot comme prof principal', b: 'Kim Jong-un comme prof de sport' },
  { a: 'Mussolini comme beau-père', b: 'Franco comme beau-père' },
  { a: 'Gengis Khan comme voisin', b: 'Attila comme voisin' },
  { a: 'Néron comme pompier', b: 'Raspoutine comme médecin de famille' },
  { a: "Vlad l'Empaleur comme kiné", b: 'Ivan le Terrible comme psy' },
  { a: 'Faire un selfie avec Hitler', b: 'Faire un TikTok avec Staline' },
  { a: 'Être le coiffeur de Hitler', b: 'Être le cuisinier de Staline' },
  { a: 'Léopold II comme parrain', b: 'Napoléon comme parrain' },
  { a: "Partir en vacances avec Kadhafi", b: 'Partir en vacances avec Saddam Hussein' },
  { a: 'Avoir Pinochet comme supérieur', b: 'Avoir Idi Amin Dada comme supérieur' },
  { a: 'Être le community manager de Kim Jong-un', b: "Être l'attaché de presse de Poutine" },
  { a: 'Pablo Escobar comme banquier', b: 'Al Capone comme comptable' },
  { a: 'Être le stagiaire de Ben Laden', b: 'Être le stagiaire de Pablo Escobar' },

  // --- Catastrophes « au choix » ---
  { a: 'Mourir sur le Titanic', b: 'Mourir à Pompéi' },
  { a: 'Vacances à Tchernobyl', b: 'Vacances à Fukushima' },
  { a: 'Être passager du Hindenburg', b: 'Être passager du Titanic' },
  { a: 'Attraper la peste noire en 1348', b: 'Attraper la grippe espagnole en 1918' },
  { a: 'Survivre au crash des Andes (en mangeant tes potes)', b: 'Mourir dignement dans le crash' },
  { a: 'Être à Hiroshima le 6 août 1945', b: 'Être à Nagasaki le 9 août 1945' },
  { a: 'Faire la Bérézina', b: 'Faire Verdun' },
  { a: 'Le Covid en 2020', b: 'Le choléra en 1832' },
  { a: 'Être le capitaine du Titanic', b: 'Être le technicien de garde à Tchernobyl' },
  { a: 'Le Radeau de la Méduse', b: "L'expédition Donner" },
  { a: 'Être Laïka, la chienne envoyée dans l\'espace', b: 'Être le chien de Pavlov' },

  // --- Morts stupides ---
  { a: 'Mourir écrasé par un piano', b: 'Mourir écrasé par un distributeur de boissons' },
  { a: 'Être enterré vivant', b: 'Être brûlé vif' },
  { a: 'Être guillotiné', b: 'Être pendu' },
  { a: 'Mourir noyé dans un bain de Nutella', b: 'Mourir étouffé par un Ferrero' },
  { a: 'Mourir pendant un selfie', b: 'Mourir aux toilettes comme Elvis' },
  { a: 'Mourir sans que personne ne vienne à ton enterrement', b: 'Mourir et que ton ex fasse le discours' },
  { a: 'Savoir la date de ta mort', b: 'Savoir la cause de ta mort' },
  { a: 'Mourir dans 1 an en étant riche', b: 'Vivre 50 ans fauché' },
  { a: 'Te faire dévorer par des requins', b: 'Te faire dévorer par des fourmis rouges' },
  { a: 'Être la première victime dans un film d\'horreur', b: 'Être la dernière, après avoir vu tout le monde mourir' },
  { a: 'Que ton cadavre soit donné à la science', b: 'Que ton cadavre serve d\'engrais à un potager bio' },

  // --- Choix de survie ---
  { a: 'Manger un cadavre pour survivre', b: 'Mourir de faim' },
  { a: 'Sacrifier ta mère', b: 'Sacrifier cinq inconnus' },
  { a: 'Pousser le gros monsieur du pont', b: 'Laisser le train écraser cinq personnes' },
  { a: 'Être le dernier humain sur Terre', b: 'Être le premier à mourir pendant l\'apocalypse zombie' },
  { a: 'Perdre tes deux bras', b: 'Perdre tes deux jambes' },
  { a: 'Être aveugle', b: 'Être sourd' },
  { a: 'Tuer ton chien', b: 'Tuer un inconnu que personne ne regrettera' },
  { a: 'Vivre la Seconde Guerre mondiale en France', b: 'Vivre la Première Guerre mondiale dans les tranchées' },
  { a: 'Partager une cellule avec Hannibal Lecter', b: 'Passer une nuit au Bates Motel' },
  { a: 'Avoir Chucky comme jouet', b: 'Avoir Annabelle comme poupée' },

  // --- Malaise absolu ---
  { a: 'Que ta mère lise ton historique de recherche', b: 'Que ton patron lise tous tes messages privés' },
  { a: 'Que ta grand-mère tombe sur ton onglet de navigation privée', b: 'Que ton prof le projette en cours' },
  { a: 'Coucher avec ton ex', b: 'Coucher avec l\'ex de ton meilleur pote' },
  { a: 'Assister à ton propre enterrement', b: 'Lire ce que les gens écrivent sur toi après ta mort' },
  { a: 'Hériter d\'une fortune mais ta famille entière meurt', b: 'Rester fauché avec ta famille' },
  { a: 'Savoir que ton père n\'est pas ton père', b: 'Ne jamais le savoir' },
  { a: 'Avoir un enfant moche', b: 'Avoir un enfant bête' },
  { a: 'Que tes parents divorcent à cause de toi', b: 'Qu\'ils restent ensemble en se haïssant' },
  { a: 'Te faire larguer par SMS le jour de ton anniversaire', b: 'Te faire larguer en direct pendant ton mariage' },
  { a: 'Te réveiller à côté d\'un cadavre', b: 'Te réveiller à côté de ton cousin' },
  { a: 'Annoncer un décès à un enfant', b: 'Annoncer un cancer à ta mère' },
  { a: 'Débrancher ton grand-père', b: 'Le laisser souffrir encore 10 ans' },

  // --- Réincarnation & au-delà ---
  { a: 'Être réincarné en moustique', b: 'Être réincarné en cafard' },
  { a: 'Aller en enfer avec tes potes', b: 'Aller au paradis tout seul' },
  { a: 'Être un fantôme coincé dans un McDo', b: 'Être un fantôme coincé dans un EHPAD' },
  { a: 'Revenir en zombie', b: 'Revenir en vampire' },
  { a: 'Être le Diable', b: 'Être son stagiaire' },
  { a: 'Hanter ton ex', b: 'Hanter ton ancien patron' },
];

module.exports = { QUESTIONS };
