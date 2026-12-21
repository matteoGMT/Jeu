// Fini les bêtises — matière : Histoire de l'art (d'après le PDF « Oeuvre » du cours)
// works : { img?, title, artist, credit?, date?, mvt?, mvtFull? } — on montre l'image et on demande le titre, l'artiste ou les deux (QCM ou vrai/faux).
// Les images sont dans public/revision/img/art/.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else (root.REV_SUBJECTS = root.REV_SUBJECTS || []).push(factory());
})(typeof self !== 'undefined' ? self : this, function () {
  return {
 "key": "art",
 "label": "Histoire de l'art",
 "emoji": "🎨",
 "parts": [
  {
   "key": "install",
   "label": "Installations et art contemporain",
   "emoji": "🕸️",
   "concepts": [],
   "qcm": [],
   "vf": [],
   "works": [
    {
     "img": "img/art/000.jpg",
     "title": "Cell (Choisy)",
     "artist": "Louise Bourgeois",
     "date": "1990",
     "mvt": "Art contemporain (installation)",
     "tech": "Installation : marbre rose, métal, verre (1990-1993)",
     "about": "Une cellule grillagée renferme une maquette en marbre de la maison d'enfance de Bourgeois à Choisy-le-Roi, surmontée d'une guillotine : la mémoire de l'enfance comme lieu de menace."
    },
    {
     "img": "img/art/001.jpg",
     "title": "La Bonne Mère",
     "artist": "Louise Bourgeois",
     "date": "2003",
     "mvt": "Art contemporain (installation)",
     "tech": "Sculpture en tissu cousu",
     "about": "Bourgeois revient sans cesse à la figure de la mère protectrice. Dans les années 2000, elle travaille surtout le tissu, souvent ses propres vêtements et son linge."
    },
    {
     "img": "img/art/002.jpg",
     "title": "Figure arquée",
     "artist": "Louise Bourgeois",
     "date": "2004",
     "mvt": "Art contemporain (installation)",
     "tech": "Sculpture en tissu",
     "about": "Un corps tendu en arc, qui renvoie à l'« arc hystérique » photographié au XIXe siècle : le corps comme lieu de l'angoisse."
    },
    {
     "img": "img/art/003.jpg",
     "title": "The Couple",
     "artist": "Louise Bourgeois",
     "date": "2002",
     "mvt": "Art contemporain (installation)",
     "tech": "Sculpture suspendue",
     "about": "Deux corps enlacés en spirale, suspendus dans le vide : le couple, l'attachement et la dépendance, thèmes centraux chez Bourgeois."
    },
    {
     "img": "img/art/004.jpg",
     "title": "Ode à l'oubli",
     "artist": "Louise Bourgeois",
     "date": "2004",
     "mvt": "Art contemporain (installation)",
     "tech": "Livre en tissu",
     "about": "Un livre réalisé avec le linge de maison et les vieux vêtements que l'artiste avait gardés toute sa vie : la mémoire passe par les textiles."
    },
    {
     "img": "img/art/005.jpg",
     "title": "Passage dangereux",
     "artist": "Louise Bourgeois",
     "date": "1997",
     "mvt": "Art contemporain (installation)",
     "tech": "Installation (cellule)",
     "about": "Un long couloir grillagé où sont disposés des objets évoquant l'enfance et l'adolescence : traverser ce passage, c'est traverser ses souvenirs."
    },
    {
     "img": "img/art/006.jpg",
     "title": "Red Room (Parents)",
     "artist": "Louise Bourgeois",
     "date": "1994",
     "mvt": "Art contemporain (installation)",
     "tech": "Installation (cellule)",
     "about": "Une des « Cellules » : la chambre des parents, avec le lit conjugal et des objets rouges. Le spectateur regarde comme un enfant qui épie."
    },
    {
     "img": "img/art/007.jpg",
     "title": "Eye to Eye",
     "artist": "Louise Bourgeois",
     "date": "1970",
     "mvt": "Art contemporain (installation)",
     "tech": "Sculpture en marbre",
     "about": "Des formes de globes oculaires taillées dans le marbre : le regard, voir et être vu."
    },
    {
     "img": "img/art/008.jpg",
     "title": "Avenza",
     "artist": "Louise Bourgeois",
     "date": "1968-1969",
     "mvt": "Art contemporain (installation)",
     "tech": "Sculpture en latex sur plâtre",
     "about": "Des formes organiques boursouflées, entre corps et paysage. Le titre vient d'Avenza, près des carrières de marbre de Carrare."
    },
    {
     "img": "img/art/009.jpg",
     "title": "Maman",
     "artist": "Louise Bourgeois",
     "date": "1999",
     "mvt": "Art contemporain (installation)",
     "tech": "Sculpture monumentale : bronze, acier, marbre",
     "about": "Une araignée géante (plus de 9 m) qui porte des œufs en marbre. Hommage à la mère de l'artiste, restauratrice de tapisseries : l'araignée tisse, répare et protège."
    },
    {
     "img": "img/art/010.jpg",
     "title": "Les Archives du cœur",
     "artist": "Christian Boltanski",
     "date": "2005-2015",
     "mvt": "Art contemporain (installation)",
     "mvtFull": "Art contemporain / art de la mémoire",
     "tech": "Installation sonore (archive de battements de cœur)",
     "about": "Boltanski enregistre les battements de cœur de milliers de personnes. Les enregistrements sont conservés sur l'île de Teshima, au Japon : une trace de vies anonymes."
    },
    {
     "img": "img/art/011.jpg",
     "title": "Ghost",
     "artist": "Kader Attia",
     "date": "2007",
     "mvt": "Art contemporain (installation)",
     "tech": "Installation : papier aluminium",
     "about": "Des rangées de femmes en prière, faites de coquilles vides en papier aluminium. De dos elles semblent pleines, de face on voit qu'elles sont creuses : présence et absence."
    },
    {
     "img": "img/art/012.jpg",
     "title": "The Reflecting Pool",
     "artist": "Bill Viola",
     "date": "1977-1979",
     "mvt": "Art vidéo",
     "mvtFull": "Art vidéo contemporain",
     "tech": "Art vidéo",
     "about": "Un homme saute dans une piscine et reste figé en l'air, tandis que l'eau continue de bouger ; puis il disparaît. Viola joue avec le temps de l'image."
    },
    {
     "img": "img/art/013.jpg",
     "title": "Present Tense",
     "artist": "Mona Hatoum",
     "date": "1996/2011",
     "mvt": "Art contemporain (installation)",
     "tech": "Installation : savons d'huile d'olive, perles de verre",
     "about": "Des centaines de savons de Naplouse posés au sol ; des perles rouges y dessinent la carte des territoires prévus par les accords d'Oslo. Un matériau du quotidien pour parler de la Palestine."
    },
    {
     "img": "img/art/014.jpg",
     "title": "Les Registres du Grand-Hornu",
     "artist": "Christian Boltanski",
     "mvt": "Art contemporain (installation)",
     "mvtFull": "Art contemporain / art de la mémoire",
     "tech": "Installation : boîtes en métal, photographies",
     "about": "Des milliers de boîtes portant le nom et parfois la photo des mineurs du Grand-Hornu (Belgique) : une archive des anonymes."
    },
    {
     "img": "img/art/015.jpg",
     "title": "Personnes",
     "artist": "Christian Boltanski",
     "date": "2010",
     "mvt": "Art contemporain (installation)",
     "mvtFull": "Art contemporain / art de la mémoire (Monumenta 2010)",
     "tech": "Installation (Monumenta 2010, Grand Palais)",
     "about": "Des tonnes de vêtements usagés étalés au sol ; une grue en saisit et relâche sans fin. On entend des battements de cœur. Sur le hasard de la mort et la mémoire des disparus."
    },
    {
     "img": "img/art/016.jpg",
     "title": "L'androgyne, 1. Avion en phase d'approche",
     "artist": "Jacqueline Mesmaeker",
     "date": "1986-2013",
     "mvt": "Art contemporain (installation)",
     "tech": "Installation",
     "about": "Œuvre de l'artiste bruxelloise Jacqueline Mesmaeker, qui travaille avec des images, des objets et l'espace pour jouer sur la perception."
    },
    {
     "img": "img/art/017.jpg",
     "title": "Couloirs",
     "artist": "Jacqueline Mesmaeker",
     "date": "2020",
     "mvt": "Art contemporain (installation)",
     "tech": "Installation",
     "about": "Installation de Jacqueline Mesmaeker, artiste belge qui joue avec l'espace, le passage et le regard du spectateur."
    },
    {
     "img": "img/art/018.jpg",
     "title": "Suspended",
     "artist": "Mona Hatoum",
     "date": "2011",
     "mvt": "Art contemporain (installation)",
     "tech": "Installation : balançoires suspendues",
     "about": "Des balançoires dont les assises sont gravées de plans de villes. Elles bougent quand on passe : un monde instable, des cartes qui vacillent."
    },
    {
     "img": "img/art/019.jpg",
     "title": "Dessin mural n° 370 (Wall Drawing #370)",
     "artist": "Sol LeWitt",
     "mvt": "Art conceptuel",
     "mvtFull": "Art conceptuel / minimalisme",
     "tech": "Dessin mural réalisé d'après instructions",
     "about": "LeWitt n'exécute pas lui-même ses dessins muraux : il écrit des instructions que d'autres réalisent. L'idée compte plus que la main de l'artiste."
    },
    {
     "img": "img/art/020.jpg",
     "title": "The True Artist Helps the World by Revealing Mystic Truths",
     "artist": "Bruce Nauman",
     "date": "1967",
     "mvt": "Art conceptuel",
     "tech": "Néon",
     "about": "Une phrase en spirale lumineuse, comme une enseigne. Nauman prend au mot une idée toute faite sur l'artiste, entre sérieux et ironie."
    },
    {
     "img": "img/art/021.jpg",
     "title": "La Tour visuelle (The Visual Tower)",
     "artist": "Marcel Broodthaers",
     "date": "1966",
     "mvt": "Art conceptuel",
     "tech": "Assemblage : bois, bocaux en verre, images",
     "about": "Une tour de bocaux qui contiennent des images d'yeux découpées : une réflexion sur le regard et sur la façon de montrer l'art."
    },
    {
     "img": "img/art/022.jpg",
     "title": "Pense-Bête",
     "artist": "Marcel Broodthaers",
     "date": "1964",
     "mvt": "Art conceptuel",
     "tech": "Livres pris dans le plâtre",
     "about": "Broodthaers, poète, plonge les exemplaires invendus de son recueil Pense-Bête dans du plâtre : c'est son premier geste d'artiste plasticien. On ne peut plus lire les poèmes, seulement les voir."
    },
    {
     "img": "img/art/023.jpg",
     "title": "Wall Drawing #1136",
     "artist": "Sol LeWitt",
     "mvt": "Art conceptuel",
     "mvtFull": "Art conceptuel / minimalisme",
     "tech": "Dessin mural réalisé d'après instructions",
     "about": "Comme tous les Wall Drawings, il est peint sur place par une équipe à partir des instructions écrites par LeWitt."
    },
    {
     "img": "img/art/024.jpg",
     "title": "Wall Drawing (Centre Pompidou-Metz)",
     "artist": "Sol LeWitt",
     "mvt": "Art conceptuel",
     "mvtFull": "Art conceptuel / minimalisme",
     "tech": "Dessin mural réalisé d'après instructions",
     "about": "Exposition de nombreux Wall Drawings à Metz : l'œuvre est une idée (une consigne) qui peut être refaite ailleurs."
    },
    {
     "img": "img/art/025.jpg",
     "title": "Dessin mural n° 370 (Wall Drawing #370)",
     "artist": "Sol LeWitt",
     "date": "1982",
     "mvt": "Art conceptuel",
     "mvtFull": "Art conceptuel / minimalisme",
     "tech": "Dessin mural réalisé d'après instructions",
     "about": "LeWitt n'exécute pas lui-même ses dessins muraux : il écrit des instructions que d'autres réalisent. L'idée compte plus que la main de l'artiste."
    },
    {
     "img": "img/art/026.jpg",
     "title": "Dessin mural n° 370 (Wall Drawing #370)",
     "artist": "Sol LeWitt",
     "date": "1982",
     "mvt": "Art conceptuel",
     "mvtFull": "Art conceptuel / minimalisme",
     "tech": "Dessin mural réalisé d'après instructions",
     "about": "LeWitt n'exécute pas lui-même ses dessins muraux : il écrit des instructions que d'autres réalisent. L'idée compte plus que la main de l'artiste."
    },
    {
     "img": "img/art/130.jpg",
     "title": "Pollen",
     "artist": "Wolfgang Laib",
     "date": "depuis 1977",
     "mvt": "Land Art",
     "mvtFull": "Land Art / minimalisme contemporain",
     "tech": "Pollen récolté à la main, étalé au sol",
     "about": "Laib récolte lui-même du pollen pendant des mois, puis le tamise au sol en un carré lumineux. Une œuvre fragile, liée à la nature et au temps."
    }
   ]
  },
  {
   "key": "concept",
   "label": "Fluxus, art conceptuel et hyperréalisme",
   "emoji": "🪑",
   "concepts": [],
   "qcm": [],
   "vf": [],
   "works": [
    {
     "img": "img/art/027.jpg",
     "title": "Mona Lisa is on the stairs",
     "artist": "Robert Filliou",
     "date": "1969",
     "mvt": "Fluxus",
     "mvtFull": "Fluxus / art conceptuel",
     "tech": "Objets : seau, serpillière, inscription",
     "about": "« La Joconde est dans les escaliers » : Filliou associe le chef-d'œuvre à des objets de ménage. Humour Fluxus, l'art et la vie mêlés."
    },
    {
     "img": "img/art/028.jpg",
     "title": "Concerto for TV Cello and Videotapes",
     "artist": "Nam June Paik et Charlotte Moorman",
     "date": "1971",
     "mvt": "Fluxus",
     "mvtFull": "Fluxus / art vidéo",
     "tech": "Performance : téléviseurs empilés, vidéo",
     "about": "Charlotte Moorman joue d'un violoncelle construit par Paik avec des téléviseurs empilés qui montrent des images en direct. Un moment clé de l'art vidéo."
    },
    {
     "img": "img/art/029.jpg",
     "title": "One and Three Chairs",
     "artist": "Joseph Kosuth",
     "date": "1965",
     "mvt": "Art conceptuel",
     "tech": "Chaise, photographie de la chaise, définition agrandie",
     "about": "Trois façons de dire « chaise » : l'objet, son image et sa définition du dictionnaire. L'œuvre est une question sur le langage et la représentation."
    },
    {
     "img": "img/art/030.jpg",
     "title": "Fluxmanifeste sur le Fluxamusement",
     "artist": "George Maciunas",
     "date": "1965",
     "mvt": "Fluxus",
     "tech": "Texte imprimé (manifeste)",
     "about": "Maciunas, fondateur de Fluxus, défend un art simple, drôle, accessible à tous, contre l'art sérieux et marchand."
    },
    {
     "img": "img/art/031.jpg",
     "title": "Fluxkit",
     "artist": "George Maciunas",
     "date": "1964-1965",
     "mvt": "Fluxus",
     "tech": "Mallette contenant des objets et partitions Fluxus",
     "about": "Une valise remplie de petites œuvres, jeux et partitions d'artistes Fluxus : l'art se manipule, se transporte, se diffuse."
    },
    {
     "img": "img/art/032.jpg",
     "title": "Flux Ping Pong",
     "artist": "George Maciunas et Ben Vautier",
     "date": "1976-2013",
     "mvt": "Fluxus",
     "tech": "Raquettes et balles détournées",
     "about": "Des raquettes trouées, tordues ou impossibles : on ne peut pas vraiment jouer. Le jeu devient une performance absurde."
    },
    {
     "img": "img/art/033.jpg",
     "title": "Him",
     "artist": "Maurizio Cattelan",
     "date": "2001",
     "mvt": "Art contemporain (installation)",
     "mvtFull": "Art contemporain",
     "tech": "Sculpture : résine, cire, cheveux, vêtements",
     "about": "Vu de dos, un petit garçon à genoux ; de face, c'est Hitler en prière. Cattelan joue sur le malaise et la question du pardon."
    },
    {
     "img": "img/art/034.jpg",
     "title": "A Girl",
     "artist": "Ron Mueck",
     "date": "2006",
     "mvt": "Hyperréalisme",
     "tech": "Sculpture : silicone, fibre de verre, pigments",
     "about": "Un nouveau-né de plus de 5 m de long, avec tous les détails du corps : le changement d'échelle rend le réel étrange."
    },
    {
     "img": "img/art/035.jpg",
     "title": "Mask II",
     "artist": "Ron Mueck",
     "date": "2001",
     "mvt": "Hyperréalisme",
     "tech": "Sculpture : résine, fibre de verre",
     "about": "Un autoportrait géant de l'artiste endormi, en masque creux : on voit l'arrière vide."
    },
    {
     "img": "img/art/036.jpg",
     "title": "Boy",
     "artist": "Ron Mueck",
     "date": "2001",
     "mvt": "Hyperréalisme",
     "tech": "Sculpture : résine, fibre de verre",
     "about": "Un garçon accroupi géant (environ 5 m), à l'air inquiet. Le réalisme du détail et le gigantisme créent le malaise."
    },
    {
     "img": "img/art/037.jpg",
     "title": "Mirror",
     "artist": "Tigran Tsitoghdzian",
     "date": "2012",
     "mvt": "Hyperréalisme",
     "tech": "Peinture hyperréaliste",
     "about": "Peinture d'une précision photographique : on doute qu'il s'agisse d'un tableau."
    },
    {
     "img": "img/art/038.jpg",
     "title": "Woman & Child",
     "artist": "Sam Jinks",
     "mvt": "Hyperréalisme",
     "tech": "Sculpture : silicone, cheveux",
     "about": "Sam Jinks réalise des sculptures plus petites que nature d'un réalisme troublant : peau, rides, cheveux."
    },
    {
     "img": "img/art/039.jpg",
     "title": "Fried Egg",
     "artist": "Tjalf Sparnaay",
     "date": "2015",
     "mvt": "Hyperréalisme",
     "tech": "Peinture à l'huile hyperréaliste",
     "about": "Un œuf au plat peint en très grand, plus net qu'une photo. Sparnaay parle de « mégaréalisme »."
    },
    {
     "img": "img/art/040.jpg",
     "title": "Supermarket Lady",
     "artist": "Duane Hanson",
     "date": "1969",
     "mvt": "Hyperréalisme",
     "tech": "Sculpture : résine polyester, fibre de verre, vrais vêtements et objets",
     "about": "Une cliente de supermarché grandeur nature, avec son caddie. Hanson montre la classe moyenne américaine et la société de consommation."
    },
    {
     "img": "img/art/041.jpg",
     "title": "Woman with Dog",
     "artist": "Duane Hanson",
     "date": "1977",
     "mvt": "Hyperréalisme",
     "tech": "Sculpture : résine, fibre de verre, vrais vêtements",
     "about": "Une femme assise avec son chien, grandeur nature : on la prend pour une vraie visiteuse."
    },
    {
     "img": "img/art/042.jpg",
     "title": "Untitled",
     "artist": "Maurizio Cattelan",
     "date": "2001",
     "mvt": "Art contemporain (installation)",
     "mvtFull": "Art contemporain",
     "tech": "Sculpture : résine, cire, cheveux, vêtements",
     "about": "Une figure de l'artiste qui surgit d'un trou dans le sol du musée : provocation et humour, typiques de Cattelan."
    }
   ]
  },
  {
   "key": "pop",
   "label": "Pop art et figuration",
   "emoji": "🥫",
   "concepts": [],
   "qcm": [],
   "vf": [],
   "works": [
    {
     "img": "img/art/043.jpg",
     "title": "Passagen",
     "artist": "Antje Dorn",
     "date": "2015-2017",
     "tech": "Peinture",
     "about": "Antje Dorn, peintre allemande, travaille l'architecture, les passages et les espaces urbains."
    },
    {
     "img": "img/art/044.jpg",
     "title": "Quality Street",
     "artist": "Antje Dorn",
     "date": "1996",
     "tech": "Peinture",
     "about": "Œuvre d'Antje Dorn, inspirée d'images du quotidien et de la consommation."
    },
    {
     "img": "img/art/045.jpg",
     "title": "Quel avenir pour notre art ?",
     "artist": "Chéri Samba",
     "date": "1997",
     "tech": "Peinture acrylique sur toile, avec textes",
     "about": "Chéri Samba, peintre de Kinshasa, mêle image et texte comme une bande dessinée. Ici il s'interroge sur la place de l'art africain dans le marché de l'art occidental."
    },
    {
     "img": "img/art/046.jpg",
     "title": "L'intelligence aveugle",
     "artist": "Chéri Samba",
     "date": "2020",
     "tech": "Peinture acrylique sur toile, avec textes",
     "about": "Chéri Samba commente l'actualité et la société avec humour et ironie, en ajoutant du texte dans ses tableaux."
    },
    {
     "img": "img/art/047.jpg",
     "title": "La femme à la page",
     "artist": "Chéri Samba",
     "date": "2022",
     "tech": "Peinture acrylique sur toile, avec textes",
     "about": "Chéri Samba peint des scènes de la vie urbaine à Kinshasa, avec des légendes qui interpellent le spectateur."
    },
    {
     "img": "img/art/048.jpg",
     "title": "Le secret d'un petit poisson devenu grand",
     "artist": "Chéri Samba",
     "date": "2002",
     "tech": "Peinture acrylique sur toile, avec textes",
     "about": "Chéri Samba se met souvent en scène lui-même et réfléchit à son parcours d'artiste."
    },
    {
     "img": "img/art/049.jpg",
     "title": "Porte de Namur, Porte de l'Amour ?",
     "artist": "Chéri Samba",
     "date": "2002",
     "tech": "Peinture acrylique sur toile, avec textes",
     "about": "Chéri Samba peint le quartier de la Porte de Namur à Bruxelles (Matongé), lieu de la diaspora congolaise."
    },
    {
     "img": "img/art/050.jpg",
     "title": "Campbell's Soup Cans",
     "artist": "Andy Warhol",
     "date": "1962",
     "mvt": "Pop Art",
     "tech": "32 toiles, peinture polymère synthétique",
     "about": "Les 32 variétés de soupe Campbell, une par toile, comme dans un rayon de magasin : un produit banal devient œuvre d'art."
    },
    {
     "img": "img/art/051.jpg",
     "title": "Brillo Boxes",
     "artist": "Andy Warhol",
     "date": "1964",
     "mvt": "Pop Art",
     "tech": "Sérigraphie sur boîtes en bois",
     "about": "Des copies quasi parfaites de cartons de tampons à récurer Brillo. Si ça ressemble à un produit, pourquoi est-ce de l'art ?"
    },
    {
     "img": "img/art/052.jpg",
     "title": "Put It This Way",
     "artist": "Rosalyn Drexler",
     "date": "1963",
     "mvt": "Pop Art",
     "tech": "Peinture et collage",
     "about": "Drexler part d'images de films et de magazines (souvent des scènes de violence) qu'elle repeint : le Pop Art montre aussi la violence des médias."
    },
    {
     "img": "img/art/053.jpg",
     "title": "Ice Cream",
     "artist": "Evelyne Axell",
     "date": "1964",
     "mvt": "Pop Art",
     "tech": "Huile sur toile",
     "about": "Une femme qui lèche une glace en gros plan. La Belge Evelyne Axell aborde le désir féminin avec humour, dans un Pop Art surtout masculin."
    },
    {
     "img": "img/art/054.jpg",
     "title": "Marie-Claire",
     "artist": "Evelyne Axell",
     "date": "1964",
     "mvt": "Pop Art",
     "tech": "Huile sur toile",
     "about": "Axell reprend l'imagerie des magazines féminins pour la détourner et parler du corps et de la liberté des femmes."
    },
    {
     "img": "img/art/055.jpg",
     "title": "M-Maybe",
     "artist": "Roy Lichtenstein",
     "date": "1965",
     "mvt": "Pop Art",
     "tech": "Magna sur toile, points Ben-Day",
     "about": "Une case de BD agrandie, avec bulle et trame de points imprimés peints à la main : Lichtenstein imite l'impression industrielle."
    },
    {
     "img": "img/art/056.jpg",
     "title": "Three Flags",
     "artist": "Jasper Johns",
     "date": "1958",
     "mvt": "Pop Art",
     "tech": "Encaustique sur toile",
     "about": "Trois drapeaux américains superposés, de plus en plus petits. Johns peint des choses que tout le monde connaît déjà : le drapeau est à la fois objet et image."
    },
    {
     "img": "img/art/057.jpg",
     "title": "Target with Plaster Casts",
     "artist": "Jasper Johns",
     "date": "1955",
     "mvt": "Pop Art",
     "tech": "Encaustique et collage sur toile, moulages en plâtre",
     "about": "Une cible surmontée de petites boîtes contenant des moulages de parties du corps. Une image plate et connue face à des fragments très réels."
    },
    {
     "img": "img/art/058.jpg",
     "title": "Buffalo II",
     "artist": "Robert Rauschenberg",
     "date": "1964",
     "mvt": "Pop Art",
     "tech": "Huile et sérigraphie sur toile",
     "about": "Rauschenberg reporte des images de presse (dont Kennedy) par sérigraphie : un collage de l'actualité des années 1960."
    },
    {
     "img": "img/art/059.jpg",
     "title": "Floor Burger",
     "artist": "Claes Oldenburg",
     "date": "1962",
     "mvt": "Pop Art",
     "tech": "Sculpture molle : toile peinte rembourrée",
     "about": "Un hamburger géant et mou posé au sol. Oldenburg agrandit les objets de consommation et les rend absurdes."
    },
    {
     "img": "img/art/060.jpg",
     "title": "Just what is it that makes today's homes so different, so appealing?",
     "artist": "Richard Hamilton",
     "date": "1956",
     "mvt": "Pop Art",
     "tech": "Collage",
     "about": "Un intérieur moderne fait de publicités découpées ; le culturiste tient une sucette où on lit « POP ». Considéré comme l'acte de naissance du Pop Art (exposition This Is Tomorrow, Londres)."
    },
    {
     "img": "img/art/061.jpg",
     "title": "Meet the People",
     "artist": "Eduardo Paolozzi",
     "date": "1948",
     "mvt": "Pop Art",
     "tech": "Collage",
     "about": "Paolozzi colle des images de magazines américains : publicités, stars, produits. Ces collages annoncent le Pop Art britannique."
    },
    {
     "img": "img/art/062.jpg",
     "title": "Bunk! Evadne in Green Dimension",
     "artist": "Eduardo Paolozzi",
     "date": "1952",
     "mvt": "Pop Art",
     "tech": "Collage",
     "about": "Série « Bunk! » : des collages d'images de magazines et de BD présentés par Paolozzi à l'Independent Group, à Londres."
    },
    {
     "img": "img/art/063.jpg",
     "title": "Look Mickey",
     "artist": "Roy Lichtenstein",
     "date": "1961",
     "mvt": "Pop Art",
     "tech": "Huile sur toile",
     "about": "Donald croit avoir attrapé un gros poisson mais a accroché sa propre veste. Premier tableau de Lichtenstein inspiré de la BD."
    }
   ]
  },
  {
   "key": "nr",
   "label": "Nouveau Réalisme et abstraction",
   "emoji": "🔵",
   "concepts": [],
   "qcm": [],
   "vf": [],
   "works": [
    {
     "img": "img/art/064.jpg",
     "title": "The Devouring Mothers",
     "artist": "Niki de Saint Phalle",
     "date": "1972",
     "mvt": "Nouveau Réalisme",
     "tech": "Sculptures peintes (polyester)",
     "about": "Des mères monstrueuses et grotesques. Niki de Saint Phalle montre l'envers de la figure maternelle, loin des Nanas joyeuses."
    },
    {
     "img": "img/art/065.jpg",
     "title": "The Devouring Mothers",
     "artist": "Niki de Saint Phalle",
     "date": "1972",
     "mvt": "Nouveau Réalisme",
     "tech": "Sculptures peintes (polyester)",
     "about": "Des mères monstrueuses et grotesques. Niki de Saint Phalle montre l'envers de la figure maternelle, loin des Nanas joyeuses."
    },
    {
     "img": "img/art/066.jpg",
     "title": "Méta-Matic n° 17",
     "artist": "Jean Tinguely",
     "date": "1959",
     "mvt": "Nouveau Réalisme",
     "mvtFull": "Nouveau Réalisme / art cinétique",
     "tech": "Machine : métal, moteur",
     "about": "Une machine qui dessine toute seule quand on la met en marche : Tinguely se moque de la peinture abstraite et de l'artiste génie."
    },
    {
     "img": "img/art/067.jpg",
     "title": "Fontaine Stravinsky",
     "artist": "Niki de Saint Phalle et Jean Tinguely",
     "date": "1983",
     "mvt": "Nouveau Réalisme",
     "mvtFull": "Art public / Nouveau Réalisme",
     "tech": "Sculptures mobiles en métal et polyester peint",
     "about": "Seize sculptures dans un bassin à côté du Centre Pompidou, inspirées des œuvres de Stravinsky : machines noires de Tinguely et formes colorées de Saint Phalle."
    },
    {
     "img": "img/art/068.jpg",
     "title": "Chopin's Waterloo",
     "artist": "Arman",
     "date": "1962",
     "mvt": "Nouveau Réalisme",
     "mvtFull": "Nouveau Réalisme / accumulation",
     "tech": "Piano détruit, fragments montés sur panneau",
     "about": "Une « Colère » : Arman casse un piano et fixe les morceaux. La destruction devient une façon de créer."
    },
    {
     "img": "img/art/069.jpg",
     "title": "Pirodactyl au-dessus de New York",
     "artist": "Niki de Saint Phalle",
     "date": "1962",
     "mvt": "Nouveau Réalisme",
     "tech": "Relief : plâtre, objets, peinture",
     "about": "Un « Tir » : sous le plâtre sont cachées des poches de peinture ; l'artiste tire à la carabine et les couleurs coulent."
    },
    {
     "img": "img/art/070.jpg",
     "title": "Tir, séance du 26 juin 1961",
     "artist": "Niki de Saint Phalle",
     "date": "1961",
     "mvt": "Nouveau Réalisme",
     "tech": "Relief : plâtre, poches de peinture, impacts de balles",
     "about": "Lors des séances de Tirs, Niki de Saint Phalle ou le public tirent sur l'œuvre : la peinture devient une performance violente."
    },
    {
     "img": "img/art/071.jpg",
     "title": "Grand Tir / Shooting Painting",
     "artist": "Niki de Saint Phalle",
     "date": "1961",
     "mvt": "Nouveau Réalisme",
     "tech": "Relief : plâtre, poches de peinture",
     "about": "Les « Tirs » : la peinture jaillit quand la balle crève les poches. Une façon de tirer sur la peinture, la société, les hommes."
    },
    {
     "img": "img/art/072.jpg",
     "title": "Accumulation de rasoirs électriques",
     "artist": "Arman",
     "date": "1969",
     "mvt": "Nouveau Réalisme",
     "mvtFull": "Nouveau Réalisme / accumulation",
     "tech": "Accumulation : objets dans une boîte",
     "about": "Arman accumule des objets identiques : la quantité fait voir la production en série."
    },
    {
     "img": "img/art/073.jpg",
     "title": "Home Sweet Home",
     "artist": "Arman",
     "date": "1959",
     "mvt": "Nouveau Réalisme",
     "mvtFull": "Nouveau Réalisme / accumulation",
     "tech": "Accumulation : masques à gaz dans une boîte",
     "about": "Des dizaines de masques à gaz entassés : le titre ironique rappelle la guerre et la peur."
    },
    {
     "img": "img/art/074.jpg",
     "title": "Swatchmania",
     "artist": "Arman",
     "date": "1992",
     "mvt": "Nouveau Réalisme",
     "mvtFull": "Nouveau Réalisme / accumulation",
     "tech": "Accumulation : montres Swatch",
     "about": "Des montres de la même marque accumulées : la consommation de masse comme matériau."
    },
    {
     "img": "img/art/075.jpg",
     "title": "Chupachups",
     "artist": "Arman",
     "date": "1965",
     "mvt": "Nouveau Réalisme",
     "mvtFull": "Nouveau Réalisme / accumulation",
     "tech": "Accumulation : sucettes",
     "about": "Des sucettes Chupa Chups accumulées : un produit de consommation devient l'œuvre."
    },
    {
     "img": "img/art/076.jpg",
     "title": "Premier Portrait-Robot d'Yves Klein, le Monochrome",
     "artist": "Arman",
     "date": "1960",
     "mvt": "Nouveau Réalisme",
     "tech": "Accumulation : objets personnels dans une boîte",
     "about": "Arman fait le portrait de Klein avec ses objets personnels et ses déchets : on se définit par ce qu'on possède et jette."
    },
    {
     "img": "img/art/077.jpg",
     "title": "Poubelle des Halles",
     "artist": "Arman",
     "date": "1961",
     "mvt": "Nouveau Réalisme",
     "mvtFull": "Nouveau Réalisme / accumulation",
     "tech": "« Poubelle » : déchets dans une boîte en plexiglas",
     "about": "Arman présente le contenu de poubelles comme une œuvre : les restes de la société de consommation."
    },
    {
     "img": "img/art/078.jpg",
     "title": "Performance des Anthropométries",
     "artist": "Yves Klein",
     "date": "1960",
     "mvt": "Nouveau Réalisme",
     "mvtFull": "Nouveau Réalisme / performance",
     "tech": "Performance (9 mars 1960, Paris)",
     "about": "Devant un public en tenue de soirée, des modèles nues enduites de bleu IKB s'impriment sur la toile, pendant qu'un orchestre joue la Symphonie Monoton-Silence."
    },
    {
     "img": "img/art/079.jpg",
     "title": "Anthropométrie de l'époque bleue",
     "artist": "Yves Klein",
     "date": "1960",
     "mvt": "Nouveau Réalisme",
     "mvtFull": "Nouveau Réalisme / performance",
     "tech": "Pigment bleu IKB et résine sur papier marouflé sur toile",
     "about": "Le corps des modèles sert de « pinceau vivant ». Klein dirige sans toucher la toile."
    },
    {
     "img": "img/art/080.jpg",
     "title": "Anthropométrie sans titre (ANT 84)",
     "artist": "Yves Klein",
     "date": "1960",
     "mvt": "Nouveau Réalisme",
     "mvtFull": "Nouveau Réalisme / performance",
     "tech": "Pigment bleu IKB et résine sur papier",
     "about": "Empreintes de corps féminins en bleu IKB, la couleur brevetée par Klein."
    },
    {
     "img": "img/art/081.jpg",
     "title": "Mountains and Sea",
     "artist": "Helen Frankenthaler",
     "date": "1952",
     "mvt": "Expressionnisme abstrait",
     "mvtFull": "Expressionnisme abstrait / Color Field Painting",
     "tech": "Huile et fusain sur toile non apprêtée",
     "about": "Frankenthaler verse de la peinture diluée sur la toile brute posée au sol : la couleur imbibe la toile (soak-stain). Une étape vers la Color Field Painting."
    },
    {
     "img": "img/art/082.jpg",
     "title": "Blue, Green and Brown",
     "artist": "Mark Rothko",
     "date": "1952",
     "mvt": "Expressionnisme abstrait",
     "mvtFull": "Expressionnisme abstrait / Color Field Painting",
     "tech": "Huile sur toile",
     "about": "De grands rectangles de couleur aux bords flous : Rothko veut une expérience presque méditative face à la couleur."
    },
    {
     "img": "img/art/083.jpg",
     "title": "Déclaration constitutive du Nouveau Réalisme",
     "artist": "Les Nouveaux Réalistes",
     "members": [
      "Arman",
      "François Dufrêne",
      "Raymond Hains",
      "Yves Klein",
      "Martial Raysse",
      "Pierre Restany",
      "Daniel Spoerri",
      "Jean Tinguely",
      "Jacques Villeglé"
     ],
     "date": "1960",
     "mvt": "Nouveau Réalisme",
     "tech": "Texte manuscrit signé (27 octobre 1960)",
     "about": "Signée chez Yves Klein, rédigée par le critique Pierre Restany : « Nouveau Réalisme = nouvelles approches perceptives du réel »."
    },
    {
     "img": "img/art/084.jpg",
     "title": "Panneau des mains de la grotte de Gua Tewet (Bornéo)",
     "artist": "Artistes préhistoriques (anonymes)",
     "date": "Préhistoire",
     "mvt": "Art préhistorique",
     "tech": "Mains négatives : pigment soufflé autour de la main (pochoir)",
     "about": "Parmi les plus anciennes images humaines connues : la main posée sur la paroi sert de pochoir."
    },
    {
     "img": "img/art/085.jpg",
     "title": "Shattered Color",
     "artist": "Lee Krasner",
     "date": "1947",
     "mvt": "Expressionnisme abstrait",
     "tech": "Huile sur toile",
     "about": "Lee Krasner, figure de l'expressionnisme abstrait (et épouse de Pollock), couvre toute la toile d'un réseau de couleurs."
    },
    {
     "img": "img/art/086.jpg",
     "title": "Tilt",
     "artist": "Joan Mitchell",
     "date": "1957",
     "mvt": "Expressionnisme abstrait",
     "tech": "Huile sur toile",
     "about": "Joan Mitchell peint par grands gestes énergiques : une peinture abstraite liée au paysage et aux émotions."
    }
   ]
  },
  {
   "key": "dada",
   "label": "Futurisme, Duchamp et Dada",
   "emoji": "🚲",
   "concepts": [],
   "qcm": [],
   "vf": [],
   "works": [
    {
     "img": "img/art/087.jpg",
     "title": "Belle Haleine, Eau de Voilette",
     "artist": "Marcel Duchamp et Man Ray",
     "credit": "Marcel Duchamp (Rrose Sélavy) et Man Ray",
     "date": "1920-1921",
     "mvt": "Dada",
     "tech": "Ready-made rectifié : flacon de parfum, étiquette",
     "about": "Un vrai flacon de parfum dont l'étiquette montre Duchamp travesti en Rrose Sélavy, photographié par Man Ray. Jeu de mots sur « Belle Hélène, eau de toilette »."
    },
    {
     "img": "img/art/088.jpg",
     "title": "Dynamisme d'un chien en laisse",
     "artist": "Giacomo Balla",
     "date": "1912",
     "mvt": "Futurisme",
     "tech": "Huile sur toile",
     "about": "Les pattes du chien, la laisse et les pieds de la maîtresse sont démultipliés : Balla peint la vitesse comme une chronophotographie."
    },
    {
     "img": "img/art/089.jpg",
     "title": "Vol d'une hirondelle",
     "artist": "Giacomo Balla",
     "date": "1913",
     "mvt": "Futurisme",
     "tech": "Peinture",
     "about": "Les positions successives des ailes se superposent : le mouvement plutôt que l'oiseau."
    },
    {
     "img": "img/art/090.jpg",
     "title": "Les funérailles de l'anarchiste Galli",
     "artist": "Carlo Carrà",
     "date": "1910",
     "mvt": "Futurisme",
     "tech": "Huile sur toile",
     "about": "Une scène de bagarre entre anarchistes et police : lignes de force, foule, violence et énergie, thèmes chers aux futuristes."
    },
    {
     "img": "img/art/091.jpg",
     "title": "Train blindé en action",
     "artist": "Gino Severini",
     "date": "1915",
     "mvt": "Futurisme",
     "tech": "Huile sur toile",
     "about": "Des soldats tirent depuis un train blindé : les futuristes glorifient la machine, la vitesse et la guerre."
    },
    {
     "img": "img/art/092.jpg",
     "title": "Rrose Sélavy, le double féminin de Marcel Duchamp",
     "artist": "Marcel Duchamp et Man Ray",
     "mvt": "Dada",
     "mvtFull": "Dada / performance et photographie",
     "date": "1920",
     "tech": "Photographie (Man Ray)",
     "about": "Duchamp se photographie en femme : Rrose Sélavy, « Éros, c'est la vie ». Il signe des œuvres sous ce nom."
    },
    {
     "img": "img/art/093.jpg",
     "title": "Fresh Widow",
     "artist": "Marcel Duchamp",
     "credit": "Marcel Duchamp (sous le nom de Rrose Sélavy)",
     "date": "1920/1964",
     "mvt": "Dada",
     "mvtFull": "Ready-made / Dada",
     "tech": "Ready-made : maquette de porte-fenêtre, vitres couvertes de cuir noir",
     "about": "Jeu de mots sur « French window » : on ne voit rien à travers. Une fenêtre qui refuse la vue, et donc la peinture comme « fenêtre sur le monde »."
    },
    {
     "img": "img/art/094.jpg",
     "title": "Why Not Sneeze Rose Sélavy?",
     "artist": "Marcel Duchamp",
     "date": "1921",
     "mvt": "Dada",
     "mvtFull": "Ready-made assisté / Dada",
     "tech": "Ready-made assisté : cage, cubes de marbre, thermomètre, os de seiche",
     "about": "Les « sucres » sont en marbre : la cage est bien plus lourde que prévu. Duchamp trompe le regard et l'attente."
    },
    {
     "img": "img/art/095.jpg",
     "title": "Fontaine (Fountain)",
     "artist": "Marcel Duchamp",
     "date": "1917",
     "mvt": "Dada",
     "mvtFull": "Ready-made réciproque / Dada",
     "credit": "Marcel Duchamp (parfois attribuée à Elsa von Freytag-Loringhoven)",
     "tech": "Ready-made : urinoir en porcelaine signé « R. Mutt »",
     "about": "Envoyée en 1917 à une exposition sans jury, elle est refusée. C'est le choix de l'artiste qui fait l'œuvre : un tournant de l'art du XXe siècle."
    },
    {
     "img": "img/art/096.jpg",
     "title": "Le Grand Verre (La Mariée mise à nu par ses célibataires, même)",
     "artist": "Marcel Duchamp",
     "date": "1915-1923",
     "mvt": "Avant-garde",
     "mvtFull": "Avant-garde / prémices de l'art conceptuel",
     "tech": "Huile, vernis, feuille et fil de plomb, poussière, entre deux plaques de verre",
     "about": "Œuvre complexe sur le désir (la Mariée en haut, les célibataires en bas). Le verre s'est fissuré pendant un transport ; Duchamp a gardé les fissures."
    },
    {
     "img": "img/art/097.jpg",
     "title": "La Boîte verte",
     "artist": "Marcel Duchamp",
     "date": "1934",
     "mvt": "Avant-garde",
     "mvtFull": "Avant-garde / art conceptuel",
     "tech": "Boîte contenant 94 notes et documents en fac-similé",
     "about": "Les notes de Duchamp pour comprendre le Grand Verre : l'idée et le texte font partie de l'œuvre, d'où le lien avec l'art conceptuel."
    },
    {
     "img": "img/art/098.jpg",
     "title": "Chronophotographies (saut et marche)",
     "artist": "Étienne-Jules Marey",
     "date": "1886",
     "mvt": "Pré-cinéma (chronophotographie)",
     "mvtFull": "Pré-cinéma / Chronophotographie",
     "tech": "Chronophotographie (plusieurs images sur une seule plaque)",
     "about": "Marey, physiologiste, décompose le mouvement en images successives. Ces études inspireront le cinéma et les futuristes."
    },
    {
     "img": "img/art/099.jpg",
     "title": "Homme segment / course d'un dompteur de lion",
     "artist": "Étienne-Jules Marey",
     "date": "1886",
     "mvt": "Pré-cinéma (chronophotographie)",
     "mvtFull": "Pré-cinéma / Chronophotographie",
     "tech": "Chronophotographie",
     "about": "L'homme porte une combinaison noire avec des bandes blanches : seules les lignes du corps apparaissent, pour analyser la course."
    },
    {
     "img": "img/art/100.jpg",
     "title": "Cheval au galop",
     "artist": "Eadweard Muybridge",
     "mvt": "Pré-cinéma (chronophotographie)",
     "mvtFull": "Pré-cinéma / Chronophotographie",
     "date": "1887",
     "tech": "Série de photographies (appareils déclenchés successivement)",
     "about": "Muybridge prouve qu'au galop, le cheval a un moment les quatre pattes en l'air. Une étape vers le cinéma."
    },
    {
     "img": "img/art/101.jpg",
     "title": "Roue de bicyclette (sur un tabouret)",
     "artist": "Marcel Duchamp",
     "date": "1913",
     "mvt": "Dada",
     "mvtFull": "Ready-made assisté (aidé) / Dada",
     "tech": "Ready-made assisté : roue de vélo fixée sur un tabouret",
     "about": "Considérée comme le premier ready-made : Duchamp assemble deux objets tout faits. « Assisté » car il les a combinés."
    },
    {
     "img": "img/art/102.jpg",
     "title": "L.H.O.O.Q. (La Joconde)",
     "artist": "Marcel Duchamp",
     "date": "1919 (réplique 1964)",
     "mvt": "Dada",
     "mvtFull": "Dada / ready-made rectifié",
     "tech": "Ready-made rectifié : carte postale de la Joconde, crayon",
     "about": "Duchamp ajoute moustache et barbiche à la Joconde. Lues à voix haute, les lettres font une phrase grivoise : on se moque du chef-d'œuvre."
    },
    {
     "img": "img/art/105.jpg",
     "title": "Nu descendant l'escalier n° 2",
     "artist": "Marcel Duchamp",
     "date": "1912",
     "mvt": "Avant-garde",
     "mvtFull": "Avant-garde / synthèse cubisme-futurisme",
     "tech": "Huile sur toile",
     "about": "Un corps décomposé en plans (cubisme) et en mouvement (futurisme). Refusé au Salon des Indépendants en 1912, il fait scandale à l'Armory Show de New York en 1913."
    },
    {
     "img": "img/art/122.jpg",
     "title": "Mes sentences domestiques",
     "artist": "Hannah Höch",
     "date": "1922",
     "mvt": "Dada",
     "mvtFull": "Dada (collage / photomontage)",
     "tech": "Collage et photomontage",
     "about": "Hannah Höch découpe des images de presse et de textes pour critiquer la place des femmes et la société allemande."
    },
    {
     "img": "img/art/127.jpg",
     "title": "Tapisserie Dada",
     "artist": "Sophie Taeuber-Arp",
     "date": "1916",
     "mvt": "Dada",
     "tech": "Tapisserie, laine",
     "about": "Sophie Taeuber-Arp utilise les arts textiles, jugés « mineurs », pour créer des compositions abstraites."
    },
    {
     "img": "img/art/128.jpg",
     "title": "Da Dandy",
     "artist": "Hannah Höch",
     "date": "1919",
     "mvt": "Dada",
     "mvtFull": "Dada (photomontage)",
     "tech": "Photomontage",
     "about": "Des visages et morceaux de corps féminins découpés dans des magazines forment une silhouette : Höch critique l'image de la « femme nouvelle » dans les médias."
    },
    {
     "img": "img/art/129.jpg",
     "title": "Tête mécanique (L'Esprit de notre temps)",
     "artist": "Raoul Hausmann",
     "date": "1920",
     "mvt": "Dada",
     "tech": "Assemblage : tête de mannequin en bois et objets",
     "about": "Hausmann fixe sur une tête de coiffeur un mètre ruban, un portefeuille, une règle… L'homme moderne n'a que des mesures dans la tête."
    },
    {
     "img": "img/art/131.jpg",
     "title": "Tête Dada",
     "artist": "Sophie Taeuber-Arp",
     "date": "1919",
     "mvt": "Dada",
     "tech": "Bois tourné et peint",
     "about": "Une tête-sculpture abstraite, comme un objet de marionnette : Taeuber-Arp mêle art, artisanat et jeu."
    },
    {
     "img": "img/art/132.jpg",
     "title": "Composition ovale avec motifs abstraits",
     "artist": "Sophie Taeuber-Arp",
     "date": "1922",
     "mvt": "Dada",
     "mvtFull": "Dada / abstraction géométrique",
     "tech": "Peinture",
     "about": "Formes géométriques et couleurs vives : Taeuber-Arp est une pionnière de l'abstraction."
    },
    {
     "img": "img/art/133.jpg",
     "title": "Composition Dada",
     "artist": "Sophie Taeuber-Arp",
     "date": "1920",
     "mvt": "Dada",
     "tech": "Peinture",
     "about": "Compositions de formes géométriques simples : Dada à Zurich mêle abstraction, arts appliqués et performance."
    },
    {
     "title": "Tzara par Janco",
     "artist": "Marcel Janco",
     "mvt": "Dada",
     "date": "1919",
     "tech": "Portrait (Marcel Janco)",
     "about": "Marcel Janco, Roumain comme Tristan Tzara, participe aux soirées du Cabaret Voltaire à Zurich et fabrique masques et portraits du groupe."
    },
    {
     "title": "Deux poupées Dada",
     "artist": "Hannah Höch",
     "mvt": "Dada",
     "date": "1920",
     "tech": "Poupées en tissu",
     "about": "Hannah Höch fabrique des poupées : le jouet devient objet d'art et critique de la place des femmes."
    },
    {
     "title": "La Fortune danseuse",
     "artist": "Serge Charchoune",
     "mvt": "Dada",
     "date": "1922",
     "tech": "Peinture",
     "about": "Serge Charchoune, peintre russe installé à Paris, participe à Dada avec des œuvres abstraites et musicales."
    }
   ]
  },
  {
   "key": "surr",
   "label": "Surréalisme et photographie",
   "emoji": "🦞",
   "concepts": [],
   "qcm": [],
   "vf": [],
   "works": [
    {
     "img": "img/art/103.jpg",
     "title": "Árbol de la Esperanza (Arbre de l'espoir)",
     "artist": "Frida Kahlo",
     "date": "1946",
     "mvt": "Surréalisme",
     "mvtFull": "Peinture rattachée au cours sur les femmes et le surréalisme",
     "tech": "Huile sur masonite",
     "about": "Double autoportrait : une Frida couchée après une opération du dos, l'autre assise tenant un corset et un drapeau « Arbre de l'espoir, tiens bon »."
    },
    {
     "img": "img/art/104.jpg",
     "title": "Autoportrait avec un petit singe",
     "artist": "Frida Kahlo",
     "date": "1945",
     "mvt": "Surréalisme",
     "mvtFull": "Peinture rattachée au cours sur les femmes et le surréalisme",
     "tech": "Huile sur masonite",
     "about": "Frida Kahlo se peint souvent avec ses animaux : un autoportrait frontal, symbolique, sur son identité et sa culture mexicaine."
    },
    {
     "img": "img/art/106.jpg",
     "title": "Self Portrait as Elle in Barbe Bleue",
     "artist": "Claude Cahun",
     "date": "1929",
     "mvt": "Surréalisme",
     "mvtFull": "Surréalisme / photographie",
     "tech": "Photographie (autoportrait)",
     "about": "Cahun se met en scène dans des rôles et costumes : l'identité et le genre deviennent des masques qu'on peut changer."
    },
    {
     "img": "img/art/107.jpg",
     "title": "Self Portrait (Reflected in Mirror)",
     "artist": "Claude Cahun",
     "date": "vers 1928",
     "mvt": "Surréalisme",
     "mvtFull": "Surréalisme / photographie",
     "tech": "Photographie (autoportrait)",
     "about": "Cheveux courts, veste à carreaux, reflet dans un miroir : Cahun brouille masculin et féminin, le soi et son image."
    },
    {
     "img": "img/art/108.jpg",
     "title": "Leonor Fini, Saint-Martin d'Ardèche",
     "artist": "Lee Miller",
     "date": "1939",
     "mvt": "Surréalisme",
     "mvtFull": "Photographie surréaliste",
     "tech": "Photographie",
     "about": "Lee Miller photographie son amie peintre Leonor Fini : un portrait au cœur du cercle surréaliste."
    },
    {
     "img": "img/art/109.jpg",
     "title": "Enroulement du silence",
     "artist": "Leonor Fini",
     "date": "1955",
     "mvt": "Surréalisme",
     "tech": "Huile sur toile",
     "about": "Leonor Fini peint des figures féminines puissantes et mystérieuses : le rêve, l'étrange, le corps."
    },
    {
     "img": "img/art/110.jpg",
     "title": "Vampiros vegetarianos",
     "artist": "Remedios Varo",
     "date": "1962",
     "mvt": "Surréalisme",
     "tech": "Huile sur masonite",
     "about": "Des créatures vampires boivent le jus de tomates avec des pailles : Remedios Varo mêle humour, rêve et étrangeté."
    },
    {
     "img": "img/art/111.jpg",
     "title": "Je me suis lavée de la boue de Dachau dans la baignoire d'Hitler",
     "artist": "Lee Miller",
     "date": "30 avril 1945",
     "mvt": "Surréalisme",
     "mvtFull": "Photographie surréaliste / documentaire de guerre",
     "credit": "Lee Miller (photographiée dans l'appartement d'Hitler par David E. Scherman)",
     "tech": "Photographie (prise par David E. Scherman, mise en scène par Lee Miller)",
     "about": "Après avoir photographié le camp de Dachau, Lee Miller pose dans la baignoire d'Hitler à Munich, ses bottes boueuses sur le tapis de bain et un portrait d'Hitler sur le rebord."
    },
    {
     "img": "img/art/112.jpg",
     "title": "Sans titre (Main-coquillage)",
     "artist": "Dora Maar",
     "date": "1934",
     "mvt": "Surréalisme",
     "mvtFull": "Surréalisme / photographie",
     "tech": "Photomontage",
     "about": "Une main sort d'un coquillage sur un fond de ciel et de sable : Dora Maar crée une image de rêve, typiquement surréaliste."
    },
    {
     "img": "img/art/113.jpg",
     "title": "Green Tea (La Dame ovale)",
     "artist": "Leonora Carrington",
     "date": "1942",
     "mvt": "Surréalisme",
     "tech": "Huile sur toile",
     "about": "Leonora Carrington peint un monde de figures étranges, entre mythes, animaux et magie."
    },
    {
     "img": "img/art/114.jpg",
     "title": "Self Portrait with Sphinxes, Vogue Studio, London",
     "artist": "Lee Miller",
     "date": "1940",
     "mvt": "Surréalisme",
     "mvtFull": "Photographie surréaliste",
     "tech": "Photographie",
     "about": "Lee Miller, photographe de mode pour Vogue, se met en scène avec des têtes de sphinx : mode et surréalisme se croisent."
    },
    {
     "img": "img/art/115.jpg",
     "title": "Max Ernst et Dorothea Tanning dans le désert de l'Arizona",
     "artist": "Lee Miller",
     "date": "1946",
     "mvt": "Surréalisme",
     "mvtFull": "Photographie surréaliste",
     "tech": "Photographie",
     "about": "Le couple de peintres surréalistes photographié chez eux, à Sedona : le paysage désertique devient décor surréaliste."
    },
    {
     "img": "img/art/116.jpg",
     "title": "David E. Scherman, Dressed for War",
     "artist": "Lee Miller",
     "date": "1942",
     "mvt": "Surréalisme",
     "mvtFull": "Photographie surréaliste / documentaire de guerre",
     "tech": "Photographie",
     "about": "Portrait du photographe de Life, compagnon de reportage de Lee Miller pendant la guerre."
    },
    {
     "img": "img/art/117.jpg",
     "title": "Portrait of Space, Nr Siwa, Egypt",
     "artist": "Lee Miller",
     "date": "1937",
     "mvt": "Surréalisme",
     "mvtFull": "Photographie surréaliste",
     "tech": "Photographie",
     "about": "Vue du désert à travers une moustiquaire déchirée : un cadre dans le cadre. Magritte acheta cette photo, qui l'aurait inspiré."
    },
    {
     "img": "img/art/118.jpg",
     "title": "Baudelaire. Génie d'amour - Flamme",
     "artist": "Jacqueline Lamba",
     "date": "1941",
     "mvt": "Surréalisme",
     "tech": "Peinture",
     "about": "Jacqueline Lamba, peintre surréaliste (et épouse de Breton), rend hommage au poète Baudelaire."
    },
    {
     "img": "img/art/119.jpg",
     "title": "Le Déjeuner en fourrure",
     "artist": "Meret Oppenheim",
     "date": "1936",
     "mvt": "Surréalisme",
     "mvtFull": "Objet surréaliste",
     "tech": "Objet : tasse, soucoupe, cuillère recouvertes de fourrure",
     "about": "Un objet utile devient impossible à utiliser et troublant au toucher. Acheté par le MoMA dès 1936, c'est l'objet surréaliste le plus célèbre."
    },
    {
     "img": "img/art/120.jpg",
     "title": "Gants en fourrure",
     "artist": "Meret Oppenheim",
     "date": "1936/1984",
     "mvt": "Surréalisme",
     "mvtFull": "Objet surréaliste",
     "tech": "Objet : gants en fourrure, doigts sculptés",
     "about": "Des gants en fourrure d'où dépassent des doigts aux ongles vernis : un objet entre la mode et le corps."
    },
    {
     "img": "img/art/121.jpg",
     "title": "Rayogrammes",
     "artist": "Man Ray et Lee Miller",
     "credit": "Man Ray (et probablement Lee Miller)",
     "date": "1922",
     "mvt": "Surréalisme",
     "mvtFull": "Surréalisme / photographie",
     "tech": "Rayogramme : objets posés sur papier photosensible, sans appareil",
     "about": "Man Ray pose des objets directement sur le papier et l'expose à la lumière : des silhouettes fantomatiques. Une photographie sans appareil."
    },
    {
     "img": "img/art/123.jpg",
     "title": "Cadavre exquis",
     "artist": "André Breton, Jacques Hérold, Wifredo Lam",
     "date": "1940",
     "mvt": "Surréalisme",
     "tech": "Dessin collectif",
     "about": "Jeu surréaliste : chacun dessine une partie sur une feuille pliée sans voir ce qu'ont fait les autres. Le hasard et l'inconscient créent l'image."
    },
    {
     "img": "img/art/124.jpg",
     "title": "Cadavre exquis",
     "artist": "Yves Tanguy, Man Ray, Max Morise, Joan Miró",
     "mvt": "Surréalisme",
     "tech": "Dessin collectif",
     "about": "Jeu surréaliste : chacun dessine une partie sur une feuille pliée sans voir ce qu'ont fait les autres. Le hasard et l'inconscient créent l'image."
    },
    {
     "img": "img/art/125.jpg",
     "title": "Cadavre exquis",
     "artist": "Jacqueline Lamba, André Breton, Yves Tanguy",
     "date": "1938",
     "mvt": "Surréalisme",
     "tech": "Dessin collectif",
     "about": "Jeu surréaliste : chacun dessine une partie sur une feuille pliée sans voir ce qu'ont fait les autres. Le hasard et l'inconscient créent l'image."
    },
    {
     "img": "img/art/126.jpg",
     "title": "Cadavre exquis",
     "artist": "René Magritte, Louis Scutenaire, Irène Hamoir, Paul Nougé",
     "date": "1934",
     "mvt": "Surréalisme",
     "tech": "Dessin collectif",
     "about": "Jeu surréaliste : chacun dessine une partie sur une feuille pliée sans voir ce qu'ont fait les autres. Le hasard et l'inconscient créent l'image."
    },
    {
     "title": "I Am in Training, Don't Kiss Me",
     "artist": "Claude Cahun et Marcel Moore",
     "mvt": "Surréalisme",
     "date": "vers 1927",
     "mvtFull": "Surréalisme / photographie",
     "tech": "Photographie (avec Marcel Moore)",
     "about": "Cahun pose en haltérophile, maquillée, avec des cœurs sur la tenue : elle se moque des codes masculins et féminins."
    },
    {
     "title": "Objet à fonctionnement symbolique",
     "artist": "Valentine Hugo",
     "mvt": "Surréalisme",
     "date": "1931",
     "mvtFull": "Objet surréaliste",
     "tech": "Objet surréaliste",
     "about": "Les surréalistes créent des objets à partir du rêve et du désir. Valentine Hugo en fait un pour l'enquête de Breton et Dalí sur ces objets."
    },
    {
     "title": "Étude de publicité (Pétrole Hahn)",
     "artist": "Dora Maar",
     "mvt": "Surréalisme",
     "date": "1934-1935",
     "mvtFull": "Surréalisme / photographie publicitaire",
     "tech": "Photomontage publicitaire",
     "about": "Pour une lotion capillaire, Dora Maar montre une bouteille d'où s'écoulent des cheveux : la publicité devient image surréaliste."
    },
    {
     "title": "Érotique voilée (série)",
     "artist": "Man Ray (avec Meret Oppenheim)",
     "mvt": "Surréalisme",
     "mvtFull": "Surréalisme / photographie",
     "tech": "Photographie",
     "about": "Man Ray photographie Meret Oppenheim nue à côté d'une presse à imprimer, la main tachée d'encre : le corps et la machine."
    },
    {
     "title": "Photographie surréaliste (poupée de chiffon et tête de pharaon)",
     "artist": "Ida Kar",
     "mvt": "Surréalisme égyptien (Art et Liberté)",
     "date": "1936",
     "tech": "Photographie",
     "about": "Ida Kar, photographe arménienne passée par Le Caire, assemble une poupée et une tête pharaonique : l'Égypte antique dans le surréalisme."
    },
    {
     "title": "Sans titre (huile sur toile, 1939)",
     "artist": "Ramsès Younane",
     "mvt": "Surréalisme égyptien (Art et Liberté)",
     "date": "1939",
     "tech": "Huile sur toile",
     "about": "Ramsès Younane, théoricien et peintre du groupe Art et Liberté au Caire, peint des corps fragmentés et inquiétants."
    },
    {
     "title": "Tarqab (Expectation)",
     "artist": "Inji Efflatoun",
     "mvt": "Surréalisme égyptien (Art et Liberté)",
     "date": "vers 1940",
     "tech": "Encre sur papier",
     "about": "Inji Efflatoun, très jeune membre d'Art et Liberté, dessine des figures dans un paysage de rêve et d'attente."
    },
    {
     "title": "Untitled (Underwater Skeleton)",
     "artist": "Amy Nimr",
     "mvt": "Surréalisme égyptien (Art et Liberté)",
     "date": "1943",
     "tech": "Gouache sur bois",
     "about": "Amy Nimr peint des squelettes sous l'eau après la mort de son fils : le rêve et le deuil."
    },
    {
     "title": "Donshway",
     "artist": "Inji Efflatoun",
     "mvt": "Surréalisme égyptien (Art et Liberté)",
     "date": "1958",
     "tech": "Huile sur bois",
     "about": "Efflatoun évoque l'affaire de Denshawai (1906), où des villageois égyptiens furent condamnés par les Britanniques. Son art devient engagé et social."
    },
    {
     "title": "La Coquille et le Clergyman",
     "artist": "Germaine Dulac (scénario d'Antonin Artaud)",
     "mvt": "Cinéma surréaliste",
     "date": "1927",
     "mvtFull": "Cinéma surréaliste (premier film surréaliste)",
     "tech": "Film muet",
     "about": "Réalisé par Germaine Dulac sur un scénario d'Antonin Artaud : un prêtre poursuivi par ses désirs. Souvent considéré comme le premier film surréaliste."
    },
    {
     "title": "Un chien andalou",
     "artist": "Luis Buñuel et Salvador Dalí",
     "mvt": "Cinéma surréaliste",
     "date": "1929",
     "tech": "Film muet (16 min)",
     "about": "Un œil tranché au rasoir dès l'ouverture : Buñuel et Dalí enchaînent des images de rêve sans logique narrative."
    }
   ]
  }
 ],
 "mvtNear": {
  "Avant-garde": [
   "Dada",
   "Futurisme",
   "Art conceptuel"
  ],
  "Dada": [
   "Avant-garde"
  ],
  "Futurisme": [
   "Avant-garde"
  ],
  "Art conceptuel": [
   "Fluxus",
   "Avant-garde"
  ],
  "Fluxus": [
   "Art conceptuel",
   "Art vidéo"
  ],
  "Art vidéo": [
   "Fluxus",
   "Art contemporain (installation)"
  ],
  "Art contemporain (installation)": [
   "Art vidéo",
   "Land Art",
   "Hyperréalisme"
  ],
  "Land Art": [
   "Art contemporain (installation)"
  ],
  "Hyperréalisme": [
   "Art contemporain (installation)"
  ],
  "Surréalisme": [
   "Surréalisme égyptien (Art et Liberté)",
   "Cinéma surréaliste"
  ],
  "Surréalisme égyptien (Art et Liberté)": [
   "Surréalisme"
  ],
  "Cinéma surréaliste": [
   "Surréalisme"
  ]
 },
 "mvtDefs": {
  "Pré-cinéma (chronophotographie)": "Fin du XIXe siècle : techniques photographiques qui décomposent le mouvement en images successives (Marey, Muybridge). Elles préparent le cinéma et inspirent les peintres.",
  "Futurisme": "Mouvement italien lancé en 1909 par le manifeste de Marinetti. Il célèbre la vitesse, la machine, la ville moderne et l'énergie, et rejette le passé.",
  "Avant-garde": "Artistes du début du XXe siècle qui rompent avec la tradition et inventent de nouvelles formes (cubisme, futurisme, Duchamp…).",
  "Dada": "Mouvement né à Zurich en 1916 (Cabaret Voltaire), en pleine guerre. Anti-art, provocation, hasard, humour, collage, photomontage, ready-made : on refuse les valeurs de la société et de l'art établi.",
  "Surréalisme": "Mouvement fondé par André Breton (Manifeste, 1924). Il explore le rêve, l'inconscient, le désir et le hasard (écriture automatique, cadavre exquis, objets surréalistes, photographie).",
  "Surréalisme égyptien (Art et Liberté)": "Groupe fondé au Caire en 1938-1939 (manifeste « Vive l'art dégénéré »). Il défend la liberté de l'art contre le fascisme et met le surréalisme au service de la critique sociale.",
  "Cinéma surréaliste": "Films des années 1920 qui appliquent les idées surréalistes au cinéma : images de rêve, désir, absence de logique narrative.",
  "Expressionnisme abstrait": "Peinture abstraite américaine des années 1940-1950 (école de New York). Grand format, geste (action painting) ou grands champs de couleur (Color Field Painting).",
  "Nouveau Réalisme": "Groupe fondé à Paris en 1960 autour du critique Pierre Restany. Il s'approprie directement le réel : objets, déchets, affiches, accumulations, actions.",
  "Pop Art": "Né en Grande-Bretagne dans les années 1950 puis aux États-Unis. Il reprend les images de la culture populaire et de la consommation : publicité, BD, produits, stars.",
  "Art conceptuel": "À partir des années 1960 : l'idée compte plus que l'objet. L'œuvre peut être un texte, une instruction, une définition.",
  "Fluxus": "Réseau international d'artistes des années 1960 (Maciunas). Art et vie mêlés : performances, humour, jeux, objets simples, refus de l'art élitiste.",
  "Art vidéo": "Utilisation de la vidéo et de la télévision comme médium artistique, à partir des années 1960 (Nam June Paik, Bill Viola).",
  "Hyperréalisme": "Peinture ou sculpture qui imite la réalité avec une précision photographique, souvent jusqu'au trouble (Duane Hanson, Ron Mueck).",
  "Art contemporain (installation)": "Une installation occupe un espace que le spectateur parcourt ou entoure. Elle mêle objets, matériaux, sons, lumière : l'expérience vécue compte.",
  "Land Art": "À partir de la fin des années 1960 : œuvres faites avec la nature ou dans le paysage (terre, pierres, pollen…), souvent éphémères.",
  "Art préhistorique": "Les premières images humaines : peintures et gravures dans les grottes, mains négatives, animaux."
 }
};
});
