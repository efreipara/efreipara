<script setup lang="ts">
  import type { EventItem } from '~/utils/event'

  // Grande carte du prochain événement de /bio : photo de l'activité, date, lieu, inscription
  const props = defineProps<{ event: EventItem; label: string }>()

  const { getIcon } = await useActivities()
  const { labels } = await useLabels()
  const { localeProperties } = useI18n()
  const { cdnImage } = useCdnAsset()

  // « vendredi 4 décembre · iFly Paris »
  const details = computed(() =>
    [
      formatEventWhen(props.event, labels.events.or, localeProperties.value.language),
      props.event.location,
    ]
      .filter(Boolean)
      .join(' · '),
  )
  const parts = computed(() =>
    props.event.date ? eventDateParts(props.event.date, localeProperties.value.language) : null,
  )
</script>

<template>
  <UPageCard
    variant="subtle"
    :class="activityClass(event.type)"
    :ui="{
      root: 'h-full overflow-hidden rounded-2xl',
      container: 'h-full gap-0 p-0 sm:p-0 lg:flex',
      wrapper: 'h-full w-full',
      header: 'relative mb-0 min-h-0 w-full flex-1 overflow-hidden',
      body: 'flex w-full flex-none flex-col gap-3 p-4',
    }"
  >
    <template #header>
      <img
        v-bind="cdnImage(`activites/${event.type}`, 'tile')"
        alt=""
        loading="lazy"
        class="absolute inset-0 h-full w-full object-cover"
      />
      <span
        class="bg-default/90 text-activity-strong absolute top-3 left-3 flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold backdrop-blur-sm"
      >
        <UIcon :name="getIcon(event.type)" class="size-4" aria-hidden="true" />
        {{ label }}
      </span>
    </template>
    <template #body>
      <div class="flex items-center gap-3">
        <!-- Pavé de date ; la date complète est lue dans le texte à côté -->
        <div
          class="bg-tint-15 dark:bg-tint-20 text-activity-strong flex size-12 shrink-0 flex-col items-center justify-center rounded-xl"
          aria-hidden="true"
        >
          <template v-if="parts">
            <span class="font-title text-xl leading-none">{{ parts.day }}</span>
            <span class="text-[0.625rem] font-semibold uppercase">{{ parts.month }}</span>
          </template>
          <UIcon v-else :name="labels.events.dateIcon" class="text-activity size-5" />
        </div>
        <div class="min-w-0">
          <h3 class="font-title text-highlighted leading-tight text-balance">{{ event.title }}</h3>
          <p class="text-muted truncate text-xs first-letter:uppercase">{{ details }}</p>
        </div>
      </div>
      <!-- data-goal-title : événement Plausible « Bio › Inscription », quel que soit l'événement -->
      <UButton
        v-if="event.url"
        :to="event.url"
        target="_blank"
        size="sm"
        variant="primary"
        class="self-start"
        :label="labels.events.register"
        :trailing-icon="labels.events.registerIcon"
        :aria-label="`${labels.events.register} : ${event.title}`"
        :data-goal-title="labels.events.register"
        data-goal-key="register"
      />
      <p v-else class="text-muted text-sm italic">{{ labels.events.soon }}</p>
    </template>
  </UPageCard>
</template>
