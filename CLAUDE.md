# CLAUDE.md — Efrei Para

Site vitrine du club de parachutisme de l'Efrei ([efreipara.fr](https://efreipara.fr)).
Site **statique** généré par Nuxt (`nuxt generate`), servi par nginx dans Docker. Pas de serveur applicatif, pas d'API, pas de base de données.
Tout le texte vient de `content/<langue>/` (Nuxt Content : français ; anglais prêt dans `content/en/` mais désactivé, voir `LOCALES`) ; photos et vidéo sont sur un CDN. **Le dépôt GitHub est public.**

## Documentation du projet

La documentation est découpée par usage dans `docs/`. **Lire le ou les documents qui concernent la tâche avant de commencer**, pas tout le dossier.

| Document                                         | Contenu                                                          | À lire avant de…                                                   |
| ------------------------------------------------ | ---------------------------------------------------------------- | ------------------------------------------------------------------ |
| [`docs/PRD.md`](docs/PRD.md)                     | Ce que fait le site : pages, sections, comportements visibles    | modifier ou ajouter une page, une section, un comportement         |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)   | Stack, organisation du code, SEO, CDN, génération, Docker, nginx | toucher à `nuxt.config.ts`, un composable, le build, le conteneur  |
| [`docs/CONTENT.md`](docs/CONTENT.md)             | Collections, champs, formats, fichiers attendus sur le CDN       | modifier `content/`, `content.schemas.ts`, ajouter une activité    |
| [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md) | Thème, couleurs, polices, icônes, composants réutilisables       | toucher à l'interface                                              |
| [`docs/SECURITY.md`](docs/SECURITY.md)           | Modèle de menace, invariants (secrets, `v-html`, CSP, dépôt)     | ajouter une variable, un `v-html`, une origine externe, un en-tête |
| [`docs/CODE_STYLE.md`](docs/CODE_STYLE.md)       | Conventions de code, Prettier, ESLint, format des commits        | écrire du code ou un commit                                        |
| [`docs/TESTING.md`](docs/TESTING.md)             | Vérifications avant de livrer                                    | terminer une livraison                                             |
| [`docs/plausible/`](docs/plausible/README.md)    | Noms des événements Plausible, création des Goals                | créer les Goals d'un site Plausible                                |

Installation et variables d'environnement : `README.md` ; historique des versions : `CHANGELOG.md` ; signalement des failles : `SECURITY.md` (racine).

### Documentation à jour (obligatoire)

**Toute modification qui change ce qu'un document décrit met à jour ce document dans le même commit.** Une tâche n'est pas terminée tant que la documentation ne reflète pas le code.

| Ce qui est modifié                                                         | Document à mettre à jour            |
| -------------------------------------------------------------------------- | ----------------------------------- |
| Page, section, comportement visible, bannière, redirection, accessibilité  | `docs/PRD.md`                       |
| Module, composable, `nuxt.config.ts`, organisation du code, Docker, nginx  | `docs/ARCHITECTURE.md`              |
| `content.schemas.ts`, collection, champ, format, nommage des images du CDN | `docs/CONTENT.md`                   |
| Couleur, police, icône, règle visuelle, composant réutilisable             | `docs/DESIGN_SYSTEM.md`             |
| Secret, `v-html`, origine externe, CSP, en-tête, image Docker              | `docs/SECURITY.md`                  |
| Convention, Prettier, ESLint, format des commits                           | `docs/CODE_STYLE.md`                |
| Outil de test, script, liste de vérifications, CI                          | `docs/TESTING.md`                   |
| Lien, libellé de lien ou page ajouté, renommé ou retiré                    | `docs/plausible/` (`bun run goals`) |
| Variable d'environnement, installation, édition de contenu                 | `README.md` + `.env.example`        |

- Chaque information n'est écrite qu'à **un seul endroit** ; les autres documents y renvoient par un lien.
- Les documents décrivent l'**état actuel** : corriger le texte existant, ne pas ajouter de note datée (l'historique va dans `CHANGELOG.md`).
- Un `refactor`, `style` ou `chore` qui ne change rien à ce qui est décrit ne touche pas la documentation.
- `docs/` est public : jamais d'adresse de préproduction, d'hébergeur, d'IP ni de chemin de déploiement ([SECURITY.md](docs/SECURITY.md#8-dépôt-public)).
- En fin de réponse, indiquer les documents mis à jour (ou « documentation inchangée »).

## Stack

- Paquets et build : **Bun**
- Framework : **Nuxt 4** + **Vue 3** (`<script setup lang="ts">`), TypeScript
- UI : **Nuxt UI 4** + **Tailwind CSS 4**, thème clair et sombre
- Contenu : **Nuxt Content 3** (YAML / Markdown, schémas Zod)
- Icônes : `@nuxt/icon` (Tabler, Simple Icons, collections maison), embarquées au build
- Audience : **Plausible**
- Service : **nginx** non-root dans **Docker**
- Qualité : **ESLint** (`@nuxt/eslint`), **Prettier**, CI **GitHub Actions** (obligatoire pour fusionner vers `main`)

## Documentation et MCP

Les serveurs MCP **Nuxt** et **Nuxt UI** sont disponibles. Les utiliser systématiquement :

- avant d'utiliser un composant Nuxt UI (props, slots, exemples) : `search-components`, `get-component`, `get-example` ;
- pour les icônes : `search-icons` ;
- pour la configuration Nuxt, Nuxt Content, les modules, le prérendu : outils du MCP Nuxt.

Tout changement visible se vérifie dans un **navigateur visible**, sur un port à part, jamais sur le serveur ni le profil de l'utilisateur : le **navigateur intégré** de l'application de bureau Claude (serveurs de `.claude/launch.json`), sinon le serveur MCP **Playwright** (`.mcp.json`), qui pilote Brave ([TESTING.md](docs/TESTING.md#vérification-par-claude-dans-le-navigateur)).

Ne jamais supposer une API de mémoire quand le MCP peut la confirmer : les versions évoluent vite (Nuxt, Nuxt UI, Nuxt Content, Tailwind).

## Skills

Les skills ne sont pas dans git : `bun run skills` (`scripts/install-skills.sh`) les télécharge dans `.claude/skills/`, depuis leurs dépôts d'origine à des commits épinglés. À lancer une fois, puis à chaque changement du script ; mettre à jour un skill, c'est changer son commit épinglé après relecture du diff du skill.

Ils s'utilisent selon la demande. Charger le skill avant de commencer, sans attendre qu'il soit nommé.

| Demande                                                                       | Skill                          |
| ----------------------------------------------------------------------------- | ------------------------------ |
| Créer ou modifier une page, une section, un composant ; accessibilité         | `frontend-ui-engineering`      |
| Finition visuelle, animation, transition, micro-interaction                   | `emil-design-eng`              |
| Geste, glisser, carrousel, interaction tactile, ressort                       | `apple-design`                 |
| Plusieurs éléments animés ensemble : décalage, enchaînement, entrée de groupe | `choreograph`                  |
| Animation saccadée, choix des propriétés animées, `will-change`               | `animation-performance`        |
| Bug dont la cause n'est pas évidente, `dev`, `generate` ou build en échec     | `debugging-and-error-recovery` |
| Lenteur, Core Web Vitals, poids des images ou de la vidéo                     | `performance-optimization`     |
| Fin d'une livraison `feat`, avant le dernier commit                           | `code-review-and-quality`      |
| Demande floue, où plusieurs interprétations changent le résultat              | `interview-me`                 |

- Uniquement sur demande explicite : `code-simplification`, `security-and-hardening`, `security-audit` (audit complet en six phases, rapports dans `reports/`, ignoré par git).
- Un skill s'applique à la tâche en cours : ignorer ses consignes d'accueil ou de présentation.
- **La documentation du projet prime sur un skill** : composants Nuxt UI et règles de `docs/DESIGN_SYSTEM.md` (formes arrondies, teintes d'activité, polices comprises), invariants de `docs/SECURITY.md`, vérifications de `docs/TESTING.md`. Un skill ne justifie ni nouvelle dépendance (React, Motion / Framer Motion…) ni écart à ces règles ; ses exemples React se transposent en Vue, Nuxt UI et CSS / WAAPI.
- Une petite modification (libellé, style, correction évidente) ne charge aucun skill.
- En fin de réponse, indiquer les skills utilisés (ou « aucun skill »).

## Conventions

Détail dans [`docs/CODE_STYLE.md`](docs/CODE_STYLE.md). L'essentiel :

- **Interface en français, traduction anglaise tenue à jour (non publiée)** ; le texte visible va dans `content/fr/` **et** `content/en/` (même structure, voir `docs/CONTENT.md#langues`), pas dans les composants. Le code le lit en `t.cle.sous.cle` (`const { t } = await useT('<collection>')`), sans jamais nommer de langue ; un lien interne construit par le code passe par un nom de route (`localePath`, `activityPath`).
- Code en anglais, URL et clés de contenu en français, **commentaires en français et rares**.
- Préférer les composants Nuxt UI aux composants maison ; réutiliser les composants listés dans `docs/DESIGN_SYSTEM.md`.
- `app.config.ts` ne garde que le thème Nuxt UI : icônes, liens et options d'une page vont dans son fichier de `content/` ; teintes d'activité par `color-mix`.
- Pas de `v-html` (erreur ESLint) : le Markdown du contenu passe par `<MDC>` ; toute nouvelle origine externe ajoutée à la CSP nginx.

## Commits

- Commiter l'avancement au fil de l'eau (une étape cohérente = un commit), au format Conventional Commits en français (`feat(scope): …`, `fix(scope): …`, `docs(scope): …`, `chore(bun): …`).
- Travailler sur `dev` ; `main` est la production.
- **Jamais de push. Jamais de ligne `Co-Authored-By`** ni autre mention de Claude dans les messages de commit.
- `CLAUDE.md` et `scripts/install-skills.sh` sont versionnés : une modification des conventions ou de la liste des skills se commite comme le reste.
- Jamais commités : `.claude/skills/`, `CLAUDE.local.md`, `.claude/settings.local.json` et tout fichier ignoré par git (ne jamais forcer un `git add -f`).
- Ne pas inclure dans un commit des modifications du dépôt qu'on n'a pas faites soi-même.

## Versions

- Versionnage **SemVer** ; source unique : le champ `version` de `package.json`.
- **Le type du commit se choisit d'après son effet sur le site livré** (ce que `generate` produit et que nginx sert), et la version en découle. Claude décide lui-même, à chaque livraison, sans attendre qu'on le lui demande.

| Type                                         | Quand                                                                                                                                                               | Version                        |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| `feat`                                       | nouvelle page, section, fonctionnalité, comportement ou contenu visible ajouté                                                                                      | **mineure** (1.1.0 → 1.2.0)    |
| `fix`                                        | correction visible (bogue, contenu faux, accessibilité), faille corrigée dans le site livré                                                                         | **corrective** (1.1.0 → 1.1.1) |
| `perf`                                       | site livré plus rapide ou plus léger                                                                                                                                | **corrective**                 |
| `build`                                      | dépendances, `Dockerfile`, nginx, config de build : **corrective** si ce qui est servi change (dépendance embarquée dans le site, image, en-têtes), sinon inchangée | corrective ou inchangée        |
| `refactor`                                   | code réécrit, site généré identique (sinon ce n'est pas un refactor)                                                                                                | inchangée                      |
| `style`                                      | mise en forme du code uniquement (Prettier) ; un changement d'apparence est un `feat` ou un `fix`                                                                   | inchangée                      |
| `test`, `docs`, `ci`, `chore`                | tests, documentation, outillage de dev (Vitest, Playwright, ESLint…), configuration Claude                                                                          | inchangée                      |
| `!` après le type, ou pied `BREAKING CHANGE` | changement incompatible : adresse publique supprimée ou renommée sans redirection                                                                                   | **majeure** (1.1.0 → 2.0.0)    |

- Une mise à jour de dépendances qui ne touche que l'outillage (Vitest, Playwright, ESLint, Prettier, types) reste un `chore(bun)` ; dès qu'une dépendance embarquée dans le site ou utilisée pour le générer change, c'est un `build(bun)`.
- En cas de doute sur l'effet, comparer le site généré avant et après (HTML, payloads, CSS, liste des fichiers).
- **Une version par livraison** : quand une demande produit plusieurs commits, incrémenter une seule fois, dans le **dernier commit du lot**, au niveau le plus haut des commits du lot (un `fix` et un `feat` donnent une mineure). Ce commit met à jour `package.json` **et** `CHANGELOG.md` (entrée datée, rubriques « Ajouts », « Modifications », « Corrections », en français, rédigées pour un visiteur ou un membre du bureau).
- Poser ensuite un **tag git local annoté** `vX.Y.Z` sur ce commit, sur `dev` (`git tag -a vX.Y.Z -m "Efrei Para X.Y.Z"`). Jamais de push : les tags partent avec `git push --follow-tags`.
- En fin de réponse, indiquer la version et sa raison en une ligne (« 1.1.1 : faille DOMPurify corrigée dans le site ») ou « version inchangée : rien de livré ne change ».

## Commandes

```bash
bun install
bun run skills        # skills Claude Code dans .claude/skills/ (une fois, puis à chaque changement du script)
bun dev               # développement sur http://localhost:3000
bun run lint          # ESLint (lint:fix pour corriger)
bun run test          # Vitest : logique pure et contenu
bun run test:e2e      # Playwright sur le site généré (après generate)
bun run test:e2e:headed  # les mêmes dans une fenêtre Brave visible
bun run test:all      # generate + test + test:e2e
bun run goals         # liste des Goals Plausible (docs/plausible/), après generate
bun run format        # Prettier sur tout le dépôt
bun run generate      # génère le site statique dans .output/public
bun run preview       # sert le site généré sur http://127.0.0.1:4173 (règles de nginx)
bun run docker:build  # image Docker à partir du .env
```

## Façon de travailler

- Faire ce qui est demandé, sans anticiper ce qui est listé « hors périmètre » dans `docs/PRD.md`.
- En fin de livraison : les vérifications de `docs/TESTING.md` doivent passer, puis résumer ce qui a été fait et ce qui reste.
- Si une règle de la documentation pose un problème technique, **le signaler et proposer une alternative avant de dévier**.
