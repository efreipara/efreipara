#!/bin/sh
# Chiffres du serveur Discord de /bio, relus toutes les heures sans rebuild. Lancé par l'entrypoint
# de l'image (utilisateur nginx), en arrière-plan. Seuls les deux nombres sont écrits, dans
# /tmp/discord/discord.json, que nginx sert à la place du fichier du build : le navigateur du
# visiteur ne lit que ce fichier, jamais Discord. Sans réponse, le dernier fichier reste.

dir=/tmp/discord

# Code de l'invitation écrit au build (club.yml, scripts/discord-invite.ts), hors du site servi :
# rien à faire sans lui
code=$(cat /etc/efreipara/discord-invite 2>/dev/null)
printf '%s' "$code" | grep -Eq '^[A-Za-z0-9_-]+$' || exit 0
mkdir -p "$dir" || exit 0

refresh() {
  body=$(wget -q -T 10 -O - "https://discord.com/api/v10/invites/$code?with_counts=true") || return
  members=$(printf '%s' "$body" | grep -o '"approximate_member_count": *[0-9]*' | grep -o '[0-9]*$')
  online=$(printf '%s' "$body" | grep -o '"approximate_presence_count": *[0-9]*' | grep -o '[0-9]*$')
  [ -n "$members" ] && [ -n "$online" ] || return
  printf '{"members":%s,"online":%s}\n' "$members" "$online" \
    >"$dir/discord.json.tmp" && mv "$dir/discord.json.tmp" "$dir/discord.json"
}

(
  while :; do
    refresh
    sleep 3600
  done
) >/dev/null 2>&1 &
