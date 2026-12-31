# Efrei Para — Tests et vérifications

> **Périmètre** : stratégie de test, organisation des tests, vérifications à faire avant de livrer.
> **À mettre à jour** dès qu'un outil de test, l'organisation de `tests/`, un script ou la liste des contrôles change.

## Stratégie

- **`bun test`** pour la **logique pure** de `app/utils/` et des plugins, et pour le **contenu** (`content/`). Exécution par Bun, **sans Nuxt** (section `[test]` de [`bunfig.toml`](../bunfig.toml), qui laisse `tests/e2e/` à Playwright) : ni auto-imports, ni composables, ni composants.
- Conséquence sur le code : une règle qui mérite un test (calcul, tri, filtre, règle d'affichage) est écrite comme une fonction pure dans `app/utils/`, puis appelée par le composant ou le composable ([ARCHITECTURE.md](ARCHITECTURE.md#fonctions-pures)). Une règle enfouie dans un composant n'est pas testable ici.
- **Playwright** pour le **site généré** : pages, erreurs, redirections, interactions et audit d'accessibilité (axe), sur Brave, en desktop et en mobile. Les composants sont testés à travers les pages, pas isolément.
- Nuxt Content ne valide pas le contenu contre ses schémas au build : ce sont les tests de contenu qui le font, avec les icônes, les liens et la cohérence ([CONTENT.md](CONTENT.md#vérifier-le-contenu)).
- Types vérifiés par `vue-tsc` (`bun run typecheck`), tests compris ([`tests/tsconfig.json`](../tests/tsconfig.json)). `Bun` et `import … from 'bun'` sont refusés dans `app/`, dont le code tourne dans le navigateur.
- Les vérifications se font en local avant de livrer, puis sont rejouées par la [CI](#ci) à chaque PR.

## Organisation

- `tests/unit/<module>.test.ts` : un fichier par module testé, imports relatifs (`../../app/utils/…`).
- `tests/content/` : `schemas` (chaque langue de `LOCALES`), `translations` (structure et données des fichiers traduits), `icons`, `links` (liens internes et SEO, par langue), `coherence` (fichiers d'activité, options d'accessibilité, réseaux de l'en-tête), `llms` (`/llms.txt` construit à partir des vrais fichiers). Lecture des fichiers (relatifs au dossier d'une langue, le français par défaut) et liste des routes dans `helpers.ts` ; les schémas viennent de `content.schemas.ts`, les routes sont déduites de `app/pages/` et du contenu.
- `tests/e2e/` : `pages`, `redirects`, `interactions`, `a11y` (pages des deux langues : langue, `hreflang`, canonique), `i18n` (bouton de langue, liens traduits, page légale en repli), `goals` (noms des événements Plausible de chaque lien, comparés à [`docs/plausible/goals.txt`](plausible/README.md) ; les pages anglaises doivent donner des noms déjà listés), plus :
  - `fixtures.ts` : coupe toute requête hors du site (CDN, Plausible, albums, réseaux), relève les erreurs console, et `gotoReady` attend l'hydratation de Vue avant d'interagir ;
  - `serve.ts` : sert `.output/public` avec les règles de nginx (`try_files`, vraie 404), sur `127.0.0.1` seulement ; c'est aussi `bun run preview` ;
  - `routes.ts` : la liste des pages de chaque langue, la même que celle des tests de contenu, et les redirections de `content.routes.ts` ;
  - `a11y-known.ts` : les violations graves déjà présentes, par règle et par page.
- Un `describe` par fonction (`bun test`) ou par sujet (Playwright), cas décrits en français.

## Ce qui doit être testé

- clé SEO, canonique, fusion des métadonnées et URL absolue des images de partage (`seo`) ;
- événements (`event`) : à venir (jour fixé ou fin du dernier mois possible), tri, filtre par activité, choix de l'événement de la bannière, dates en toutes lettres, phrase de la bannière, clé de fermeture ; schéma : `date` ou `months`, jamais les deux ni aucun ;
- adresse CDN et jeton de développement, chemins et `srcset` des photos (`cdn`) ;
- chaque export de `app/utils/` et `app/composables/` est vu par l'import automatique de Nuxt (`auto-imports`) : un export manqué ne casse pas le build, seulement le rendu (« … is not defined », erreur 500 à la génération) ;
- valeur des statistiques animées (`stat`), ancres de catégories et position d'arrivée d'un défilement (`anchor`) ;
- lecture des options d'accessibilité enregistrées, valeur illisible ou inconnue comprise (`accessibility`) ;
- filtre, tri et mise en avant de la galerie (`gallery`) ;
- libellés à compléter et compteurs (`labels`), liens d'itinéraire (`contact`), liens de l'en-tête (`navigation`), activité précédente / suivante et teinte d’activité (`activities`), couleurs de catégorie (`category-color`), alternance des bandes de section (`sections`) ;
- Markdown de `/llms.txt` : ordre des activités, libellés remplis, sections facultatives omises, liens absolus, événements à venir listés, passés masqués (`llms`) ;
- code d'une invitation Discord (adresse, `club.yml`), nombres gardés de la réponse de son API et lecture de `/discord.json` (`discord`) ;
- plugin `rehype-target-blank` ;
- contenu : schémas, icônes, liens internes, SEO de chaque page (dans `seo.yml` ou dans son fichier, jamais aux deux endroits), fichiers d'activité ;
- site généré : chaque page répond sans erreur console, avec titre et canonique ; `/llms.txt` servi en texte avec chaque activité ; 404 ; redirections, raccourcis d'activité et adresses courtes de `/bio` ; cartes de `/bio` (chiffres Discord relus dans `/discord.json` après le chargement, réseaux de `club.yml`, boutons vers le site, activités, adhésion, galerie, e-mail ; ni en-tête ni pied) ; menus desktop et mobile ; thème (dont le bouton quand le système est en sombre) ; options d'accessibilité (dont `no-contrast`) ; réglage « réduire les animations » (compteurs, carrousel immobile, vidéo d'accueil à l'arrêt, saut direct des pastilles) ; filtres de la galerie ; FAQ ; sommaire des pages légales (défilement sans `#`, après le repli du menu même ralenti, immédiat avec « réduire les animations ») ; ancres (dont l'arrêt du défilement à la molette, y compris après un `scrollend` en retard d'un défilement précédent, par un vrai geste Chromium `Input.synthesizeScrollGesture` : `mouse.wheel` ne reproduit pas le cas) ; sections facultatives des activités ; événements, horloge du navigateur figée autour du premier événement daté du contenu : bannière, sections et carte de `/bio` jusqu'au jour même, flèche et bouton vidéo du hero dans l'écran bannière ouverte puis fermée, retirés le lendemain sans nouveau `generate` (`events.spec.ts`) ; comportement d'application (texte non sélectionnable sauf zones `select-text`, pas de menu contextuel sur les images, menu du lien sur une image dans un lien) ;
- événements Plausible : nom d'un lien (`data-goal-title`, `aria-label`, texte), nom de la page (`goal` de `seo.yml`, titre de l'onglet) (`goals`) ; liste de tous les noms à jour avec les liens du site généré (`goals.spec.ts`) ;
- accessibilité : axe sur chaque page, en clair et en sombre. Une violation `serious` ou `critical` absente de `a11y-known.ts` fait échouer le test, de même que `heading-order` (ordre des titres, « moderate » pour axe). Corriger une violation connue retire sa ligne de la liste.

Une correction de bogue dans une de ces zones s'accompagne d'un test qui échouait avant.

## Commandes

```bash
bun run test         # bun test (logique pure et contenu)
bun run test:watch   # mode interactif
bun run test:e2e     # tests Playwright, sur le site déjà généré (headless)
bun run test:e2e:headed  # les mêmes dans une fenêtre Brave visible, ralentis (PW_SLOWMO=400)
bun run test:all     # generate, puis test, puis test:e2e
bun run goals        # réécrit docs/plausible/goals.txt et goals-console.js d'après le site généré
```

- Navigateur des tests Playwright : `PLAYWRIGHT_BROWSER_PATH` s'il est défini, sinon **Brave** (`/Applications/Brave Browser.app`), sinon le Chromium de Playwright, à installer une fois avec `bunx playwright install chromium`.
- `test:e2e` sert le dernier `generate` : relancer `generate` après une modification, ou utiliser `test:all`.
- En cas d'échec : `bunx playwright show-report` (rapport HTML, traces des tests en échec).

## Vérifications avant de livrer

Dans cet ordre, tout doit passer :

```bash
bun run lint
bun run typecheck
bun run test
bun run generate     # relire le journal : les erreurs de prérendu ne font pas échouer le build
bun run test:e2e
bun run docker:build # quand le Dockerfile, nginx, les variables ou les dépendances changent
```

- **`generate`** : avec `failOnError: false`, une page qui plante au prérendu disparaît de `.output/public` sans erreur de sortie. Vérifier l'absence d'erreur dans le journal et la présence des pages touchées (dont les redirections, prérendues d'après le contenu par `redirectRoutes()`).
- **Icônes** : les tests de contenu vérifient chaque nom d'icône écrit en entier ; une icône construite par concaténation leur échappe et se contrôle à l'œil.
- **Chiffres Discord** : dans le conteneur, `/tmp/discord/discord.json` est écrit au démarrage et `/discord.json` le renvoie (celui du build s'il manque) ; `/etc/efreipara/discord-invite` n'est pas servi.
- **CSP et en-têtes** : les tests Playwright n'appliquent pas les en-têtes nginx. Une nouvelle origine externe ou un en-tête se vérifie dans le conteneur (`docker:build` puis lancement).
- `bun run format` après une modification (Markdown compris).

## CI

[`.github/workflows/ci.yml`](../.github/workflows/ci.yml) tourne sur les runners de GitHub à chaque PR (un run par commit poussé), ou à la main sur une branche : onglet Actions, ou `gh workflow run ci.yml --ref dev`. Ses trois jobs sont **obligatoires pour fusionner vers `main`** (ruleset « main : PR obligatoire ») :

| Job             | Ce qu'il vérifie                                                                                                                                                                                            |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `verifications` | `bun install --frozen-lockfile`, `bun fmt --check`, lint, typecheck, `bun test`, `generate` (échoue si le journal contient une erreur de prérendu), puis Playwright sur le Chromium de Playwright, headless |
| `audit`         | `bun audit --audit-level=high` : aucune faille élevée ou critique ([SECURITY.md](SECURITY.md#6-dépendances))                                                                                                |
| `docker`        | construction de l'image, puis le conteneur : `/` en 200 avec la CSP, une page inconnue et `/.env` en 404                                                                                                    |

- Les variables d'environnement y ont des valeurs fictives (`https://cdn.example.org`…) : le site se génère avec vidéo et carrousels, les tests e2e coupant de toute façon les requêtes externes.
- En cas d'échec de Playwright, le rapport HTML est joint au run (artefact `playwright-report`, 7 jours).
- La CI ne remplace pas les vérifications locales : ni la [vérification de l'interface](#vérification-de-linterface), ni le lancement de l'image avec les vraies variables.

## Vérification de l'interface

Un changement visible se vérifie dans un vrai navigateur :

- en **clair et en sombre** ;
- sur une largeur de **téléphone** et de **desktop** (le menu bascule à `lg`) ;
- avec les options **Police dyslexique** et **Contraste élevé** quand la typographie ou les couleurs changent ;
- pour une page d'activité, sur au moins deux activités (teintes, sections facultatives absentes).

## Vérification par Claude dans le navigateur

Pour un changement visible, Claude vérifie la page dans un **navigateur visible** : l'utilisateur voit chaque clic et chaque changement en direct. Le mode headless ne s'utilise que sur demande.

- **Dans l'application de bureau Claude : le navigateur intégré** (panneau Browser), à part des navigateurs de l'utilisateur. Claude y lance la page par un nom de [`.claude/launch.json`](../.claude/launch.json) : `site-genere` (`bun tests/e2e/serve.ts`, 4173, après `generate`) ou `dev` (`bun dev --port 3001`). Largeur et thème clair / sombre s'y règlent sans toucher au site ; taille par défaut rétablie et serveur arrêté à la fin.
- **Ailleurs (`claude` dans un terminal), ou pour voir le rendu de Brave : le serveur MCP Playwright** (`.mcp.json`, chargé au démarrage d'une session ouverte dans le projet, après approbation), qui pilote Brave en fenêtre visible. Profil temporaire en mémoire (`--isolated`) ; captures dans `test-results/mcp/`.
- **Sans l'un ni l'autre** : un script `playwright-core` (fourni par `@playwright/test`) écrit dans le scratchpad de la session, avec `chromium.launch({ executablePath: '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser', headless: false, slowMo: 400 })` et un contexte neuf.
- **Jamais** le profil de l'utilisateur (ni l'extension Claude in Chrome, qui pilote son Chrome et ses comptes), et jamais son serveur : un `bun dev` déjà lancé sur le port 3000 n'est ni arrêté ni réutilisé. Claude sert la page sur un port à part (4173 ou 3001, ci-dessus).

Déroulé :

1. servir la page sur un port à part (ci-dessus) ;
2. l'ouvrir à 390 px puis à 1280 px de large, en clair puis en sombre, et refaire les interactions touchées ;
3. lire la console et faire une capture des états touchés ;
4. résumer ce qui a été vu dans la réponse.
