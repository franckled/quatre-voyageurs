# Quatre voyageurs — calendrier de l'Avent 2026

Site statique prêt pour GitHub Pages. Aucun framework ni dépendance à installer.

## Mise en ligne sur GitHub
1. Créer un dépôt public nommé `quatre-voyageurs` dans le compte `franckled`.
2. Ajouter `index.html`, `style.css`, `script.js` et ce `README.md` à la racine (branche `main`).
3. Dans **Settings → Pages**, choisir **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**.
4. Le site sera publié à `https://franckled.github.io/quatre-voyageurs/` après le déploiement.

## Fonctionnement
- Les cases du 1er au 18 décembre 2026 s'ouvrent selon la date locale `Europe/Paris`.
- Les cases ouvertes restent accessibles.
- Le son est une ambiance synthétique très discrète générée par le navigateur, activée uniquement après un clic (contrainte des navigateurs mobiles).
- Le site ne stocke aucune donnée et n'utilise aucun cookie.

## À savoir sur la confidentialité
GitHub Pages héberge un site statique public. Les indices sont présents dans le JavaScript et une personne technique pourrait les lire avant leur date. Le verrouillage est une barrière d'interface, pas une protection cryptographique.

## Révélation du 19 décembre
La carte de révélation s’affiche automatiquement à partir du 19 décembre 2026 et annonce Florence, Rome et Sienne. Attention : les noms sont déjà présents dans le code source et pourraient être découverts avant cette date par une personne technique.


## Notifications ntfy avec commune (Cloudflare Worker)

Le calendrier propose, dans chaque message, un choix volontaire du prénom (Lylou ou Ghjulia), puis demande l’autorisation de géolocalisation du navigateur. Seule la commune issue du géocodage est envoyée à ntfy ; les coordonnées GPS ne figurent pas dans la notification. Si la permission est refusée, aucune localisation ni notification n’est transmise.

1. Crée un sujet ntfy au nom aléatoire, puis abonne ton téléphone à ce sujet dans l’application ntfy : https://ntfy.sh/.
2. Crée un Cloudflare Worker et colle le contenu de `worker.js`.
3. Dans les variables/secrets du Worker, définis `NTFY_TOPIC` (nom du sujet) et, si ton sujet est protégé, `NTFY_TOKEN` (secret).
4. Déploie le Worker et copie son URL `https://....workers.dev`.
5. Dans `script.js`, remplace `https://REMPLACER-PAR-VOTRE-WORKER.workers.dev` par l’URL réelle du Worker.
6. Republie les fichiers du site sur GitHub Pages.

Le service utilise le géocodage inverse Nominatim/OpenStreetMap. La localisation est demandée uniquement après le clic sur « Envoyer un signe au gardien ». Le site ne conserve pas les coordonnées. Pour une utilisation familiale, évite de partager le sujet ntfy et le jeton. Le Worker doit être configuré avant de tester l’envoi.
