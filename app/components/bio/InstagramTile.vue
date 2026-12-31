<script setup lang="ts">
  // Grande carte Instagram de /bio : mosaïque de 4 photos du CDN, compte et pastille « Suivre »
  defineProps<{
    url: string
    name: string
    icon: string
    handle: string
    action: string
    photos: string[]
  }>()

  const { cdnImage } = useCdnAsset()
</script>

<template>
  <UPageCard
    :to="url"
    target="_blank"
    :title="name"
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
      <div v-for="photo in photos" :key="photo" class="overflow-hidden rounded-xl">
        <img
          v-bind="cdnImage(photo, 'thumb')"
          alt=""
          loading="lazy"
          class="bg-elevated h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    </template>
    <template #footer>
      <div class="flex items-center gap-3 px-2 pt-3 pb-1">
        <span
          class="bg-instagram text-on-instagram flex size-10 shrink-0 items-center justify-center rounded-xl"
        >
          <UIcon :name="icon" class="size-5" aria-hidden="true" />
        </span>
        <span class="min-w-0 flex-1">
          <span class="text-highlighted block text-sm leading-tight font-semibold">{{ name }}</span>
          <span class="text-muted block truncate text-xs">{{ handle }}</span>
        </span>
        <span class="bg-instagram text-on-instagram rounded-full px-3 py-1 text-xs font-semibold">
          {{ action }}
        </span>
      </div>
    </template>
  </UPageCard>
</template>
