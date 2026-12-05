// Test d'orientation politique.
// side: 'G' = être d'accord tire vers la gauche, 'D' = être d'accord tire vers la droite.
// Dans chaque thème, autant d'affirmations G que D : quelqu'un qui est d'accord avec tout tombe au centre.
// `reserve` : 30 affirmations supplémentaires prêtes à l'emploi (pas utilisées pour l'instant).
// Pour les activer, copie-les dans le `items` du thème correspondant.

const themes = [
  {
    key: 'eco', label: 'Économie et fiscalité', emoji: '💶',
    items: [
      { t: 'Les grandes fortunes devraient payer un impôt spécifique sur leur patrimoine.', side: 'G' },
      { t: 'Il faut baisser fortement les impôts sur le travail, quitte à réduire les dépenses publiques.', side: 'D' },
      { t: "L'énergie, le rail et la poste devraient rester ou redevenir entièrement publics.", side: 'G' },
      { t: 'Les entreprises publiques devraient être ouvertes à la concurrence privée.', side: 'D' },
      { t: 'Les plus-values sur les actions devraient être davantage taxées.', side: 'G' },
      { t: "Moins l'État intervient dans l'économie, mieux elle se porte.", side: 'D' },
    ],
    reserve: [
      { t: 'Les revenus du capital (loyers, dividendes) devraient être imposés autant que les salaires.', side: 'G' },
      { t: 'Les droits de succession devraient être fortement réduits, voire supprimés.', side: 'D' },
      { t: "Les banques et les géants de l'énergie devraient payer une taxe sur leurs surprofits.", side: 'G' },
      { t: "L'État devrait réduire le nombre de fonctionnaires.", side: 'D' },
      { t: 'Les loyers devraient être plafonnés par la loi.', side: 'G' },
      { t: "Réduire la dette publique doit être la priorité, même au prix d'économies dans les services publics.", side: 'D' },
    ],
  },
  {
    key: 'travail', label: 'Travail et social', emoji: '🛠️',
    items: [
      { t: 'Les allocations de chômage devraient être limitées dans le temps.', side: 'D' },
      { t: 'Le salaire minimum devrait être nettement augmenté.', side: 'G' },
      { t: "L'indexation automatique des salaires devrait être revue.", side: 'D' },
      { t: "L'âge de la pension devrait rester à 65 ans au lieu de passer à 67.", side: 'G' },
      { t: 'Les syndicats ont trop de pouvoir en Belgique.', side: 'D' },
      { t: 'Le droit de grève ne devrait jamais être limité, même par un service minimum.', side: 'G' },
    ],
    reserve: [
      { t: 'La semaine de travail devrait passer à 32 heures sans perte de salaire.', side: 'G' },
      { t: 'Les malades de longue durée devraient être davantage poussés à reprendre un travail adapté.', side: 'D' },
      { t: 'Les soins de santé devraient être entièrement gratuits.', side: 'G' },
      { t: 'Les allocations sociales devraient être réservées à ceux qui ont déjà travaillé et cotisé en Belgique.', side: 'D' },
      { t: "L'écart de salaire entre le patron et l'employé le moins payé devrait être plafonné par la loi.", side: 'G' },
      { t: 'Les entreprises devraient avoir plus de flexibilité (heures sup, horaires, licenciements).', side: 'D' },
    ],
  },
  {
    key: 'societe', label: 'Société', emoji: '⚖️',
    items: [
      { t: "L'avortement devrait être autorisé jusqu'à 18 semaines, au lieu de 12.", side: 'G' },
      { t: 'Les valeurs traditionnelles (famille, religion, nation) devraient davantage guider la société.', side: 'D' },
      { t: "Le cannabis devrait être légalisé et vendu sous contrôle de l'État.", side: 'G' },
      { t: "Les questions de genre prennent trop de place à l'école et dans les médias.", side: 'D' },
      { t: 'Il faudrait des quotas pour garantir la diversité dans les postes à responsabilité.', side: 'G' },
      { t: "La liberté d'expression doit primer, même pour des propos choquants.", side: 'D' },
    ],
    reserve: [
      { t: "Les cours de religion à l'école devraient être remplacés par un cours de philosophie et citoyenneté pour tous.", side: 'G' },
      { t: "Le port du voile devrait être interdit dans l'enseignement et la fonction publique.", side: 'D' },
      { t: 'La consommation de drogue devrait être traitée comme un problème de santé, pas comme un délit.', side: 'G' },
      { t: 'Un service militaire ou civil devrait redevenir obligatoire pour les jeunes.', side: 'D' },
      { t: 'Les discours de haine en ligne devraient être plus sévèrement sanctionnés.', side: 'G' },
      { t: "L'autorité des parents et des enseignants s'est trop affaiblie.", side: 'D' },
    ],
  },
  {
    key: 'immigration', label: 'Immigration et sécurité', emoji: '🛂',
    items: [
      { t: "La Belgique devrait accueillir beaucoup moins de demandeurs d'asile.", side: 'D' },
      { t: 'Les sans-papiers installés depuis longtemps devraient être régularisés.', side: 'G' },
      { t: 'Il faut plus de policiers dans les rues et des peines plus sévères.', side: 'D' },
      { t: "La prison doit d'abord viser la réinsertion, pas la punition.", side: 'G' },
      { t: 'Un étranger condamné pour un crime grave devrait perdre son titre de séjour et être expulsé.', side: 'D' },
      { t: "L'immigration est globalement une richesse pour la Belgique.", side: 'G' },
    ],
    reserve: [
      { t: 'Le regroupement familial devrait être fortement restreint.', side: 'D' },
      { t: "Les demandeurs d'asile devraient avoir le droit de travailler dès leur arrivée.", side: 'G' },
      { t: "Un mineur de 16 ans auteur d'un crime grave devrait être jugé comme un adulte.", side: 'D' },
      { t: "Les contrôles de police au faciès sont un vrai problème qu'il faut combattre.", side: 'G' },
      { t: "L'armée devrait pouvoir être déployée dans les quartiers les plus touchés par le trafic de drogue.", side: 'D' },
      { t: 'Les étrangers installés depuis 5 ans devraient pouvoir voter aux élections régionales et fédérales.', side: 'G' },
    ],
  },
  {
    key: 'monde', label: 'Environnement et monde', emoji: '🌍',
    items: [
      { t: 'La lutte contre le réchauffement climatique doit passer avant la croissance économique.', side: 'G' },
      { t: 'Les normes environnementales pénalisent trop les entreprises et les agriculteurs.', side: 'D' },
      { t: 'Les transports en commun devraient être gratuits.', side: 'G' },
      { t: 'La Belgique devrait augmenter fortement ses dépenses militaires.', side: 'D' },
      { t: 'La Belgique devrait arrêter de vendre des armes aux pays qui violent les droits humains.', side: 'G' },
      { t: "La Belgique devrait reprendre des compétences à l'Union européenne.", side: 'D' },
    ],
    reserve: [
      { t: 'Les zones de basses émissions (LEZ) pour les voitures devraient être supprimées.', side: 'D' },
      { t: 'Les vols courte distance devraient être interdits quand le train est une alternative.', side: 'G' },
      { t: 'La Belgique devrait prolonger ses centrales nucléaires et en construire de nouvelles.', side: 'D' },
      { t: "La viande issue de l'élevage intensif devrait être davantage taxée.", side: 'G' },
      { t: "Les accords de libre-échange, comme celui avec le Mercosur, sont bons pour l'économie belge.", side: 'D' },
      { t: 'Les pays riches devraient fortement augmenter leur aide au développement.', side: 'G' },
    ],
  },
];

// Paliers de la barre gauche-droite (score de -100 à +100)
const levels = [
  { max: -60, label: 'Gauche radicale' },
  { max: -30, label: 'Gauche' },
  { max: -10, label: 'Centre-gauche' },
  { max: 10, label: 'Centre' },
  { max: 30, label: 'Centre-droit' },
  { max: 60, label: 'Droite' },
  { max: 100, label: 'Droite radicale' },
];

module.exports = { themes, levels };
