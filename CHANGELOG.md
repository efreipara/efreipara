# Changelog

Historique des versions du site Efrei Para. Le projet suit le [versionnage sémantique](https://semver.org/lang/fr/).

## 1.25.3 — 31 décembre 2026

### Corrections

- Mentions légales, règlement et confidentialité, sur un téléphone lent : un lien du menu « Sur cette page » mène de nouveau au début de la section choisie, au lieu de s’arrêter plus bas.

## 1.25.2 — 31 décembre 2026

Mise à jour technique : rien ne change pour les visiteurs.

### Modifications

- Le site est maintenant construit avec Bun 1.5, qui apporte des correctifs de sécurité.
- Bun met aussi en forme le code et lance les tests, à la place de deux outils séparés (Prettier et Vitest) : moins de dépendances à tenir à jour.
- Une nouvelle version d’une dépendance n’est installée que 3 jours après sa publication, le temps qu’une version piégée soit repérée.

### Corrections

- Le contrôle qui évite qu’un nombre du contenu soit traité comme du texte fonctionne de nouveau. Aucune page n’était touchée.
- Les tests sont maintenant vérifiés comme le reste du code, ce qui a fait apparaître cette erreur.

## 1.25.1 — 31 décembre 2026

### Modifications

- Les icônes « personne » et « groupe » du site ont un dessin légèrement différent.

### Corrections

- Mise à jour technique du site et de ses outils, avec des correctifs de sécurité pour les outils qui construisent le site.

## 1.25.0 — 18 décembre 2026

### Modifications

- Les flocons de neige qui tombent sur le site restent jusqu’au 15 janvier, au lieu de s’arrêter le 31 décembre.
- Les flocons tombent maintenant sur toute la page, du haut jusqu’au pied de page, et défilent avec elle au lieu de rester fixés à l’écran.

## 1.24.1 — 18 décembre 2026

### Corrections

- Mise à jour technique du site et de ses outils, avec un correctif de sécurité pour les outils qui construisent le site. Rien ne change pour les visiteurs.

## 1.24.0 — 18 décembre 2026

### Ajouts

- Nouvelle page efreipara.fr/bio, à mettre en lien dans les bios Instagram et LinkedIn : en un coup d’œil, Instagram, le Discord avec son nombre de membres et de membres actifs (mis à jour toutes les heures), le prochain événement, l’adhésion, les quatre activités, la galerie, les contacts du club et un bouton vers le site.
- Adresses courtes efreipara.fr/liens, /lien, /links, /link, /linktree et /bento, qui mènent directement à cette page.

### Modifications

- Dans le pied de page, le menu mobile et la page Contact, le lien Bento mène désormais à cette nouvelle page, dans le même onglet.

## 1.23.4 — 4 décembre 2026

### Corrections

- Quand l’appareil est réglé en mode sombre, le bouton clair / sombre de l’en-tête affiche maintenant la lune et propose bien de passer en mode clair, au lieu du soleil et de « Passer en mode sombre ».

## 1.23.3 — 4 décembre 2026

### Corrections

- Mise à jour technique du site et de ses outils, avec des correctifs de sécurité pour les outils qui construisent le site. Rien ne change pour les visiteurs.

## 1.23.2 — 29 novembre 2026

### Corrections

- Dans la FAQ, la présentation du club et les réponses sur les activités proposées et sur le premier saut mettent en avant le tandem et la soufflerie, comme ce que le club organise aujourd’hui.

## 1.23.1 — 29 novembre 2026

### Corrections

- Mise à jour technique du site et de ses outils. Rien ne change pour les visiteurs.

## 1.23.0 — 26 novembre 2026

### Ajouts

- Nouvelle adresse courte efreipara.fr/linkedin, à partager comme /discord et /instagram : elle mène directement à la page LinkedIn du club.

## 1.22.2 — 25 novembre 2026

### Corrections

- Sur les pages Documents et FAQ et dans le sommaire des pages légales, un coup de molette arrête toujours le défilement lancé par une pastille de catégorie ou un lien du sommaire. Juste après un autre défilement de la page, il pouvait laisser le défilement aller jusqu'au bout.

## 1.22.1 — 25 novembre 2026

### Corrections

- Sur l’accueil, quand la bannière d’un événement est affichée, la flèche vers le bas et le bouton pause / lecture de la vidéo restent visibles en bas de l’écran au lieu d’être poussés hors de l’écran.

## 1.22.0 — 25 novembre 2026

### Modifications

- La version anglaise du site est mise en pause : plus d’adresses en /en ni de bouton de langue dans l’en-tête. Sa traduction reste prête et sera publiée plus tard.

## 1.21.3 — 25 novembre 2026

### Corrections

- Le titre des pages pouvait apparaître coupé à gauche pendant son animation d’entrée, quand une ligne commençait par un « j » (« Static line jump (OA) ») : la lettre s’affiche désormais en entier.

## 1.21.2 — 25 novembre 2026

### Corrections

- Le bouton de langue de l’en-tête affiche désormais la langue en cours (« FR » sur le site français, « EN » sur le site anglais) ; un clic mène toujours à la même page dans l’autre langue.

## 1.21.1 — 25 novembre 2026

### Corrections

- Correction technique du nombre de photos des carrousels d’activité, lu en texte au lieu d’un nombre après un changement de page. Rien ne change pour les visiteurs.

## 1.21.0 — 25 novembre 2026

### Ajouts

- Version anglaise du site, à l’adresse efreipara.fr/en : accueil, activités, galerie, documents, FAQ, adhésion et contact, entièrement traduits.
- Bouton « EN » / « FR » dans l’en-tête pour passer à la même page dans l’autre langue.

### Modifications

- Les pages légales (mentions légales, règlement, RGPD) restent en français pour l’instant : leur version anglaise affiche le texte français, signalé en tête de page.
- Les clics suivis dans les statistiques gardent les mêmes noms dans les deux langues : aucun nouvel objectif à créer.

## 1.20.2 — 25 novembre 2026

### Corrections

- Les textes lus par les lecteurs d’écran sur certains éléments (choix de la photo dans le carrousel d’une activité, chargement des photos de la galerie) étaient en anglais : ils sont maintenant en français.

### Modifications

- Le site est prêt à accueillir une version anglaise : les textes sont rangés par langue et les adresses anglaises (/en/…) pourront être ajoutées sans toucher aux adresses actuelles. Rien ne change pour les visiteurs.

## 1.20.1 — 25 novembre 2026

### Corrections

- Mise à jour technique du site et de ses outils (Nuxt 4.7). Rien ne change pour les visiteurs.

## 1.20.0 — 23 novembre 2026

### Ajouts

- Décorations de saison : en décembre, de petits flocons de neige tombent sur tout le site. D’autres thèmes pourront suivre au fil de l’année.
- Nouvelle case « Décorations de saison » dans le menu d’accessibilité, pendant une saison, pour les couper ; le choix est gardé sur l’appareil. Rien ne tombe quand l’appareil demande de réduire les animations.

## 1.19.0 — 23 novembre 2026

### Ajouts

- Adresses courtes pour chaque activité : efreipara.fr/tandem, /soufflerie, /pac et /oa mènent directement à la page de l’activité, pratiques sur une affiche ou dans un message.

## 1.18.0 — 23 novembre 2026

### Ajouts

- Section « Prochains événements » sur l’accueil et sur la page de chaque activité concernée : date, lieu et bouton d’inscription pour chaque événement à venir.
- Un événement peut être annoncé avant que son jour soit fixé, avec les mois possibles (« janvier ou février 2027 ») ; l’inscription y est indiquée « bientôt ».
- Quand plusieurs événements sont prévus, la bannière annonce le plus proche et propose « +1 » (ou plus) pour voir les autres.

### Modifications

- La phrase de la bannière et les dates sont écrites automatiquement à partir de l’événement : plus de date erronée dans le titre.
- Un événement passé disparaît du site dès le lendemain, sans attendre une nouvelle mise en ligne.

## 1.17.7 — 23 novembre 2026

### Modifications

- Mesure d’audience : seuls les clics vers l’extérieur du site sont comptés (réseaux, formulaires, e-mail, partenaires, sites externes). La navigation entre les pages du site n’est plus suivie, en dehors des pages vues.

## 1.17.6 — 23 novembre 2026

### Corrections

- Mentions légales : le responsable de la publication est nommé, l’hébergement est décrit sans détail technique superflu, et la propriété intellectuelle suit les licences du site (textes en CC BY-NC 4.0, photos et logos du club protégés, logos des partenaires à leurs titulaires, code en MIT).
- La politique RGPD devient la « Politique de confidentialité ». Elle précise les données transférées hors de l’Union européenne (Google Forms, Cloudflare), les préférences gardées sur l’appareil (accessibilité, thème), et des durées de conservation chiffrées.

## 1.17.5 — 23 novembre 2026

### Corrections

- La bannière du prochain événement affiche son texte en entier sur téléphone, au lieu de le couper après quelques mots. Les boutons passent sous le titre, qui tient ainsi sur deux lignes.
- Sur téléphone, la bannière propose aussi « En savoir plus », à côté de « Inscription », pour découvrir l’activité avant de s’inscrire.

## 1.17.4 — 23 novembre 2026

### Corrections

- Mise à jour technique du site et de ses outils, dont des correctifs de sécurité de Nuxt. Rien ne change pour les visiteurs.

## 1.17.3 — 23 novembre 2026

### Modifications

- La bannière annonce le prochain événement : un baptême en soufflerie à iFly Paris le vendredi 4 décembre, avec inscription sur HelloAsso.

## 1.17.2 — 7 novembre 2026

### Modifications

- Mesure d'audience : les clics dans l'en-tête et le pied de page sont nommés « Header › … » et « Footer › … », par exemple « Header › Galerie ».

## 1.17.1 — 7 novembre 2026

### Corrections

- Mesure d'audience : les clics dans le menu du téléphone (logo, réseaux) et dans le menu déroulant des activités sont comptés sous des noms corrects, comme « En-tête › Saut en Tandem ».

## 1.17.0 — 7 novembre 2026

### Ajouts

- Mesure d'audience : chaque clic sur un lien est compté dans Plausible sous un nom lisible, comme « Accueil › Nous rejoindre » ou « Pied de page › Instagram Efrei Para », pour savoir quels boutons et liens servent vraiment. Toujours sans cookie ni donnée personnelle.

### Modifications

- Politique RGPD : les liens cliqués figurent parmi les données de navigation mesurées.

## 1.16.4 — 6 novembre 2026

### Corrections

- Après une mise en ligne, les visiteurs déjà venus reçoivent la nouvelle version du site au lieu de rester sur l'ancienne.
- Des préférences d'accessibilité enregistrées abîmées dans le navigateur ne bloquent plus l'affichage : les options reviennent simplement à leur valeur par défaut.
- Renforcement de la sécurité du serveur et de l'image du site, sans changement visible.

## 1.16.3 — 1er novembre 2026

### Corrections

- Mise à jour technique du site et de ses outils, dont des correctifs de sécurité de Nuxt. Rien ne change pour les visiteurs.

## 1.16.2 — 29 octobre 2026

### Modifications

- Pied de page : la mention des logos des partenaires passe sur sa propre ligne.

## 1.16.1 — 29 octobre 2026

### Corrections

- Pied de page : la mention « tous droits réservés » vise désormais les photos, vidéos et logos du club ; les logos des partenaires sont indiqués comme appartenant à leurs titulaires.

## 1.16.0 — 29 octobre 2026

### Ajouts

- Le site se comporte davantage comme une application : le texte ne se sélectionne plus par erreur en touchant ou en faisant glisser, et l'appui ne fait plus clignoter les boutons sur téléphone. Ce qu'on peut vouloir recopier le reste : e-mail et adresse de la page Contact, réponses de la FAQ et pages légales.
- Photos et vidéo ne s'enregistrent plus d'un simple clic droit, appui long ou glisser-déposer. Sur une carte cliquable (album de la galerie, logo de partenaire, document…), le clic droit ou l'appui long ouvre le menu du lien, pour copier son adresse.
- Le double appui ne zoome plus par accident ; le zoom à deux doigts reste disponible.

## 1.15.2 — 29 octobre 2026

### Modifications

- Photos beaucoup plus légères sur tout le site : chaque photo existe en plusieurs tailles et le navigateur charge celle qui convient à l'écran, sans perte de netteté. Sur téléphone, les pages se chargent plus vite et consomment moins de données.
- Vidéo de l'accueil près de 30 % plus légère, à qualité identique, dans un format plus récent ; les navigateurs qui ne le lisent pas reçoivent l'ancien format.
- Galerie : les photos des albums sont plus nettes, en particulier l'album mis en avant sur grand écran.

## 1.15.1 — 28 octobre 2026

### Modifications

- Pages plus rapides à s'afficher, surtout sur téléphone : la vidéo de l'accueil démarre une fois la page chargée (son image d'attente, plus légère, s'affiche d'abord), la photo du haut de chaque page est chargée en premier et les photos plus bas (carrousels, partenaires, « Prêt à prendre de la hauteur ? ») seulement à l'approche.
- Pages d'activité : le contenu ne saute plus vers le bas quand la photo du haut finit de charger.

### Corrections

- Galerie et derniers albums de l'accueil : la photo de chaque album s'affiche directement, sans tentative ratée sur le site d'Efrei Picture Studio (qui bloque l'affichage de ses miniatures ailleurs que chez lui).
- Accessibilité : sur la galerie et sur « Nous rejoindre », les titres des cartes suivent maintenant l'ordre des niveaux de titre (lecteurs d'écran, navigation par titres).

## 1.15.0 — 27 octobre 2026

### Ajouts

- Version texte du site pour les assistants d'IA (ChatGPT, Claude, Perplexity…) à l'adresse `/llms.txt` : le club, les activités en détail, l'adhésion, la FAQ, les documents et le contact en un seul fichier, sans l'interface, refait à chaque publication à partir du contenu.

## 1.14.5 — 26 octobre 2026

### Corrections

- Boutons secondaires et liens soulignés : au repos, le trait a exactement la largeur de l'icône (il paraissait un peu court, et dépassait sur les petits boutons de la FAQ).

## 1.14.4 — 26 octobre 2026

### Modifications

- Documents : à droite de chaque document, le site où il mène (« Efrei Para », « ffp.asso.fr », « drive.google.com »…), écrit en petit, remplace « Page du site » et « Site externe ».

## 1.14.3 — 26 octobre 2026

### Corrections

- Boutons principaux : le texte est maintenant centré en hauteur, à la même hauteur que l'icône (il tombait d'environ 1 px).
- Nous rejoindre, sur téléphone : le bouton « Rejoindre le Discord » centre son icône et son texte au lieu de les coller à gauche.

## 1.14.2 — 25 octobre 2026

### Corrections

- Documents et FAQ : l'encadré « Un document manquant ? » / « Une question sans réponse ? » n'a plus d'icône devant son titre, qui est déjà une question.

## 1.14.1 — 25 octobre 2026

### Corrections

- Documents et FAQ : les pastilles de catégories passent dans l'en-tête de la page, sous la description ; elles ne semblent plus faire partie de la première catégorie.

## 1.14.0 — 25 octobre 2026

### Ajouts

- Galerie : un compteur au-dessus des albums (« 7 albums », puis « 2 albums » avec un filtre), dans la couleur de l'activité filtrée.

### Modifications

- Galerie : au changement de filtre, les albums glissent vers leur nouvelle place et la carte mise en avant se redimensionne, au lieu d'une grille qui disparaît puis réapparaît. Le changement reste immédiat avec « réduire les animations ».

## 1.13.0 — 25 octobre 2026

### Modifications

- Documents : chaque catégorie a sa section, une sur deux sur fond léger ; sur grand écran, son titre reste à gauche pendant la lecture. Les documents forment une liste claire (titre, description, « Page du site » ou « Site externe ») au lieu d'une grille de cartes.
- FAQ : même mise en page par catégorie ; les questions sont numérotées, un + devient − à l'ouverture et un trait de la couleur de la catégorie marque la question ouverte.
- Focus au clavier plus visible sur les documents et les questions de la FAQ.

## 1.12.1 — 25 octobre 2026

### Modifications

- Site plus léger : le texte mis en forme (gras de l'accueil et des activités, réponses de la FAQ) est préparé à la construction du site ; environ 40 Ko de JavaScript en moins par page.

### Corrections

- FAQ : les paragraphes d'une réponse sont séparés par un petit espace au lieu d'être collés.

## 1.12.0 — 25 octobre 2026

### Modifications

- Nouveaux boutons, accordés aux titres du site : l'action principale de chaque bloc est une plaque inclinée en lettres de course (« Nous rejoindre », « Inscription », « Envoyer un e-mail »…), les actions secondaires sont soulignées du trait des surtitres, qui s'étire au survol.
- Chaque bouton a retrouvé son rôle : « Nous rejoindre » ressort sur la vidéo de l'accueil, « Inscription » dans la bannière d'événement ; les itinéraires et le support de la page Contact, les boutons de la FAQ et ceux de l'encadré d'aide passent au second plan.
- Filtres de la galerie et pastilles de catégories de Documents et de la FAQ : même forme inclinée.

### Corrections

- Galerie : le filtre Tandem sélectionné reste lisible (texte sombre sur l'or au lieu du blanc).

## 1.11.0 — 25 octobre 2026

### Ajouts

- Pages légales : un sommaire des sections suit la lecture dans la colonne de droite (menu « Sur cette page » sur téléphone). Un clic descend en douceur jusqu'à la section, sans modifier l'adresse de la page.

## 1.10.2 — 25 octobre 2026

### Corrections

- Accueil et Nous rejoindre : nouvelles photos du club à côté de « Pourquoi Efrei Para ? » et de « Pourquoi nous rejoindre ? », avec des textes alternatifs qui les décrivent.

## 1.10.1 — 25 octobre 2026

### Corrections

- Nouvelle icône pour le saut en OA : deux voiles l'une derrière l'autre, sans la traînée au-dessus de la voile.

## 1.10.0 — 25 octobre 2026

### Modifications

- Tout le site suit la présentation de l'accueil : chaque section a un surtitre et un titre alignés à gauche, et les sections alternent fond clair et bande légère.
- Pages intérieures (activités, galerie, documents, FAQ, nous rejoindre, contact, pages légales) : un en-tête compact remplace le grand bandeau centré presque vide.
- Pages d'activité : points forts, déroulé, prérequis et partenaires avec un surtitre aux couleurs de l'activité ; points forts sans encadrés.
- Documents et FAQ : le nombre de documents ou de questions s'affiche au-dessus du nom de chaque catégorie, dans sa couleur ; l'encadré d'aide en bas de page est plus sobre.
- Nous rejoindre : « Pourquoi nous rejoindre ? » s'accompagne d'une photo du club.
- Contact : quatre blocs de même présentation, l'adresse e-mail et l'adresse postale en grand.

## 1.9.0 — 25 octobre 2026

### Ajouts

- Accueil : les trois derniers albums de la galerie, avec un lien vers toute la galerie.

### Modifications

- Accueil repensé : chaque section a un surtitre et un titre alignés à gauche ; les activités sont présentées en cartes à photo ; « Pourquoi Efrei Para ? » s'accompagne d'une photo du club ; la présentation et les chiffres sont réunis.
- Les textes colorés aux teintes des activités sont plus lisibles en mode sombre (rouge de la PAC surtout).

## 1.8.0 — 25 octobre 2026

### Ajouts

- Chaque activité a sa propre icône, dessinée pour le club : le tandem (une voile, deux personnes), l'OA (la voile reliée à l'avion par la sangle), la soufflerie (le volant au-dessus de l'air du tunnel) et la PAC (seul sous sa voile). Elles remplacent des pictogrammes génériques dans les menus, les cartes, la galerie et les pages d'activité.

## 1.7.1 — 25 octobre 2026

### Corrections

- Accueil : sur les petits téléphones, le logo du hero n'est plus rogné.
- Accueil : le bouton pause / lecture de la vidéo est entouré d'un contour visible quand on l'atteint au clavier.

## 1.7.0 — 25 octobre 2026

### Ajouts

- Accueil : un bouton en bas à droite met la vidéo en pause ou la relance ; avec le réglage « réduire les animations », elle ne se lance plus d'elle-même.
- Icône Efrei Para quand on ajoute le site à l'écran d'accueil d'un téléphone.

### Modifications

- Pages plus légères : les logos sont optimisés, l'accueil pèse deux fois moins une fois compressé ; la page QR code aussi.
- Le texte en gras utilise le vrai gras de la police Outfit, plus net, au lieu d'un gras simulé.
- Textes : le site tutoie partout ; ponctuation, espaces et unités à la française (« 4 000 m », « 200 km/h ») ; plus de tirets longs à la chaîne.
- Contact : les pastilles « Adresse » et « Support technique » sont aux couleurs du club, et non plus à celles de l'OA et de la PAC.
- La barre du navigateur sur téléphone prend le bleu du club.
- Pour le bureau : `bun run typecheck` vérifie les types, et `bun run docker:build` accepte un `.env` commenté.

### Corrections

- Partage sur LinkedIn, X ou Facebook : l'image d'aperçu s'affiche, et « Nous rejoindre » a enfin la sienne.
- Moteurs de recherche : le fichier robots.txt ne bloque plus les pages, ce qui permet de lire leur consigne « ne pas indexer » (seule l'accueil reste indexée).
- Page d'erreur : titre d'onglet « Page introuvable - Efrei Para », langue déclarée, messages adaptés à un site sans compte.
- Accessibilité : les chiffres et badges des activités (or du tandem surtout) et les pastilles de Documents et de la FAQ sont assez contrastés ; l'accueil a un titre principal ; chiffres clés correctement structurés ; textes alternatifs des photos revus.
- FAQ : la PAC est la « Progression Accompagnée en Chute » ; lieux des sauts corrigés ; coquilles.
- Documents : le lien vers iFly Paris fonctionne de nouveau.

## 1.6.1 — 24 octobre 2026

### Corrections

- En-tête : le logo, les liens du menu, les activités du sous-menu et les lignes du menu mobile s'enfoncent légèrement à l'appui, comme les boutons.

## 1.6.0 — 24 octobre 2026

### Modifications

- En-tête : le menu est centré, entre le logo à gauche et les boutons à droite (Instagram, Discord, accessibilité, clair / sombre).
- Pied de page : sur téléphone, les liens s'affichent sur deux colonnes alignées à gauche, au lieu d'une seule colonne centrée.

### Corrections

- En-tête : le lien du logo est annoncé « Efrei Para, accueil » par les lecteurs d'écran (il était annoncé « Nuxt UI »).

## 1.5.0 — 24 octobre 2026

### Ajouts

- Contact : « Nos réseaux sociaux » a son icône, comme les autres blocs de la page.

### Modifications

- Pour le bureau : tout ce qui décrit une activité (menu, carte de l'accueil, section de la page des activités, libellé de la galerie, icône) est dans son seul fichier `content/pages/activites/<activité>.yml`.
- Pour le bureau : l'adresse, l'e-mail et les réseaux du club sont dans `content/global/club.yml`, et les textes encore écrits dans le code (boutons, titres de section, pied de page, messages d'erreur) sont passés dans le contenu.
- La page « À propos », vide, est retirée du site et du pied de page ; son adresse mène à l'accueil.
- Pages légales et redirections « Devenir membre » / « Rejoindre le bureau » : le titre et la description affichés lors d'un partage sont ceux de la page elle-même.

### Corrections

- Page QR code : les boutons « Retour à l'accueil » et « Plein écran » sont annoncés par les lecteurs d'écran.
- Page des activités : la photo du tandem a le même texte alternatif que sur sa page.

## 1.4.0 — 24 octobre 2026

### Ajouts

- Pied de page : le numéro de version du site s'affiche discrètement à côté de la licence du code source, avec un lien vers l'historique des versions.

## 1.3.0 — 24 octobre 2026

### Ajouts

- Les boutons et les cartes s'enfoncent légèrement quand on appuie dessus.
- Galerie : les albums apparaissent en fondu quand on change de filtre.
- La bannière d'événement s'ouvre et se referme en douceur, sans faire sauter la page.

### Modifications

- Navigation plus vive : le contenu d'une nouvelle page apparaît en moins de 300 ms au lieu d'environ une seconde.
- Carrousel des activités : il se met en pause au survol.

### Corrections

- Documents et FAQ : le défilement lancé par une pastille de catégorie s'arrête dès qu'on fait défiler soi-même, et il est immédiat avec le réglage « réduire les animations ».
- Carrousel des activités : il ne défile plus tout seul avec le réglage « réduire les animations ».

## 1.2.0 — 24 octobre 2026

### Ajouts

- Menu mobile : la page en cours est mise en évidence.

### Modifications

- Filtres de la galerie, pastilles de catégories (Documents, FAQ) et réseaux de la page Contact : on voit où l'on se trouve en naviguant au clavier, et le filtre actif est annoncé aux lecteurs d'écran.
- Cartes des activités, des documents et de « Nous rejoindre » : toute la carte est cliquable, avec un contour visible au clavier.
- Couleurs harmonisées avec le thème du site (filtres de la galerie, séparateurs de la FAQ en sombre, liens « Signaler l'erreur »).

### Corrections

- Pages légales : le trait au-dessus de la date de mise à jour n'est plus noir en thème clair, et la date est plus lisible.
- Logos des partenaires : chaque lien porte le nom du partenaire pour les lecteurs d'écran.
- Bannière d'événement : la croix de fermeture est annoncée « Fermer la bannière ».

## 1.1.2 — 24 octobre 2026

### Modifications

- Seule la page d'accueil est proposée aux moteurs de recherche : les autres pages le signalent désormais aussi dans leurs métadonnées.
- Site un peu plus léger : retrait d'un module d'images inutilisé.

### Corrections

- Contraste élevé : le voile de la vidéo d'accueil et les logos des partenaires ne sont plus sur-contrastés.
- Le réglage système « réduire les animations » est respecté partout : apparitions, transitions, compteurs de l'accueil et bascule clair / sombre.
- Prochain événement : le saut en tandem est bien classé comme tandem (couleur et lien vers la bonne activité).

## 1.1.1 — 23 octobre 2026

### Modifications

- Bibliothèques du site mises à jour (Nuxt, Nuxt UI, gestion des polices).
- Polices de repli plus fidèles en mode « Police dyslexique », le temps que la police se charge.

### Corrections

- Faille de sécurité corrigée dans le nettoyage du texte mis en forme de l'accueil, des activités et de la FAQ (DOMPurify).

## 1.1.0 — 3 octobre 2026

### Modifications

- Galerie : les albums pointent vers les nouvelles adresses d'Efrei Picture Studio.
- Dépendances mises à jour.

### Corrections

- Galerie : quand la miniature d'un album ne se charge pas, la photo de repli du CDN s'affiche à la place.

## 1.0.1 — 31 août 2026

### Corrections

- Les adresses de redirection (`/discord`, `/instagram`, `/devenir-membre`, `/rejoindre-bureau`) ne renvoient plus d'erreur 500 : elles sont maintenant générées avec le reste du site.

## 1.0.0 — 31 août 2026

Première version publique du site.

### Ajouts

- Accueil : vidéo plein écran, présentation du club, chiffres animés, activités, « Pourquoi Efrei Para ? » et partenaires.
- Activités : page d'ensemble et une page par activité (tandem, soufflerie, PAC, OA) avec chiffres clés, introduction, carrousel de photos, points forts, déroulé, prérequis et partenaires.
- Galerie des albums photo, filtrable par activité.
- Pages Documents et FAQ, classées par catégories.
- Pages Nous rejoindre et Nous contacter.
- Pages légales (mentions légales, règlement intérieur, RGPD).
- Adresses courtes de redirection vers le Discord, Instagram et les formulaires d'adhésion.
- Page QR code à projeter, en plein écran.
- Bannière du prochain événement, avec lien d'inscription.
- Thème clair et sombre, options d'accessibilité (police dyslexique, contraste élevé).
- Référencement : titre, description et image de partage pour chaque page.
- Mesure d'audience sans cookie (Plausible).
- Contenu entièrement modifiable dans `content/` (Nuxt Content).
- Site statique servi par nginx dans Docker, avec en-têtes de sécurité.
