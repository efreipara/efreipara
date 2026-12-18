<script setup lang="ts">
  // Carte de lien de /bio : pastille d'icône colorée en haut, nom et ligne secondaire en bas,
  // pastille d'action facultative (« Suivre »). Toute la carte est le lien (UPageCard :to).
  const props = defineProps<{
    title: string
    description?: string
    icon: string
    /** Fond et couleur de la pastille d'icône : couleur de marque ou teinte d'activité */
    iconClass: string
    to: string
    action?: string
    actionClass?: string
  }>()

  const appConfig = useAppConfig()
  const external = computed(() => /^(https:|mailto:)/.test(props.to))
</script>

<template>
  <UPageCard
    :to="to"
    :target="external ? '_blank' : undefined"
    :title="title"
    :description="description"
    :icon="icon"
    variant="subtle"
    class="group"
    :ui="{
      root: 'h-full rounded-2xl transition duration-200 active:scale-[0.98]',
      container: 'h-full gap-0 p-4 sm:p-4 lg:flex',
      wrapper: 'h-full min-w-0 w-full',
      leading: `mb-auto size-10 justify-center rounded-xl ${iconClass}`,
      leadingIcon: 'size-5 text-current',
      title: 'mt-3 text-sm leading-tight font-semibold text-highlighted text-balance',
      description: 'mt-0.5 line-clamp-2 text-xs text-muted',
      footer: 'pt-3',
    }"
  >
    <UIcon
      :name="external ? appConfig.ui.icons.external : appConfig.ui.icons.arrowRight"
      class="text-dimmed absolute top-4 right-4 size-4 transition-transform duration-200"
      :class="
        external
          ? 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
          : 'group-hover:translate-x-0.5'
      "
      aria-hidden="true"
    />
    <template v-if="action" #footer>
      <span class="rounded-full px-3 py-1 text-xs font-semibold" :class="actionClass">
        {{ action }}
      </span>
    </template>
  </UPageCard>
</template>
