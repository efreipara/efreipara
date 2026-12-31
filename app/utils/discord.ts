export interface DiscordCounts {
  members: number
  online: number
}

// Code d'une invitation tiré de son adresse : discord.gg/<code> ou discord.com/invite/<code>
export const discordInviteCode = (url: string) => {
  let parsed: URL
  try {
    parsed = new URL(url)
  } catch {
    return null
  }
  const host = parsed.hostname.replace(/^www\./, '')
  const [first, second] = parsed.pathname.split('/').filter(Boolean)
  const code =
    host === 'discord.gg'
      ? first
      : ['discord.com', 'discordapp.com'].includes(host) && first === 'invite'
        ? second
        : undefined
  return code && /^[\w-]+$/.test(code) ? code : null
}

// API publique des invitations, sans jeton : nombres approximatifs de membres et de membres en ligne
export const discordInviteApi = (code: string) =>
  `https://discord.com/api/v10/invites/${code}?with_counts=true`

// Fichier /discord.json du site (build, puis réécrit par le conteneur) : null sans chiffres valides
export const parseDiscordCounts = (data: unknown): DiscordCounts | null => {
  if (!data || typeof data !== 'object') return null
  const { members, online } = data as Record<string, unknown>
  if (!Number.isInteger(members) || !Number.isInteger(online)) return null
  if ((members as number) < 1 || (online as number) < 0) return null
  return { members: members as number, online: online as number }
}

// Seuls les deux nombres sont gardés de la réponse (elle nomme aussi l'auteur de l'invitation)
export const discordInviteCounts = (data: unknown): DiscordCounts | null => {
  if (!data || typeof data !== 'object') return null
  const { approximate_member_count: members, approximate_presence_count: online } = data as Record<
    string,
    unknown
  >
  if (typeof members !== 'number' || typeof online !== 'number') return null
  if (!Number.isInteger(members) || !Number.isInteger(online) || members < 1 || online < 0)
    return null
  return { members, online }
}
