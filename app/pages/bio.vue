<script setup lang="ts">
  // Lien des bios Instagram et LinkedIn : profil du club et cartes de liens façon bento,
  // page autonome sans en-tête ni pied de page
  definePageMeta({
    layout: false,
  })

  const localePath = useLocalePath()
  const { t } = await useT('bio')
  const { club, maps, getSocial } = await useClub()
  const { activities } = await useActivities()
  const { events } = await useUpcomingEvents()
  const { colorModeButton } = await useNavigation()
  // Chiffres du club : ceux de l'accueil
  const { data: home } = await useContentData('home', {
    key: 'bio-stats',
    query: (q) => q.select('stats').first(),
  })

  // Couleur de marque de la pastille d'icône et de la pastille d'action des petits réseaux
  const brand: Record<string, string> = {
    linkedin: 'bg-linkedin text-on-linkedin',
    github: 'bg-github text-on-github dark:ring dark:ring-accented',
  }

  const instagram = computed(() => getSocial(t.instagram.key))
  const discord = computed(() => getSocial(t.discord.key))
  const { counts: discordCounts } = await useDiscordCounts()
  const smallSocials = computed(() =>
    (t.club.socials ?? []).flatMap((item) => {
      const network = getSocial(item.key)
      return network ? [{ ...item, ...network }] : []
    }),
  )
  const nextEvent = computed(() => events.value[0])
  // Chiffres retenus pour le profil, dans l'ordre de bio.yml
  const stats = computed(() =>
    (t.profile.stats ?? []).flatMap((key) => home.value?.stats?.find((s) => s.key === key) ?? []),
  )

  // Hauteur d'une rangée = largeur d'une colonne : cartes carrées, en 2 × 1 ou 2 × 2 sans ratio
  // 2 colonnes sur téléphone, 4 à partir de md : une carte carrée ne descend pas sous ~170 px
  const grid =
    'grid grid-cols-2 gap-3 auto-rows-[calc((100cqw-0.75rem)/2)] md:grid-cols-4 md:auto-rows-[calc((100cqw-2.25rem)/4)]'
</script>

<template>
  <div class="relative min-h-screen">
    <!-- Décorations de saison absentes de /bio : pas d'option pour elles -->
    <div class="absolute top-4 right-4 z-20 flex items-center gap-1">
      <HeaderAccessibilityMenu :seasonal="false" />
      <HeaderColorModeButton :labels="colorModeButton" class="p-2" />
    </div>

    <!-- Colonne étroite sur téléphone, bloc centré sous le profil à partir de md, profil à
         gauche à partir de xl : en dessous, la colonne du profil rognerait trop les cartes -->
    <div
      class="mx-auto max-w-md px-5 py-14 md:max-w-3xl xl:flex xl:max-w-6xl xl:gap-12 xl:px-8 xl:py-20"
    >
      <!-- Profil : en haut sur téléphone, colonne fixe à gauche sur grand écran -->
      <header class="xl:sticky xl:top-20 xl:w-64 xl:shrink-0 xl:self-start">
        <div
          class="bg-efreipara dark:ring-accented flex size-24 items-center justify-center rounded-full text-white xl:size-32 dark:ring"
        >
          <UIcon :name="t.profile.logoIcon" class="size-14 xl:size-18" aria-hidden="true" />
        </div>
        <h1 class="font-title text-highlighted title-ink mt-5 text-4xl xl:text-5xl">
          {{ t.profile.name }}
        </h1>
        <p class="text-muted mt-3 max-w-md text-pretty">{{ t.profile.description }}</p>
        <p class="text-muted mt-3 flex items-center gap-1.5 text-sm">
          <UIcon :name="t.profile.locationIcon" class="size-4" aria-hidden="true" />
          {{ t.profile.location }}
        </p>

        <ul v-if="stats.length" class="mt-6 flex max-w-md gap-8">
          <li v-for="stat in stats" :key="stat.key" class="min-w-0">
            <span class="font-title text-highlighted block text-2xl leading-none">
              {{ stat.title }}
            </span>
            <span class="text-muted mt-1 block text-xs leading-snug">{{ stat.description }}</span>
          </li>
        </ul>

        <UButton
          :to="localePath('index')"
          variant="primary"
          size="lg"
          class="mt-7"
          :label="t.profile.site.label"
          :trailing-icon="t.profile.site.icon"
        />
      </header>

      <div class="mt-12 min-w-0 flex-1 space-y-10 xl:mt-0">
        <section class="@container" aria-labelledby="bio-liens">
          <!-- Titre lu seulement : garde l'ordre des titres avant celui de l'événement (h3) -->
          <h2 id="bio-liens" class="sr-only">{{ t.links.title }}</h2>
          <ul :class="grid">
            <li v-if="instagram" class="col-span-2 row-span-2">
              <BioInstagramTile
                :url="instagram.url"
                :name="instagram.name"
                :icon="instagram.icon"
                :handle="t.instagram.handle"
                :action="t.instagram.action"
                :photos="t.instagram.photos"
              />
            </li>
            <li v-if="nextEvent" class="col-span-2 row-span-2">
              <BioEventTile :event="nextEvent" :label="t.event.label" />
            </li>
            <li v-if="discord" class="col-span-2">
              <BioDiscordTile
                :url="discord.url"
                :name="discord.name"
                :icon="discord.icon"
                :text="t.discord.text"
                :action="t.discord.action"
                :counts="discordCounts"
                :labels="{ members: t.discord.members, online: t.discord.online }"
              />
            </li>
            <li class="col-span-2">
              <BioPhotoTile
                split
                :to="localePath('rejoindre')"
                :title="t.join.title"
                :description="t.join.description"
                :icon="t.join.icon"
                icon-class="bg-inverted text-inverted"
                :image="t.join.image"
              />
            </li>
          </ul>
        </section>

        <section class="@container" aria-labelledby="bio-activites">
          <h2 id="bio-activites" class="text-highlighted mb-3 text-lg font-semibold">
            {{ t.activities.title }}
          </h2>
          <ul :class="grid">
            <li
              v-for="activity in activities"
              :key="activity.key"
              :class="activityClass(activity.key)"
            >
              <BioPhotoTile
                :to="activity.to"
                :title="activity.menu.label"
                :icon="activity.icon"
                icon-class="bg-tint-15 dark:bg-tint-20 text-activity"
                :image="`activites/${activity.key}`"
              />
            </li>
          </ul>
        </section>

        <section class="@container" aria-labelledby="bio-club">
          <h2 id="bio-club" class="text-highlighted mb-3 text-lg font-semibold">
            {{ t.club.title }}
          </h2>
          <ul :class="grid">
            <li class="col-span-2 row-span-2">
              <BioGalleryTile
                :title="t.club.gallery.title"
                :description="t.club.gallery.description"
                :icon="t.club.gallery.icon"
              />
            </li>
            <li>
              <BioTile
                :to="`mailto:${club.email}`"
                :title="t.club.email.title"
                :description="club.email"
                :icon="t.club.email.icon"
                icon-class="bg-inverted text-inverted"
                :action="t.club.email.action"
                action-class="bg-inverted text-inverted"
              />
            </li>
            <li>
              <BioTile
                :to="maps.google"
                :title="t.club.map.title"
                :description="t.club.map.description"
                :icon="t.club.map.icon"
                icon-class="bg-primary text-inverted"
                :action="t.club.map.action"
                action-class="bg-inverted text-inverted"
              />
            </li>
            <li v-for="social in smallSocials" :key="social.key">
              <BioTile
                :to="social.url"
                :title="social.name"
                :description="social.handle"
                :icon="social.icon"
                :icon-class="brand[social.key] ?? 'bg-inverted text-inverted'"
                :action="social.action"
                action-class="bg-inverted text-inverted"
              />
            </li>
          </ul>
        </section>

        <!-- Bannière de fin : le site mis en avant -->
        <section
          class="bg-efreipara relative overflow-hidden rounded-2xl p-6 text-white sm:p-8"
          aria-labelledby="bio-site"
        >
          <img
            src="~/assets/images/avion.svg"
            alt=""
            width="428"
            height="151"
            aria-hidden="true"
            class="pointer-events-none absolute -right-10 -bottom-4 w-64 opacity-25 sm:w-80"
          />
          <h2 id="bio-site" class="font-title relative text-2xl text-balance sm:text-3xl">
            {{ t.site.title }}
          </h2>
          <p class="relative mt-2 text-sm text-white/80">{{ t.site.description }}</p>
          <UButton
            :to="localePath('index')"
            variant="primary"
            class="text-navy-950 relative mt-5 bg-white"
            :label="t.site.label"
            :trailing-icon="t.site.icon"
          />
        </section>
      </div>
    </div>
  </div>
</template>
