# Le cours est boring nan ? — mini-jeux entre potes

Jeux disponibles, en multijoueur temps réel (salons privés, pseudo sans compte) :
- **Tu préfères ?** — votes cachés puis révélés.
- **Qui de nous ?** — chacun écrit ses propositions, tout le monde désigne un joueur ; ceux qui votent avec la majorité gagnent 1 point. La personne désignée peut **contester** (dès 4 joueurs, sauf unanimité) : tribunal avec juge au hasard (vote ×5), procureur (a voté pour elle), avocat·e (n'a pas voté pour elle) et public (vote ×1). Acquittée : la majorité perd son point, l'accusé·e et l'avocat·e gagnent +1. Condamnée : le procureur gagne +1. Après un acquittement, l'hôte ou le juge peut lancer un nouveau vote (sans l'acquitté·e) : le nouveau coupable ne peut pas contester.
- **Mission Secrète** — chacun écrit un défi à faire pendant le cours ; tirage au sort (jamais le sien), validation par la moitié des joueurs, points selon la rapidité (10, 8, 6, 5, 4 puis 3) + 2 points par 🔥. Défis de secours dans `missions-defis.js`.
- **Le Mème** — une image (photo envoyée par un joueur, ou mème connu tiré de la liste publique d'Imgflip), chacun écrit sa légende, vote pour la plus drôle : 5, 3 et 1 points pour le podium. Les photos restent en mémoire du serveur, jamais sur disque.
- **Agents Secrets** — un capitaine fait deviner les mots de son équipe avec un seul indice (mot + nombre), gare à l'assassin. 3 modes : deux équipes (4 joueurs et plus), contre le fantôme (dès 2), duo croisé (à 2, deux cartes différentes). Mots dans `mots-codes.js`.
- **Conquête Express** — carte inventée de 48 territoires (19, 32 ou 48 selon la taille), avec un continent et des îles, qu'on déplace et zoome au doigt ou à la souris. Chaque manche, chacun gagne des pièces 🪙 et les dépense en secret : soldats, trébuchets (cassent forts et remparts), forts (défense doublée), remparts sur les frontières d'une région, ports et bateaux (10 troupes par bateau, seul moyen d'aller sur les îles). Avec un port, on peut ouvrir des routes commerciales (+3🪙 par manche chacun). Tout se résout en même temps, avec un peu de hasard. Réglages : taille de carte, minuteur, brouillard de guerre, espionnage. Pas de limite de manches : on joue jusqu'au dernier survivant. 2 à 6 joueurs. Carte dans `public/conquete-carte.js`.
- **Blackjack** — vraies règles de casino : sabot de 6 jeux remélangé à la carte de coupe, la banque tire jusqu'à 16 et reste sur tous les 17, blackjack payé 3 pour 2, double, séparation jusqu'à 4 mains, assurance 2 pour 1, la banque regarde sa carte cachée sur un as ou un 10. 1 000 € fictifs chacun, mises de 5 à 500 €, mains enchaînées sans manches, cartes distribuées avec animation.
- **Roulette** — vraie roulette européenne (un seul zéro) : 1 000 € de jetons fictifs chacun, toutes les mises du casino (plein, cheval, transversale, carré, sixain, douzaine, colonne, chances simples) avec les vrais gains et plafonds, « la partage » sur le zéro. Pas de manches : la roue tourne en boucle, avec une animation de roue et de bille. Le plus riche à la fin gagne.
- **Test de pureté** — des « As-tu déjà… ? » en oui/non (alcool, drogue, moral, hygiène, et sexe si l'hôte confirme que tout le monde est majeur). Score sur 100 par catégorie, moyenne finale, tableau du groupe et stats anonymes. Questions et poids modifiables dans `purete-questions.js`.
- **Orientation politique** — 30 affirmations (5 thèmes, autant de positions de gauche que de droite), réponses sur 5 niveaux. Barre de la gauche radicale à la droite radicale (7 paliers), détail par thème, position du groupe et duos. Affirmations dans `politique-questions.js` (30 autres en réserve).
- **Chat** — chat du groupe et messages privés entre joueurs (onglet par personne), avec pastille et notification quand un message arrive.
- **Mode test** — tape le code `DEBUG` pour créer un groupe perso avec 3 bots (Kévin, Jessica, Gérard) qui jouent tout seuls à tous les jeux. Tu peux quand même inviter des vrais joueurs dedans.
- **Réponses Anonymes** — chacun écrit ses questions en début de partie ; tout le monde y répond anonymement, vote pour la meilleure réponse, puis on découvre qui a écrit quoi (1 vote reçu = 1 point).
- **L'Imposteur** — tout le monde reçoit le même mot (personnalités sulfureuses, situations +18, humour noir) sauf l'imposteur qui en reçoit un proche ; indices à tour de rôle, vote, dernière chance pour l'imposteur. Paires de mots dans `imposteur-mots.js`.
- **Meilleure Réponse** — un juge pose une question, les autres répondent en secret ; il choisit la meilleure réponse anonyme, son auteur gagne 1 point.

L'hôte peut changer de jeu à tout moment sans réinviter personne, et « 🏁 Finir le jeu » affiche les résultats finaux de chaque jeu.

Aucune dépendance à installer : il faut juste **Node.js 18 ou plus récent** (https://nodejs.org → version « LTS »).

## Redirection d'une ancienne adresse
Sur un service Render qui doit renvoyer vers la nouvelle adresse, ajoute la variable d'environnement `REDIRECT_TO=https://nouvelle-adresse.onrender.com`.

## Lancer sur ton ordi

```bash
cd minijeux
node server.js
```

Le terminal affiche deux adresses :

- `http://localhost:3000` → pour toi, sur cet ordi
- `http://192.168.x.x:3000` → pour les potes **connectés au même Wi-Fi**

## Jouer avec des potes qui ne sont pas chez toi

### Option A — tunnel temporaire (le plus rapide, gratuit)
Pendant que `node server.js` tourne, dans un 2ᵉ terminal :

```bash
npx cloudflared tunnel --url http://localhost:3000
```

Cloudflare affiche une adresse `https://xxxx.trycloudflare.com`. Ouvre-la, crée un salon et partage le lien. L'adresse change à chaque lancement.

### Option B — hébergement permanent gratuit (Render)
1. Mets le dossier `minijeux` sur un dépôt GitHub.
2. Sur https://render.com → **New → Web Service** → choisis le dépôt.
3. Runtime : **Node** · Build command : *(vide)* · Start command : `node server.js` · Instance : **Free**.
4. Tu obtiens une adresse fixe `https://ton-site.onrender.com`.

Sur l'offre gratuite, le serveur s'endort après ~15 min d'inactivité : la première visite met ~30 s à se réveiller. Les salons sont en mémoire : ils disparaissent si le serveur redémarre.

## Inviter tes amis
1. Accueil → **Tu préfères ?** → **Créer le salon** avec ton pseudo.
2. Clique **Partager le lien** (ou donne le code à 5 lettres).
3. Tes potes ouvrent le lien, tapent un pseudo et apparaissent en direct.
4. Tu lances la partie. Chacun vote, les votes restent cachés jusqu'au dernier, puis tout est révélé.
5. Tu passes à la question suivante.

## Modifier les questions
- Fichier `questions.js` : une ligne par question `{ a: '…', b: '…' }`.
- Ou en jeu : dans la salle d'attente, l'hôte ouvre **+ Ajouter vos propres questions** (une par ligne, `option A | option B`).

## Ajouter un jeu plus tard
Le catalogue est en haut de `public/app.js` (`GAMES`). Le serveur gère déjà salons, joueurs et temps réel ; un nouveau jeu = une nouvelle vue côté client + ses actions dans `server.js`.

## Structure
```
server.js       serveur HTTP + temps réel (Server-Sent Events), salons en mémoire
questions.js    paquet de questions « Humour noir »
propositions.js propositions surprises de « Qui de nous ? »
questions-juge.js questions au hasard de « Meilleure Réponse »
imposteur-mots.js paires de mots de « L'Imposteur »
lancer.js + LANCER LE JEU.bat   lanceur double-clic (jeu + lien public)
public/         index.html, style.css, app.js (interface)
```


## Fini les bêtises (site de révision)

Le même code sert aussi le site de révision **Fini les bêtises**. Sur Render, un deuxième service tourne avec la variable d'environnement `SITE_MODE=revision` : il n'affiche que les révisions (aucun jeu). Le site de jeux affiche un lien vers lui (adresse réglable avec `REVISION_URL`).

- **Solo** : tout se passe dans le navigateur. Correction et explication après chaque question, pourcentage de réussite à la fin, bouton « Refaire mes erreurs ».
- **Groupe** : même question pour tout le monde, 1 point par bonne réponse, chrono réglable, classement et pourcentage de chacun.
- **Les questions** sont dans `public/revision/` : un fichier par matière (ex. `psycho.js`). Chaque notion (`term` + `def` + famille `g`) donne des QCM « définition → notion », « notion → définition » et des vrai/faux ; les mauvaises réponses sont tirées au hasard dans la même famille à chaque partie. On peut aussi écrire des QCM (`qcm`, avec une liste `wrong` plus longue que 3 pour varier) et des vrai/faux (`vf`).
- Pour ajouter une matière, copie `psycho.js`, change `key`, `label`, `emoji` et les parties : elle apparaît automatiquement.
