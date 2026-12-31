<script setup lang="ts">
  const { season } = await useSeason()
  const { features } = useAccessibility()

  const show = computed(() => !!season.value && features.value.seasonal)

  // Bandes d'un écran empilées sur toute la page : une page qui grandit en ajoute
  // sans déplacer les icônes déjà en vol. Plafond pour rester léger sur une longue page.
  const MAX_BANDS = 8
  const pageHeight = ref(0)
  const bands = ref(1)
  let observer: ResizeObserver | undefined

  onMounted(() => {
    // Hauteur de body : le décor, en position absolue, n'y compte pas
    observer = new ResizeObserver(() => {
      pageHeight.value = document.body.offsetHeight
      bands.value = Math.min(MAX_BANDS, Math.max(1, Math.ceil(pageHeight.value / innerHeight)))
    })
    observer.observe(document.body)
  })
  onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <ClientOnly>
    <!-- Sous l'en-tête et les menus (z-50), sans interaction ; rien avec « réduire les animations » -->
    <Transition
      enter-active-class="transition-opacity duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
      enter-from-class="opacity-0"
      leave-active-class="transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
      leave-to-class="opacity-0"
    >
      <div
        v-if="show && season"
        class="seasonal-decor pointer-events-none absolute inset-x-0 top-0 z-40 overflow-hidden motion-reduce:hidden print:hidden"
        :style="{ height: `${pageHeight}px` }"
        :data-season="season.key"
      >
        <SharedParachuteBg
          v-for="band in bands"
          :key="band"
          :band="band - 1"
          class="opacity-70"
          :icon="season.icon"
          :count="season.count"
          :color="season.color"
          :color-dark="season.colorDark"
          speed="slow"
          :size="{ min: 10, max: 20 }"
          :drift="40"
          :initial-presence="0.5"
        />
      </div>
    </Transition>
  </ClientOnly>
</template>
