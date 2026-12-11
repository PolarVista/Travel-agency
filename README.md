# Compass Voyage — site web statique

Site vitrine de l'agence Compass Voyage (billets d'avion, Omra & Hajj, séjours organisés), en HTML/CSS/JS sans serveur, prêt pour GitHub Pages.

## Contenu
- `index.html` : accueil, questionnaire « Quel voyage est fait pour vous ? », catalogue des forfaits, services, contact.
- `voyages/<id>.html` : une page par forfait (programme, inclus, galerie, contact de l'agent).
- `js/data.js` : **tout le contenu modifiable** : coordonnées de l'agent (`AGENCY.agent`) et forfaits (`TRIPS`).
- `js/data-en.js` : texte anglais des forfaits (`TRIPS_EN`, même `id` que dans `data.js`).
- `js/i18n.js` : bouton FR / EN et texte anglais des pages. Le texte français reste dans le HTML (`data-i18n`). La langue choisie est gardée dans le navigateur ; `?lang=en` ou `?lang=fr` dans l'adresse la force.
- `js/app.js` : affichage et moteur de recommandation (score calculé dans le navigateur).
- `css/style.css` : couleurs reprises du logo (bordeaux `#8e1b1e`, or `#c9a04f`, crème).
- `assets/img/` : logo et photos tirées des programmes des partenaires.

## Recommandations
Chaque forfait a des caractéristiques notées de 0 à 3 (désert, plage, culture, ville, détente, aventure, nature, gastronomie), une durée, un niveau de budget, un rythme et des publics. Le score combine : envies 50 %, durée 15 %, budget 15 %, rythme 10 %, compagnons de voyage 10 %. Le visiteur choisit un voyage, arrive sur sa page et est invité à contacter l'agent (courriel prérempli avec le forfait et ses préférences).

## Ajouter un forfait
1. Ajouter un objet dans `TRIPS` (`js/data.js`) avec un `id` unique, et ses photos dans `assets/img/`.
   Ajouter sa version anglaise dans `TRIPS_EN` (`js/data-en.js`) ; sinon le texte français s'affiche aussi en anglais.
2. Copier `voyages/dakhla.html` vers `voyages/<id>.html`, puis changer `data-trip="<id>"`, le `<title>` et la description.

## Mise en ligne sur GitHub Pages
Settings → Pages → Deploy from a branch → `main` / `(root)`. Les chemins sont relatifs : le site fonctionne aussi dans un sous-dossier (`https://<compte>.github.io/<depot>/`).

## À compléter avant la mise en ligne
- Coordonnées de l'agent : seul le courriel de Mustapha figure pour l'instant (`AGENCY.agent` dans `js/data.js`). Ajouter téléphone / WhatsApp au besoin.
- Prix de Dakhla (absent du programme) et prochaines dates de Bursa & Istanbul.
- Photos pour Bursa & Istanbul (aucune fournie : un dégradé les remplace).
