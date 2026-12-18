/**
 * Membres et membres en ligne du serveur Discord, lus dans /discord.json, un fichier du site :
 * au prérendu (chiffres du build, rangés dans le payload), puis de nouveau dans le navigateur, où
 * le conteneur le réécrit toutes les heures. Le navigateur du visiteur n'appelle jamais Discord.
 * Sans chiffres valides, `counts` reste celui du build, ou `null`.
 */
export const useDiscordCounts = async () => {
  const request = useAsyncData(
    'discord-counts',
    async () => {
      try {
        return parseDiscordCounts(await $fetch('/discord.json'))
      } catch {
        return null
      }
    },
    { default: () => null },
  )

  // Avant l'await : le composant n'est plus connu après
  onMounted(async () => {
    try {
      const fresh = parseDiscordCounts(await $fetch('/discord.json', { cache: 'no-cache' }))
      if (fresh) request.data.value = fresh
    } catch {
      // Fichier absent ou illisible : les chiffres du build restent
    }
  })

  const { data: counts } = await request
  return { counts }
}
