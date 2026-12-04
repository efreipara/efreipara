#!/usr/bin/env bash
# Installe les skills Claude Code du projet dans .claude/skills/, ignoré par git. Chaque skill vient de son dépôt
# d'origine à un commit épinglé : changer un commit, c'est relire le diff du skill avant de commiter. Rien de ce
# qui est téléchargé n'est exécuté.
#
# Sources, toutes sous licence MIT : addyosmani/agent-skills (Addy Osmani), emilkowalski/skills (Emil Kowalski),
# cloudflare/security-audit-skill (Cloudflare, Inc.). Le tableau « demande → skill » est dans CLAUDE.md.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DEST="$ROOT/.claude"

ADDY="addyosmani/agent-skills|57d90c8b288b6d87787e6451f24af6e095ef4488"
EMIL="emilkowalski/skills|f2a50de0df80919bea4a498af1c7d2b38bce5ebf"
CLOUDFLARE="cloudflare/security-audit-skill|c1c8a8c1471069fb0e188eeaff69b8e8db6564a8"

# dépôt | commit | chemin du skill dans le dépôt (skills/<nom>, copié sous .claude/skills/)
SOURCES=(
  "$ADDY|skills/code-review-and-quality"
  "$ADDY|skills/code-simplification"
  "$ADDY|skills/debugging-and-error-recovery"
  "$ADDY|skills/frontend-ui-engineering"
  "$ADDY|skills/interview-me"
  "$ADDY|skills/performance-optimization"
  "$ADDY|skills/security-and-hardening"
  "$EMIL|skills/animation-performance"
  "$EMIL|skills/apple-design"
  "$EMIL|skills/choreograph"
  "$EMIL|skills/emil-design-eng"
  "$CLOUDFLARE|skills/security-audit"
)

WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

fetch() {
  local repo="$1" sha="$2" dir="$WORK/${1//\//_}-$2"
  if [ ! -d "$dir" ]; then
    git init -q "$dir"
    # Un fetch par SHA complet : git vérifie le contenu reçu contre ce hash ; sans les blobs d'abord,
    # pour ne télécharger que skills/.
    git -C "$dir" -c core.hooksPath=/dev/null fetch -q --depth 1 --filter=blob:none "https://github.com/$repo.git" "$sha"
    git -C "$dir" sparse-checkout set --no-cone /skills/ >/dev/null
    git -C "$dir" -c core.hooksPath=/dev/null -c advice.detachedHead=false checkout -q FETCH_HEAD
  fi
  echo "$dir"
}

for entry in "${SOURCES[@]}"; do
  IFS='|' read -r repo sha path <<<"$entry"
  dir="$(fetch "$repo" "$sha")"
  target="$DEST/skills/$(basename "$path")"
  if [ ! -f "$dir/$path/SKILL.md" ]; then
    echo "Introuvable : $repo@$sha $path" >&2
    exit 1
  fi
  mkdir -p "$(dirname "$target")"
  rm -rf "${target:?}"
  cp -R "$dir/$path" "$target"
  echo "${target#"$ROOT"/}  <-  $repo@${sha:0:7} $path"
done
