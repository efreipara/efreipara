<script setup lang="ts">
  import type { DiscordCounts } from '~/utils/discord'

  // Carte Discord de /bio, sur deux colonnes : texte et pastille « Rejoindre » à gauche,
  // membres et membres en ligne à droite (absents si Discord n'a pas répondu au build)
  type Forms = { one: string; other: string }
  const props = defineProps<{
    url: string
    name: string
    icon: string
    text: string
    action: string
    counts: DiscordCounts | null
    labels: { members: Forms; online: Forms }
  }>()

  const appConfig = useAppConfig()
  const { localeProperties } = useI18n()

  const figures = computed(() => {
    if (!props.counts) return []
    const number = new Intl.NumberFormat(localeProperties.value.language)
    return (['members', 'online'] as const).map((key) => ({
      key,
      value: number.format(props.counts![key]),
      label: props.counts![key] > 1 ? props.labels[key].other : props.labels[key].one,
    }))
  })
</script>

<template>
  <UPageCard
    :to="url"
    target="_blank"
    :title="name"
    :description="text"
    :icon="icon"
    variant="subtle"
    class="group bg-discord/10 ring-discord/25"
    :ui="{
      root: 'h-full rounded-2xl transition duration-200 active:scale-[0.98]',
      container: 'h-full flex-row gap-3 p-4 sm:p-4 lg:flex',
      wrapper: 'h-full min-w-0 flex-1',
      leading: 'bg-discord text-on-discord mb-auto size-10 justify-center rounded-xl',
      leadingIcon: 'size-5 text-current',
      title: 'mt-3 text-sm leading-tight font-semibold text-highlighted',
      description: 'mt-0.5 line-clamp-2 text-xs text-muted',
      footer: 'pt-3',
    }"
  >
    <template #footer>
      <!-- Icône de lien externe dans la pastille : le côté droit est pris par les chiffres -->
      <span
        class="bg-discord text-on-discord inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold"
      >
        {{ action }}
        <UIcon
          :name="appConfig.ui.icons.external"
          class="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </span>
    </template>
    <ul v-if="figures.length" class="flex w-2/5 shrink-0 flex-col justify-center gap-2">
      <li
        v-for="figure in figures"
        :key="figure.key"
        class="bg-default/70 flex flex-col rounded-xl px-3 py-2"
      >
        <span class="font-title text-highlighted text-2xl leading-none">{{ figure.value }}</span>
        <!-- Pastille grise ou verte devant chaque libellé, comme les invitations Discord : libellés
             alignés ; descendue d'un pixel pour se centrer sur les minuscules -->
        <span class="text-muted mt-1 flex items-center gap-1.5 text-xs">
          <span
            class="size-2 shrink-0 translate-y-px rounded-full"
            :class="figure.key === 'online' ? 'bg-success' : 'text-dimmed bg-current'"
            aria-hidden="true"
          />
          {{ figure.label }}
        </span>
      </li>
    </ul>
  </UPageCard>
</template>
