<script setup lang="ts">
  // Carte photo de /bio : photo du CDN en fond, pastille d'icône et libellé en bas
  // (activités), ou texte à gauche et photo à droite avec `split` (adhésion)
  defineProps<{
    to: string
    title: string
    description?: string
    icon: string
    /** Fond et couleur de la pastille d'icône */
    iconClass: string
    image: string
    split?: boolean
  }>()

  const appConfig = useAppConfig()
  const { cdnImage } = useCdnAsset()
</script>

<template>
  <!-- isolate : la photo passe sous le texte, et le lien de la carte (UPageCard :to) reste au-dessus -->
  <UPageCard
    :to="to"
    :title="title"
    variant="subtle"
    class="group"
    :ui="{
      root: 'h-full overflow-hidden rounded-2xl transition duration-200 active:scale-[0.98]',
      container: 'relative isolate h-full gap-0 p-0 sm:p-0 lg:flex',
      wrapper: `h-full ${split ? 'w-1/2 p-4' : 'w-full p-2'}`,
      body: `flex h-full w-full flex-col ${split ? 'justify-between' : 'justify-end'}`,
    }"
  >
    <div
      class="absolute inset-y-0 right-0 -z-10 overflow-hidden"
      :class="split ? 'w-1/2 p-2 pl-0' : 'left-0'"
    >
      <img
        v-bind="cdnImage(image, 'tile')"
        alt=""
        loading="lazy"
        class="bg-elevated h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        :class="split ? 'rounded-xl' : ''"
      />
    </div>

    <template #body>
      <template v-if="split">
        <span class="flex size-10 items-center justify-center rounded-xl" :class="iconClass">
          <UIcon :name="icon" class="size-5" aria-hidden="true" />
        </span>
        <span>
          <span class="font-title text-highlighted block text-xl leading-tight text-balance">
            {{ title }}
          </span>
          <span v-if="description" class="text-muted mt-1 block text-xs">{{ description }}</span>
        </span>
      </template>
      <span
        v-else
        class="bg-default/90 text-highlighted relative flex items-center gap-2 self-start rounded-xl py-1.5 pr-3 pl-1.5 text-sm font-semibold backdrop-blur-sm"
      >
        <span class="flex size-7 items-center justify-center rounded-lg" :class="iconClass">
          <UIcon :name="icon" class="size-4" aria-hidden="true" />
        </span>
        {{ title }}
      </span>
    </template>

    <!-- Sur une photo pleine, la pastille suffit à signaler le lien -->
    <UIcon
      v-if="split"
      :name="appConfig.ui.icons.arrowRight"
      class="text-dimmed absolute top-4 right-[calc(50%+1rem)] size-4 transition-transform duration-200 group-hover:translate-x-0.5"
      aria-hidden="true"
    />
  </UPageCard>
</template>
