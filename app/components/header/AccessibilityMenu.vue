<script setup lang="ts">
  // Menu des options d'accessibilité (en-tête, /bio) : bouton plein dès qu'une option proposée
  // diffère du réglage par défaut
  const props = withDefaults(
    defineProps<{
      /** Proposer les décorations de saison : seulement sur les pages qui les affichent */
      seasonal?: boolean
    }>(),
    { seasonal: true },
  )

  const { accessibility, accessibilityMenu } = await useNavigation()
  const { season } = await useSeason()
  const { features, toggle } = useAccessibility()

  type AccessibilityKey = Parameters<typeof toggle>[0]
  const accessibilityClass: Record<string, string> = {
    dyslexic: 'cursor-pointer font-open-dyslexic',
  }

  // Les décorations de saison ne se proposent que pendant une saison, avec son icône
  const shownAccessibility = computed(() =>
    accessibility.value
      .filter((item) => item.key !== 'seasonal' || (props.seasonal && season.value))
      .map((item) => ({
        ...item,
        key: item.key as AccessibilityKey,
        icon: item.key === 'seasonal' ? (season.value?.icon ?? item.icon) : item.icon,
      })),
  )

  const isMenuAdjusted = computed(() =>
    shownAccessibility.value.some((item) => isAdjusted(features.value, item.key)),
  )

  const accessibilityItems = computed(() => [
    shownAccessibility.value.map((item) => ({
      label: item.label,
      icon: item.icon,
      type: 'checkbox' as const,
      checked: features.value[item.key],
      onUpdateChecked: () => toggle(item.key),
      onSelect: (e: Event) => e.preventDefault(),
      class: accessibilityClass[item.key] ?? 'cursor-pointer',
    })),
  ])
</script>

<template>
  <UDropdownMenu :items="accessibilityItems">
    <UButton
      :icon="isMenuAdjusted ? accessibilityMenu.activeIcon : accessibilityMenu.icon"
      color="neutral"
      :variant="isMenuAdjusted ? 'solid' : 'ghost'"
      :aria-label="accessibilityMenu.label"
      class="p-2"
    />
  </UDropdownMenu>
</template>
