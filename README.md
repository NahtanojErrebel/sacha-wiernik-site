# Sacha Wiernik, AFC, SBC — site portfolio

Site statique (aucune installation) : ouvrir `index.html`.

- `index.html` : le site (galerie Work, catégories, lecteur, FR / EN)
- `films.js` : la liste des films (données d'origine, ne pas modifier à la main)
- `contenu.js` : réglages de secours, utilisés si Firebase ne répond pas
- `fb.js` : connexion à Firebase (projet sacha-wiernik-site) : réglages publiés et images envoyées depuis l'admin
- `admin.html` : l'espace admin, réservé à sacha@sachawiernik.com, jlbwebsitemaking@gmail.com et leberrejonathan@gmail.com (connexion Google ou mot de passe) ; « Publier sur le site » met le site à jour aussitôt

Hébergement : GitHub Pages (Settings > Pages > Deploy from a branch > main / root).

Ajouts depuis l'admin : nouveaux films (lien Vimeo, YouTube ou .mp4) et stills par projet.
Les fichiers choisis sur l'ordinateur sont nommés `media/…` : les envoyer dans le dossier `media` du dépôt.
