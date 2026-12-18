import { queryCollection } from '@nuxt/content/server'
import { discordInviteApi, discordInviteCode, discordInviteCounts } from '../../app/utils/discord'
import { DEFAULT_LOCALE, localizedCollection } from '../../app/utils/locales'

// Chiffres du serveur Discord de /bio, prérendus au generate (nitro.prerender.routes). En
// production, le conteneur réécrit ce fichier toutes les heures (nginx/discord-counts.sh) : le
// navigateur du visiteur ne lit que ce fichier, jamais Discord. Seulement les deux nombres.
export default defineEventHandler(async (event) => {
  const club = await queryCollection(event, localizedCollection('club', DEFAULT_LOCALE)).first()
  const code = discordInviteCode(club?.socials.find((s) => s.key === 'discord')?.url ?? '')

  let counts = null
  if (code) {
    try {
      counts = discordInviteCounts(await $fetch(discordInviteApi(code), { timeout: 5000 }))
    } catch {
      // Discord injoignable ou limite de débit : fichier sans chiffres, la carte s'en passe
    }
  }

  setHeader(event, 'Content-Type', 'application/json; charset=utf-8')
  return { members: counts?.members ?? null, online: counts?.online ?? null }
})
