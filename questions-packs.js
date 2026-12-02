// « Tu préfères ? » — paquets supplémentaires (le paquet « Humour noir » est dans questions.js).
// Format : { a: 'option 1', b: 'option 2' }. Le jeu inverse au hasard l'ordre A/B à chaque partie.

const ADULTE = [
  // Positions & au lit
  { a: 'Faire uniquement le missionnaire toute ta vie', b: 'Ne plus jamais faire le missionnaire' },
  { a: 'Une levrette dans un ascenseur en panne', b: 'Un 69 dans une cabine d\'essayage' },
  { a: 'Faire l\'amour avec des chaussettes de Noël', b: 'Faire l\'amour avec un bonnet de bain' },
  { a: 'Que ton/ta partenaire crie le prénom de son ex', b: 'Qu\'il·elle éclate de rire au pire moment' },
  { a: 'Le kamasutra entier en une nuit', b: 'La même position pendant 10 ans' },
  { a: 'Une crampe en pleine Andromaque', b: 'Un éternuement en plein 69' },
  { a: 'Faire l\'amour devant un miroir', b: 'Faire l\'amour devant ton chat qui te juge' },
  { a: 'Être super bruyant·e au lit', b: 'Être totalement silencieux·se comme un fantôme' },
  { a: 'Que le lit casse en plein acte', b: 'Que l\'alarme incendie se déclenche en plein acte' },
  { a: 'Faire une sextape qui fuite sur le groupe de la famille', b: 'Ne plus jamais pouvoir coucher' },
  // Situations gênantes
  { a: 'Que tes parents te surprennent en pleine levrette', b: 'Surprendre tes parents en plein 69' },
  { a: 'Envoyer un nude au groupe WhatsApp du boulot', b: 'Envoyer un nude au groupe de la famille' },
  { a: 'Te réveiller à côté de ton prof de maths', b: 'Te réveiller à côté de ton ancien patron' },
  { a: 'Que ton historique porno soit projeté au mariage de ta sœur', b: 'Que ton historique porno soit projeté à ton entretien d\'embauche' },
  { a: 'Coucher avec ton ex', b: 'Coucher avec l\'ex de ton meilleur pote' },
  { a: 'Un plan à trois avec ton/ta coloc et sa mère', b: 'Un plan à trois avec ton/ta patron·ne et son conjoint' },
  { a: 'Te faire prendre en train de te toucher par ta grand-mère', b: 'Te faire prendre en train de te toucher par ton voisin à la fenêtre' },
  { a: 'Dire « je t\'aime » après un coup d\'un soir', b: 'Appeler ton/ta partenaire « maman » au lit' },
  { a: 'Découvrir après coup que ton date était ton cousin éloigné', b: 'Découvrir que ton date est ton futur beau-père' },
  { a: 'Avoir le prénom de ton ex tatoué sur la fesse', b: 'Avoir le prénom de ton ex tatoué sur le front' },
  // Événements douteux
  { a: 'Te réveiller dans une baignoire de glaçons avec un rein en moins', b: 'Te réveiller à côté d\'un inconnu et d\'un mouton' },
  { a: 'Finir en garde à vue en slip', b: 'Être filmé·e en train de vomir sur un policier' },
  { a: 'Te marier bourré·e à Las Vegas avec un sosie d\'Elvis', b: 'Te marier bourré·e avec un inconnu rencontré aux toilettes' },
  { a: 'Un walk of shame devant toute ta fac', b: 'Un walk of shame devant l\'église de ton village un dimanche' },
  { a: 'Te réveiller avec un tatouage « J\'aime les pieds »', b: 'Te réveiller inscrit·e sur un site de rencontre de seniors' },
  { a: 'Te faire virer d\'un enterrement pour avoir dragué la veuve', b: 'Te faire virer d\'un mariage pour avoir couché avec le témoin' },
  { a: 'Te faire choper à l\'aéroport avec un sachet suspect (de farine)', b: 'Te faire choper avec un sex-toy qui vibre dans ta valise' },
  { a: 'Faire un strip-tease raté à l\'anniversaire de ta mère', b: 'Faire un twerk à l\'enterrement de ton oncle' },
  { a: 'Retrouver ta voiture dans la piscine du voisin', b: 'Retrouver le voisin dans ta piscine, sans maillot' },
  { a: 'Payer l\'addition d\'une soirée à 3 000 €', b: 'Partir en courant sans payer et laisser ton/ta pote derrière' },
  // Choix impossibles & trash
  { a: 'Coucher avec un fantôme', b: 'Coucher avec un zombie (qui sent fort)' },
  { a: 'Faire l\'amour dans un cimetière', b: 'Faire l\'amour dans un confessionnal' },
  { a: 'Que ta dernière parole soit « attends, je jouis »', b: 'Que ta dernière parole soit « tiens, c\'est quoi ce bouton ? »' },
  { a: 'Mourir pendant l\'acte', b: 'Que ton/ta partenaire meure pendant l\'acte' },
  { a: 'Que ton épitaphe soit « Il/Elle était nul·le au lit »', b: 'Que ton épitaphe soit « Il/Elle a enfin trouvé le point G »' },
  { a: 'Vendre ta virginité aux enchères', b: 'Vendre tes nudes sur un site' },
  { a: 'Coucher avec ton boss pour une promotion', b: 'Coucher avec ton prof pour une note' },
  { a: 'Avoir un micro-pénis (ou zéro poitrine)', b: 'Avoir un pénis de 40 cm (ou une poitrine de 15 kg)' },
  { a: 'Que ta famille connaisse toutes tes positions préférées', b: 'Connaître toutes les positions préférées de tes parents' },
  { a: 'Te faire larguer par un message vocal de 7 minutes', b: 'Te faire larguer en plein acte' },
];

const HISTO = [
  // Vie quotidienne
  { a: 'Avoir Staline comme coloc (il lit tes messages)', b: 'Avoir Mao comme coloc (il planifie tes repas sur 5 ans)' },
  { a: 'Que Néron garde ta maison pendant tes vacances', b: 'Que Ceaușescu gère ton budget' },
  { a: 'Avoir Vlad l\'Empaleur comme voisin, avec une haie très particulière', b: 'Avoir Torquemada comme voisin qui fait des barbecues « purificateurs »' },
  { a: 'Partager un appart avec Raspoutine (impossible à virer)', b: 'Partager un appart avec Robespierre (un peu trop porté sur les têtes)' },
  { a: 'Que Léopold II soit le prof d\'histoire de ton petit frère', b: 'Que Léopold II soit le guide de ta visite au musée de Tervuren' },
  { a: 'Avoir Gengis Khan comme agent immobilier', b: 'Avoir Attila comme jardinier' },
  // Boulot
  { a: 'Avoir Hitler comme stagiaire en école d\'art', b: 'Avoir Staline comme délégué syndical' },
  { a: 'Que Pol Pot dirige ta réunion RH sur « l\'esprit d\'équipe »', b: 'Que Kim Jong-il fasse ton entretien annuel' },
  { a: 'Que Mussolini organise le séminaire de ta boîte', b: 'Que Franco s\'occupe du team building' },
  { a: 'Avoir Al Capone comme comptable', b: 'Avoir Pablo Escobar comme conseiller fiscal' },
  { a: 'Que Saddam Hussein soit ton coach en développement personnel', b: 'Que Kadhafi soit ton styliste' },
  { a: 'Faire un stage chez Ivan le Terrible', b: 'Faire un service civique chez Caligula' },
  // Famille & amour
  { a: 'Hitler comme beau-père au repas de Noël', b: 'Staline comme belle-mère au baptême' },
  { a: 'Que Kadhafi soit le témoin de ton mariage', b: 'Qu\'Idi Amin Dada fasse le traiteur de ton mariage' },
  { a: 'Présenter ton/ta partenaire à Néron', b: 'Présenter ton/ta partenaire à Caligula (et à son cheval sénateur)' },
  { a: 'Avoir Napoléon comme oncle qui raconte ses campagnes à chaque repas', b: 'Avoir Jules César comme cousin qui se méfie de tout le monde' },
  { a: 'Que Mao fasse le discours à ton enterrement', b: 'Que Pinochet organise ta fête d\'anniversaire surprise' },
  { a: 'Elizabeth Báthory comme baby-sitter de tes enfants', b: 'Raspoutine comme parrain de tes enfants' },
  // Voyages & sorties
  { a: 'Un road trip avec Hitler et Mussolini', b: 'Une croisière avec Staline et Mao' },
  { a: 'Un Interrail avec Gengis Khan (il veut tout conquérir)', b: 'Un camping avec Attila (l\'herbe ne repousse plus)' },
  { a: 'Aller en boîte avec Raspoutine', b: 'Aller au karaoké avec Kim Jong-un' },
  { a: 'Visiter le Congo avec Léopold II comme guide', b: 'Visiter Rome avec Néron (qui veut « allumer l\'ambiance »)' },
  { a: 'Un Airbnb tenu par Vlad l\'Empaleur', b: 'Un hôtel géré par Jack l\'Éventreur' },
  { a: 'Partir en safari avec Idi Amin Dada', b: 'Faire du ski avec Pinochet' },
  // Réseaux & modernité
  { a: 'Que Hitler commente toutes tes photos Instagram', b: 'Que Staline te laisse en « vu » à vie' },
  { a: 'Que Ben Laden soit ton prof de pilotage', b: 'Que Pablo Escobar soit ton livreur Uber Eats' },
  { a: 'Torquemada comme modérateur de ton groupe WhatsApp', b: 'Robespierre comme admin de ton serveur Discord' },
  { a: 'Que Mao fasse ton TikTok', b: 'Que Mussolini fasse tes stories' },
  { a: 'Que Néron s\'occupe de la playlist de ta soirée', b: 'Que Caligula choisisse le DJ' },
  { a: 'Que Kim Jong-un t\'ajoute sur LinkedIn', b: 'Que Poutine like ton post sur la démocratie' },
  // Choix impossibles
  { a: 'Un dîner en tête-à-tête avec Pol Pot', b: 'Un week-end au spa avec Ceaușescu' },
  { a: 'Être le coiffeur de Staline (une mèche ratée = Goulag)', b: 'Être le cuisinier de Hitler (végétarien et paranoïaque)' },
  { a: 'Être le comptable de Léopold II', b: 'Être l\'avocat d\'Al Capone' },
  { a: 'Être le goûteur de Néron', b: 'Être le garde du corps de Raspoutine (qui refuse de mourir)' },
  { a: 'Être le dernier humain sur Terre avec Mao', b: 'Être le premier humain sur Mars avec Staline' },
];

module.exports = { ADULTE, HISTO };
