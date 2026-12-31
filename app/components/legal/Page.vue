<script setup lang="ts">
  import type { ContentItem } from '~/composables/useT'

  // lang : langue du texte, celle de la page sauf repli sur la langue par défaut
  const props = defineProps<{ page: ContentItem<'legal'>; lang: string }>()

  const appConfig = useAppConfig()
  const { labels } = await useLabels()
  const { locale, localeProperties } = useI18n()
  const isFallback = computed(() => props.lang !== locale.value)
  const toc = computed(() => props.page.body?.toc?.links ?? [])

  // Les liens du sommaire et des titres (ancres de Nuxt UI) font un router.push('#id') : interceptés
  // avant, pour un défilement doux sans « # » dans l'adresse ; le menu se referme sur téléphone
  const { scrollToId } = useSmoothScroll()
  const tocOpen = ref(false)
  const root = useTemplateRef('root')
  let menuObserver: ResizeObserver | undefined

  // Sur téléphone, le menu fait remonter le texte en se repliant : attendre qu'il n'ait plus de
  // hauteur, sa durée réelle dépend de l'appareil. Rouvert entre-temps, le défilement est abandonné.
  const afterMenuClosed = (callback: () => void) => {
    menuObserver?.disconnect()
    const menu = root.value?.querySelector<HTMLElement>('[data-slot="content"][data-state]')
    if (!menu?.offsetHeight) return callback()
    const observer = new ResizeObserver(() => {
      if (menu.offsetHeight && !tocOpen.value) return
      observer.disconnect()
      if (!tocOpen.value) callback()
    })
    observer.observe(menu)
    menuObserver = observer
  }
  onBeforeUnmount(() => menuObserver?.disconnect())

  const onAnchorClick = (event: MouseEvent) => {
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]')
    if (!link) return
    event.preventDefault()
    event.stopPropagation()
    const id = decodeURIComponent(link.hash.slice(1))
    tocOpen.value = false
    afterMenuClosed(() => scrollToId(id, { focus: true }))
  }

  // Titre et description du front-matter
  useSeo(seoKeyFromPath(props.page.path), () => ({
    title: props.page.title,
    description: props.page.description,
  }))
</script>

<template>
  <div ref="root" :lang="isFallback ? lang : undefined">
    <SharedPageHero
      :headline="labels.legal.headline"
      :title="page.title"
      :description="page.description"
    />
    <UContainer class="py-12 sm:py-16">
      <UAlert
        v-if="isFallback && labels.legal.untranslated"
        :lang="locale"
        :title="labels.legal.untranslated"
        :icon="appConfig.ui.icons.info"
        color="neutral"
        variant="subtle"
        class="mb-8 rounded-2xl"
      />
      <!-- Texte sur 7 colonnes, sommaire collant sur 3 ; sur téléphone, sommaire repliable au-dessus -->
      <UPage :ui="{ center: 'lg:col-span-7', right: 'lg:col-span-3' }">
        <div
          class="legal-content select-text [&_h2]:outline-none [&_h2:first-child]:mt-0 [&_h3]:outline-none"
          @click.capture="onAnchorClick"
        >
          <ContentRenderer :value="page" />
        </div>
        <div
          v-if="page.updatedAt"
          class="border-default text-muted mt-12 border-t pt-6 text-sm select-text"
        >
          {{ labels.legal.updatedAt }}
          {{ formatLongDate(page.updatedAt, localeProperties.language) }}
        </div>
        <template v-if="toc.length" #right>
          <UContentToc
            v-model:open="tocOpen"
            :title="labels.legal.toc"
            :links="toc"
            highlight
            :ui="{ root: 'lg:h-fit', container: 'lg:pt-0' }"
            @click.capture="onAnchorClick"
          />
        </template>
      </UPage>
    </UContainer>
  </div>
</template>
