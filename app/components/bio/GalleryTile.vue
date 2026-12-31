<script setup lang="ts">
  // Grande carte galerie de /bio : photos des quatre derniers albums (photo du CDN de chaque album)
  const props = defineProps<{ title: string; description: string; icon: string }>()

  const localePath = useLocalePath()
  const appConfig = useAppConfig()
  const { cdnImage } = useCdnAsset()
  const { data: galerie } = await useContentData('galerie')

  const albums = computed(() => filterGallery(galerie.value?.items ?? [], null).slice(0, 4))
</script>

<template>
  <UPageCard
    :to="localePath('galerie')"
    :title="props.title"
    variant="subtle"
    class="group"
    :ui="{
      root: 'h-full overflow-hidden rounded-2xl transition duration-200 active:scale-[0.98]',
      container: 'h-full gap-0 p-2 sm:p-2 lg:flex',
      wrapper: 'h-full w-full',
      header: 'mb-0 grid min-h-0 w-full flex-1 grid-cols-2 grid-rows-2 gap-1.5',
      body: 'flex-none',
      title: 'sr-only',
      footer: 'w-full pt-0',
    }"
  >
    <template #header>
      <div v-for="album in albums" :key="album.url" class="overflow-hidden rounded-xl">
        <img
          v-bind="cdnImage(galleryFallbackPath(album), 'thumb')"
          alt=""
          loading="lazy"
          class="bg-elevated h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    </template>
    <template #footer>
      <div class="flex items-center gap-3 px-2 pt-3 pb-1">
        <span
          class="bg-inverted text-inverted flex size-10 shrink-0 items-center justify-center rounded-xl"
        >
          <UIcon :name="icon" class="size-5" aria-hidden="true" />
        </span>
        <span class="min-w-0 flex-1">
          <span class="text-highlighted block text-sm leading-tight font-semibold">
            {{ title }}
          </span>
          <span class="text-muted block truncate text-xs">{{ description }}</span>
        </span>
        <UIcon
          :name="appConfig.ui.icons.arrowRight"
          class="text-dimmed size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </div>
    </template>
  </UPageCard>
</template>
