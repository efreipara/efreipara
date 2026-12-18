import { z } from '@nuxt/content'
import { ACTIVITY_KEYS } from './app/utils/activities'
import { isMonthDay } from './app/utils/season'

const activity = z.enum(ACTIVITY_KEYS)

// Bouton dont seul le libellé et l'icône viennent du contenu
const link = z.object({ label: z.string(), icon: z.string() })

// Destination d'un lien : https:, mailto:, chemin du site ou ancre ; jamais javascript: ni data:
const href = z.string().regex(/^(https:\/\/|mailto:|\/(?!\/)|#)/)

// Rôle d'un bouton d'appel à l'action (variantes de UButton dans app.config.ts), principal par défaut
const buttonRole = z.enum(['primary', 'secondary']).optional()

// Photo du CDN : chemin sans largeur ni extension (activites/carrousel/tandem-4), voir docs/CONTENT.md
const cdnImage = z
  .string()
  .regex(/^[a-z0-9-]+(\/[a-z0-9-]+)*$/, 'chemin du CDN sans largeur ni extension')

// Encadré d'aide en bas de Documents et FAQ
const helpCta = z.object({
  title: z.string(),
  description: z.string(),
  buttons: z.array(z.enum(['discord', 'instagram', 'github'])),
})

// Sources et schémas des collections : enveloppés par defineCollection dans content.config.ts,
// importés tels quels par les tests de contenu (defineCollection ne fonctionne que dans Nuxt).
export const collections = {
  home: {
    type: 'data' as const,
    source: 'pages/home.yml',
    schema: z.object({
      hero: z.object({
        links: z.array(
          z.object({ label: z.string(), to: href, icon: z.string(), variant: buttonRole }),
        ),
        scrollIcon: z.string(),
        video: z.object({ pause: link, play: link }),
      }),
      about: z.object({
        headline: z.string(),
        title: z.string(),
        paragraphs: z.array(z.string()),
      }),
      stats: z.array(
        z.object({
          key: z.string(),
          title: z.string(),
          description: z.string(),
          icon: z.string(),
        }),
      ),
      activites: z.object({
        headline: z.string(),
        title: z.string(),
        cardLink: z.string(),
        link: z.object({
          label: z.string(),
          to: href,
        }),
      }),
      why: z.object({
        headline: z.string(),
        title: z.string(),
        image: cdnImage,
        alt: z.string(),
        items: z.array(
          z.object({
            title: z.string(),
            description: z.string(),
            icon: z.string(),
            type: activity,
          }),
        ),
      }),
      events: z.object({ headline: z.string(), title: z.string() }),
      albums: z.object({
        headline: z.string(),
        title: z.string(),
        link: z.object({ label: z.string(), to: href }),
      }),
      partners: z.object({ headline: z.string(), title: z.string() }),
    }),
  },
  galerie: {
    type: 'data' as const,
    source: 'pages/galerie.yml',
    schema: z.object({
      hero: z.object({
        headline: z.string(),
        title: z.string(),
        description: z.string(),
        linkLabel: z.string(),
        linkSourceLabel: z.string(),
        allLabel: z.string(),
      }),
      count: z.object({ one: z.string(), other: z.string() }),
      albumIcons: z.object({ date: z.string(), location: z.string() }),
      items: z.array(
        z.object({
          title: z.string(),
          type: activity,
          date: z.string().date(),
          location: z.string(),
          url: href,
          photo: z.string().optional(),
          source: z.string().optional(),
        }),
      ),
    }),
  },
  activitesIndex: {
    type: 'data' as const,
    source: 'pages/activites.yml',
    schema: z.object({
      hero: z.object({
        headline: z.string(),
        title: z.string(),
        description: z.string(),
      }),
    }),
  },
  activites: {
    type: 'data' as const,
    source: 'pages/activites/*.yml',
    schema: z.object({
      title: z.string(),
      description: z.string(),
      label: z.string(),
      alt: z.string(),
      icon: z.string(),
      galleryLabel: z.string().optional(),
      menu: z.object({ label: z.string(), description: z.string() }),
      card: z.object({ title: z.string(), description: z.string() }),
      section: z.object({
        title: z.string(),
        description: z.string(),
        linkLabel: z.string(),
        features: z.array(
          z.object({ title: z.string(), description: z.string(), icon: z.string() }),
        ),
      }),
      // multipleOf(1) et non int() : Content type un champ « integer » en colonne TEXT, et le
      // nombre revient en texte après une navigation interne
      imageCount: z.number().min(0).multipleOf(1).optional(),
      intro: z.array(z.string()).optional(),
      features: z
        .array(z.object({ title: z.string(), description: z.string(), icon: z.string() }))
        .optional(),
      stats: z
        .array(z.object({ value: z.string(), label: z.string(), icon: z.string() }))
        .optional(),
      steps: z
        .array(z.object({ title: z.string(), description: z.string(), icon: z.string() }))
        .optional(),
      requirements: z
        .array(
          z.object({ icon: z.string(), label: z.string(), description: z.string().optional() }),
        )
        .optional(),
    }),
  },
  legal: {
    type: 'page' as const,
    // path = /<slug> (/rgpd…), lu par useContentData('legal', { query: (q) => q.path(…) })
    source: { include: 'pages/legal/*.md', prefix: '/' },
    schema: z.object({
      title: z.string(),
      description: z.string(),
      updatedAt: z.string().date().optional(),
    }),
  },
  faq: {
    type: 'data' as const,
    source: 'pages/faq.yml',
    schema: z.object({
      headline: z.string(),
      title: z.string(),
      description: z.string(),
      count: z.object({ one: z.string(), other: z.string() }),
      helpcta: helpCta.optional(),
      categories: z.array(
        z.object({
          name: z.string(),
          color: z.string().optional(),
          icon: z.string(),
          questions: z.array(
            z.object({
              question: z.string(),
              answer: z.string(),
              buttons: z
                .array(
                  z.object({
                    label: z.string(),
                    to: href,
                    icon: z.string().optional(),
                    target: z.string().optional(),
                  }),
                )
                .optional(),
            }),
          ),
        }),
      ),
    }),
  },
  documents: {
    type: 'data' as const,
    source: 'pages/documents.yml',
    schema: z.object({
      headline: z.string(),
      title: z.string(),
      description: z.string(),
      count: z.object({ one: z.string(), other: z.string() }),
      helpcta: helpCta.optional(),
      categories: z.array(
        z.object({
          name: z.string(),
          description: z.string(),
          icon: z.string().optional(),
          color: z.string().optional(),
          documents: z.array(
            z.object({
              title: z.string(),
              description: z.string(),
              url: href,
              icon: z.string().optional(),
              type: z.enum(['internal', 'external']),
            }),
          ),
        }),
      ),
    }),
  },
  contact: {
    type: 'data' as const,
    source: 'pages/contact.yml',
    schema: z.object({
      hero: z.object({
        headline: z.string(),
        title: z.string(),
        description: z.string(),
      }),
      email: z.object({
        title: z.string(),
        description: z.string(),
        buttonLabel: z.string(),
        icon: z.string(),
      }),
      socials: z.object({
        title: z.string(),
        description: z.string(),
        icon: z.string(),
      }),
      address: z.object({
        title: z.string(),
        description: z.string(),
        icon: z.string(),
        buttons: z.object({
          google: link,
          apple: link,
          waze: link,
        }),
      }),
      support: z.object({
        title: z.string(),
        description: z.string(),
        icon: z.string(),
        buttons: z.object({
          github: z.string(),
          email: z.string(),
        }),
      }),
    }),
  },
  cta: {
    type: 'data' as const,
    source: 'global/cta.yml',
    schema: z.object({
      title: z.string(),
      description: z.string(),
      image: cdnImage,
      alt: z.string(),
      links: z.array(
        z.object({
          label: z.string(),
          to: href,
          icon: z.string(),
          variant: buttonRole,
        }),
      ),
    }),
  },
  club: {
    type: 'data' as const,
    source: 'global/club.yml',
    schema: z.object({
      email: z.string().email(),
      address: z.string(),
      maintainerEmail: z.string().email(),
      socials: z.array(
        z.object({ key: z.string(), name: z.string(), icon: z.string(), url: z.string().url() }),
      ),
      github: z.object({ repo: z.string().url(), issues: z.string().url() }),
    }),
  },
  labels: {
    type: 'data' as const,
    source: 'global/labels.yml',
    schema: z.object({
      banner: z.object({
        title: z.string(),
        titleAt: z.string(),
        more: z.string(),
        moreLabel: z.object({ one: z.string(), other: z.string() }),
        close: z.string(),
      }),
      events: z.object({
        register: z.string(),
        registerIcon: z.string(),
        info: z.string(),
        soon: z.string(),
        or: z.string(),
        dateIcon: z.string(),
        locationIcon: z.string(),
      }),
      socialLink: z.string(),
      goalZones: z.object({ header: z.string(), footer: z.string(), banner: z.string() }),
      activity: z.object({
        goTo: z.string(),
        features: z.string(),
        steps: z.string(),
        requirements: z.string(),
        partners: z.string(),
        events: z.string(),
        photo: z.string(),
        headlines: z.object({
          features: z.string(),
          steps: z.string(),
          requirements: z.string(),
          partners: z.string(),
          events: z.string(),
        }),
      }),
      helpCta: z.object({ github: z.string() }),
      legal: z.object({
        headline: z.string(),
        toc: z.string(),
        updatedAt: z.string(),
        // Note au-dessus d'une page légale non traduite (texte de la langue par défaut)
        untranslated: z.string().optional(),
      }),
      error: z.object({
        home: z.string(),
        report: z.string(),
        messages: z
          .record(z.string(), z.object({ title: z.string(), description: z.string() }))
          .refine((messages) => 'default' in messages, 'message `default` manquant'),
      }),
    }),
  },
  events: {
    type: 'data' as const,
    source: 'global/events.yml',
    schema: z.object({
      items: z.array(
        z
          .object({
            title: z.string(),
            location: z.string().optional(),
            date: z.string().date().optional(),
            months: z
              .array(z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'mois au format AAAA-MM'))
              .nonempty()
              .optional(),
            type: activity,
            url: href.optional(),
          })
          .refine(
            (event) => (event.date === undefined) !== (event.months === undefined),
            'indiquer `date` (jour fixé) ou `months` (mois possibles), pas les deux',
          )
          .refine(
            (event) =>
              !event.months || event.months.every((m, i, all) => i === 0 || all[i - 1]! < m),
            '`months` en ordre croissant, sans doublon',
          ),
      ),
    }),
  },
  seasons: {
    type: 'data' as const,
    source: 'global/seasons.yml',
    schema: z.object({
      items: z.array(
        z.object({
          key: z.string(),
          start: z.string().refine(isMonthDay, 'jour au format MM-JJ'),
          end: z.string().refine(isMonthDay, 'jour au format MM-JJ'),
          icon: z.string(),
          count: z.number().int().positive(),
          color: z.string(),
          colorDark: z.string().optional(),
        }),
      ),
    }),
  },
  partners: {
    type: 'data' as const,
    source: 'global/partners.yml',
    schema: z.object({
      items: z.array(
        z.object({
          name: z.string(),
          icon: z.string().optional(),
          logo: z.string().optional(),
          url: href,
          activites: z.array(activity).optional(),
        }),
      ),
    }),
  },
  rejoindre: {
    type: 'data' as const,
    source: 'pages/rejoindre.yml',
    schema: z.object({
      hero: z.object({
        headline: z.string(),
        title: z.string(),
        description: z.string(),
      }),
      alert: z.object({
        title: z.string(),
        description: z.string(),
        actionLabel: z.string(),
      }),
      why: z.object({
        headline: z.string(),
        title: z.string(),
        image: cdnImage,
        alt: z.string(),
        features: z.array(
          z.object({
            title: z.string(),
            description: z.string(),
            icon: z.string(),
            type: activity,
          }),
        ),
      }),
      options: z.array(
        z.object({
          title: z.string(),
          description: z.string(),
          icon: z.string(),
          link: href,
          linkText: z.string(),
          type: activity,
          slug: z.string(),
          ogImage: z.string(),
        }),
      ),
    }),
  },
  qr: {
    type: 'data' as const,
    source: 'pages/qr.yml',
    schema: z.object({
      alt: z.string(),
      home: z.object({ label: z.string(), icon: z.string() }),
      fullscreen: z.object({
        enterLabel: z.string(),
        exitLabel: z.string(),
        enterIcon: z.string(),
        exitIcon: z.string(),
      }),
    }),
  },
  bio: {
    type: 'data' as const,
    source: 'pages/bio.yml',
    schema: z.object({
      aliases: z.array(z.string().regex(/^[a-z0-9-]+$/, 'adresse courte sans « / »')),
      profile: z.object({
        name: z.string(),
        description: z.string(),
        location: z.string(),
        locationIcon: z.string(),
        logoIcon: z.string(),
        stats: z.array(z.string()),
        site: link,
      }),
      instagram: z.object({
        key: z.string(),
        handle: z.string(),
        action: z.string(),
        photos: z.array(cdnImage).length(4),
      }),
      discord: z.object({
        key: z.string(),
        handle: z.string(),
        action: z.string(),
        text: z.string(),
        members: z.object({ one: z.string(), other: z.string() }),
        online: z.object({ one: z.string(), other: z.string() }),
      }),
      links: z.object({ title: z.string() }),
      event: z.object({ label: z.string() }),
      join: z.object({
        title: z.string(),
        description: z.string(),
        icon: z.string(),
        image: cdnImage,
      }),
      activities: z.object({ title: z.string() }),
      club: z.object({
        title: z.string(),
        gallery: z.object({ title: z.string(), description: z.string(), icon: z.string() }),
        email: z.object({ title: z.string(), action: z.string(), icon: z.string() }),
        map: z.object({
          title: z.string(),
          description: z.string(),
          action: z.string(),
          icon: z.string(),
        }),
        socials: z.array(z.object({ key: z.string(), handle: z.string(), action: z.string() })),
      }),
      site: z.object({
        title: z.string(),
        description: z.string(),
        label: z.string(),
        icon: z.string(),
      }),
    }),
  },
  redirects: {
    type: 'data' as const,
    source: 'pages/redirects.yml',
    schema: z.object({
      form: z.object({
        redirectText: z.string(),
        buttonLabel: z.string(),
      }),
      socials: z.record(
        z.string(),
        z.object({
          title: z.string(),
          redirectText: z.string(),
          buttonLabel: z.string(),
        }),
      ),
    }),
  },
  navigation: {
    type: 'data' as const,
    source: 'global/navigation.yml',
    schema: z.object({
      logo: z.object({ label: z.string() }),
      headerSocials: z.array(z.string()),
      accessibilityMenu: z.object({ label: z.string(), icon: z.string(), activeIcon: z.string() }),
      accessibility: z.array(
        z.object({
          key: z.string(),
          label: z.string(),
          icon: z.string(),
        }),
      ),
      activitiesIndex: z.object({
        label: z.string(),
        to: href,
        icon: z.string(),
      }),
      pages: z.array(
        z.object({
          label: z.string(),
          to: href,
          icon: z.string().optional(),
          header: z.number().optional(),
        }),
      ),
      footer: z.object({
        activities: z.string(),
        club: z.string(),
        social: z.string(),
        legal: z.string(),
        copyright: z.string(),
        code: z.object({
          label: z.string(),
          changelog: z.string(),
          changelogGoal: z.string(),
          license: z.string(),
          url: z.string().url(),
        }),
        content: z.object({ label: z.string(), license: z.string(), url: z.string().url() }),
        media: z.string(),
        partnerLogos: z.string(),
        school: z.object({ label: z.string(), url: z.string().url() }),
      }),
      menuButton: z.object({ open: z.string(), close: z.string() }),
      colorModeButton: z.object({ light: z.string(), dark: z.string() }),
      // Lien vers l'autre langue : texte court (« EN ») et nom lu dans la langue de destination
      languageSwitch: z.object({ label: z.string(), ariaLabel: z.string() }),
      legal: z.array(
        z.object({
          label: z.string(),
          to: href,
          target: z.string().optional(),
        }),
      ),
    }),
  },
  seo: {
    type: 'data' as const,
    source: 'global/seo.yml',
    schema: z.object({
      defaults: z.object({
        siteName: z.string(),
        separator: z.string(),
        baseUrl: z.string(),
        ogImage: z.string(),
        ogType: z.string(),
        ogSiteName: z.string(),
        twitterCard: z.string(),
        locale: z.string(),
        themeColor: z.string(),
        author: z.string(),
        robots: z.string().optional(),
      }),
      pages: z.record(
        z.string(),
        z.object({
          title: z.string(),
          description: z.string(),
          ogImage: z.string().optional(),
          robots: z.string().optional(),
          goal: z.string().optional(),
        }),
      ),
    }),
  },
}
