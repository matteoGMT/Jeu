# Soirée Sombre — mini-jeux entre potes

Jeux disponibles, en multijoueur temps réel (salons privés, pseudo sans compte) :
- **Tu préfères ?** — votes cachés puis révélés.
- **Qui de nous ?** — chacun écrit ses propositions, tout le monde désigne un joueur ; ceux qui votent avec la majorité gagnent 1 point.
- **Meilleure Réponse** — un juge pose une question, les autres répondent en secret ; il choisit la meilleure réponse anonyme, son auteur gagne 1 point.
- **Le Tribunal** — un joueur est accusé d'un crime inventé par les autres, se défend dans le chat, le jury vote coupable / innocent.

L'hôte peut changer de jeu à tout moment sans réinviter personne, et « 🏁 Finir le jeu » affiche les résultats finaux de chaque jeu.

Aucune dépendance à installer : il faut juste **Node.js 18 ou plus récent** (https://nodejs.org → version « LTS »).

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

## Modifier les accusations de secours (Tribunal)
Fichier `accusations.js` : utilisées quand personne n'a écrit d'accusation. Même règle que pour les questions (guillemets doubles si apostrophe).

## Ajouter un jeu plus tard
Le catalogue est en haut de `public/app.js` (`GAMES`). Le serveur gère déjà salons, joueurs et temps réel ; un nouveau jeu = une nouvelle vue côté client + ses actions dans `server.js`.

## Structure
```
server.js       serveur HTTP + temps réel (Server-Sent Events), salons en mémoire
questions.js    paquet de questions « Humour noir »
accusations.js  accusations de secours du Tribunal
propositions.js propositions surprises de « Qui de nous ? »
questions-juge.js questions au hasard de « Meilleure Réponse »
lancer.js + LANCER LE JEU.bat   lanceur double-clic (jeu + lien public)
public/         index.html, style.css, app.js (interface)
```

---

## « Objection, Moufle ! » — procès absurde (5ᵉ jeu)

Jeu de procès humoristique inspiré des mécaniques des jeux de tribunal improvisé, avec une identité 100 % originale (mascottes « moufles » dessinées en SVG, cartes et textes écrits pour ce projet).

### Fichiers
```
proces/logique.js   règles, rôles, étapes, minuteurs, validation des actions (serveur)
proces/contenu.js   cartes de preuve, accusations, peines
public/proces.js    interface (lobby, salle d'audience, résumé, résultats)
public/proces.css   styles du jeu
public/moufle.js    générateur des personnages (couleur, motif, accessoire, expression)
```

### Ajouter des cartes
Dans `proces/contenu.js`, ajoute une ligne dans `CARTES` :
```js
['objet', '🥄', 'Une cuillère tordue', 'Retrouvée sous le canapé.'],
```
Catégories : `objet`, `photo`, `lieu`, `temoignage`, `document`, `evenement`, `presse`.
Sans toucher au code : dans la salle d'attente, l'hôte clique sur **Éditer le paquet perso** (titre, description, catégorie, emoji, image PNG/JPEG/WebP/GIF ≤ 5 Mo, compressée automatiquement).

### Ajouter un rôle
1. `proces/logique.js` : ajoute la clé dans `OPTIONAL_ORDER` (et `VOTER_ROLES` s'il vote), puis gère ses actions dans `action()`.
2. `public/proces.js` : ajoute sa description dans `ROLE_INFO` et son panneau dans `view()`.

### Stockage
Les salons et le paquet perso vivent dans la mémoire du serveur (pas de base de données) : c'est du vrai multijoueur à distance, mais tout est effacé si le serveur redémarre. Utilise **Exporter / Importer** dans l'éditeur pour garder ton paquet perso.
Pour un stockage permanent, il faudrait ajouter une base (ex. Postgres gratuit sur Render ou Supabase) : ce n'est **pas** implémenté.
