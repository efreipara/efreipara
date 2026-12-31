import type { Page } from '@playwright/test'
import { readYaml } from '../content/helpers'
import { expect, gotoReady, test, visible } from './fixtures'

const navigation = readYaml<{ accessibilityMenu: { label: string }; logo: { label: string } }>(
  'global/navigation.yml',
)
const accessibilityMenu = navigation.accessibilityMenu.label

test.describe('navigation', () => {
  test('le logo de l’en-tête mène à l’accueil et porte le nom du site', async ({ page }) => {
    await gotoReady(page, '/faq')
    const logo = page.getByRole('banner').getByRole('link', { name: navigation.logo.label })
    await expect(logo).toHaveAttribute('href', '/')
  })

  test('le menu Activités mène à une activité (desktop)', async ({ page, isMobile }) => {
    test.skip(isMobile, 'menu desktop')
    await gotoReady(page, '/')
    await page.getByRole('banner').getByRole('link', { name: 'Nos activités' }).hover()
    await page
      .getByRole('link', { name: /Saut en Tandem/ })
      .first()
      .click()
    await expect(page).toHaveURL(/\/activites\/tandem$/)
  })

  test('le menu burger ouvre la navigation (mobile)', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'menu mobile')
    await gotoReady(page, '/')
    await page.getByRole('button', { name: 'Ouvrir le menu' }).first().click()
    await page.getByRole('dialog').getByRole('link', { name: 'Galerie' }).click()
    await expect(page).toHaveURL(/\/galerie$/)
  })

  test("la page QR n'a ni en-tête ni pied de page", async ({ page }) => {
    await gotoReady(page, '/qr')
    await expect(page.locator('header')).toHaveCount(0)
    await expect(page.locator('footer')).toHaveCount(0)
    await expect(page.getByAltText('QR Code Efrei Para')).toBeVisible()
  })
})

test.describe('thème et accessibilité', () => {
  test.use({ colorScheme: 'light' })

  test('le bouton bascule entre clair et sombre', async ({ page }) => {
    await gotoReady(page, '/')
    const html = page.locator('html')
    await expect(html).not.toHaveClass(/\bdark\b/)
    await visible(page, page.getByRole('button', { name: 'Passer en mode sombre' })).click()
    await expect(html).toHaveClass(/\bdark\b/)
    await visible(page, page.getByRole('button', { name: 'Passer en mode clair' })).click()
    await expect(html).not.toHaveClass(/\bdark\b/)
  })

  test('système en sombre : le bouton propose le mode clair', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' })
    await gotoReady(page, '/')
    const html = page.locator('html')
    await expect(html).toHaveClass(/\bdark\b/)
    await visible(page, page.getByRole('button', { name: 'Passer en mode clair' })).click()
    await expect(html).not.toHaveClass(/\bdark\b/)
  })

  test('système en sombre : les parachutes du bloc d’appel prennent leur couleur sombre', async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: 'dark' })
    await gotoReady(page, '/')
    // Bloc « Nous rejoindre » ; le décor de saison, hors de main, est à part
    const parachutes = page.getByRole('main').locator('.parachute-bg')
    await expect(parachutes).toHaveCount(1)
    await expect(parachutes).toHaveAttribute('style', /--drop-color:\s*rgb\(255 255 255/)
  })

  test('les options d’accessibilité s’appliquent et restent après rechargement', async ({
    page,
  }) => {
    await gotoReady(page, '/')
    await visible(page, page.getByRole('button', { name: accessibilityMenu })).click()
    await page.getByRole('menuitemcheckbox', { name: 'Police dyslexique' }).click()
    await expect(page.locator('html')).toHaveClass(/a11y-dyslexic/)

    await page.reload()
    await page.waitForFunction(() => document.documentElement.classList.contains('a11y-dyslexic'))
  })

  test('le contraste élevé épargne les éléments .no-contrast', async ({ page }) => {
    await gotoReady(page, '/')
    await visible(page, page.getByRole('button', { name: accessibilityMenu })).click()
    await page.getByRole('menuitemcheckbox', { name: 'Contraste élevé' }).click()
    await expect(page.locator('html')).toHaveClass(/a11y-highContrast/)
    await expect(page.locator('.no-contrast').first()).toHaveCSS('filter', 'contrast(0.667)')
  })
})

const seasons = readYaml<{ items: { key: string; count: number; start: string }[] }>(
  'global/seasons.yml',
)
const winter = seasons.items.find((season) => season.key === 'hiver')!
const seasonalLabel = 'Décorations de saison'

// clock.install et non setFixedTime : une heure figée fait compter deux fois un clic dans le menu (Reka)
test.describe('décorations de saison', () => {
  test.beforeEach(async ({ page }) => {
    await page.clock.install({ time: new Date(`2026-${winter.start}T12:00:00`) })
  })

  test('la neige tombe en saison et se coupe dans le menu d’accessibilité', async ({ page }) => {
    await gotoReady(page, '/')
    const decor = page.locator('.seasonal-decor')
    await expect(decor).toHaveAttribute('data-season', winter.key)
    // count icônes par bande d'un écran de haut
    const bands = decor.locator('.parachute-bg')
    await expect(bands.first()).toBeAttached()
    await expect(decor.locator('.drop')).toHaveCount(winter.count * (await bands.count()))
    for (const band of await bands.all()) await expect(band).toHaveAttribute('aria-hidden', 'true')

    const menuButton = visible(page, page.getByRole('button', { name: accessibilityMenu }))
    await menuButton.click()
    const option = page.getByRole('menuitemcheckbox', { name: seasonalLabel })
    await expect(option).toHaveAttribute('aria-checked', 'true')
    await option.click()
    await expect(option).toHaveAttribute('aria-checked', 'false')
    await expect(decor).toHaveCount(0)
    await expect(page.locator('html')).not.toHaveClass(/a11y-seasonal/)

    // Le menu ne propose l'option qu'une fois la saison connue (page montée)
    await gotoReady(page, '/')
    await visible(page, page.getByRole('button', { name: accessibilityMenu })).click()
    await expect(page.getByRole('menuitemcheckbox', { name: seasonalLabel })).toHaveAttribute(
      'aria-checked',
      'false',
    )
    await expect(page.locator('.seasonal-decor')).toHaveCount(0)
  })

  test('la neige couvre toute la page et défile avec elle', async ({ page }) => {
    await gotoReady(page, '/faq')
    const decor = page.locator('.seasonal-decor')
    await expect(decor.locator('.drop').first()).toBeAttached()
    const { pageHeight, viewport, bands, scrollHeight } = await page.evaluate(() => ({
      pageHeight: document.body.offsetHeight,
      viewport: innerHeight,
      bands: document.querySelectorAll('.seasonal-decor .parachute-bg').length,
      scrollHeight: document.documentElement.scrollHeight,
    }))
    expect(bands).toBe(Math.min(8, Math.ceil(pageHeight / viewport)))
    expect(bands).toBeGreaterThan(1)
    // Le décor ne rallonge pas la page
    expect(scrollHeight).toBe(pageHeight)

    // Une icône qui attend son départ ne se voit pas (pas de ligne en haut d'une bande)
    const waiting = await decor.locator('.drop').evaluateAll((drops) =>
      drops
        .filter((drop) => {
          const effect = drop.getAnimations()[0]?.effect
          return (
            !!effect && Number(effect.getComputedTiming().localTime) < effect.getTiming().delay!
          )
        })
        .map((drop) => getComputedStyle(drop).opacity),
    )
    expect(waiting.length).toBeGreaterThan(0)
    expect(new Set(waiting)).toEqual(new Set(['0']))

    const top = async () => (await decor.boundingBox())!.y
    const before = await top()
    await page.evaluate((y) => scrollTo(0, y), viewport)
    await expect.poll(top).toBeLessThan(before - viewport / 2)
  })

  test('les clics traversent la neige', async ({ page }) => {
    await gotoReady(page, '/faq')
    await expect(page.locator('.seasonal-decor .drop').first()).toBeAttached()
    await page.getByRole('contentinfo').getByRole('link', { name: 'Galerie' }).click()
    await expect(page).toHaveURL(/\/galerie$/)
  })

  test('rien avec « réduire les animations »', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await gotoReady(page, '/')
    await expect(page.locator('.seasonal-decor')).toBeAttached()
    await expect(page.locator('.seasonal-decor')).toBeHidden()
  })
})

test.describe('hors saison', () => {
  test('ni neige ni option dans le menu', async ({ page }) => {
    await page.clock.install({ time: new Date('2026-07-10T12:00:00') })
    await gotoReady(page, '/')
    await visible(page, page.getByRole('button', { name: accessibilityMenu })).click()
    await expect(page.getByRole('menuitemcheckbox', { name: 'Police dyslexique' })).toBeVisible()
    await expect(page.getByRole('menuitemcheckbox', { name: seasonalLabel })).toHaveCount(0)
    await expect(page.locator('.seasonal-decor')).toHaveCount(0)
  })
})

// Le CDN est coupé : play() échouerait toujours. On le remplace pour compter les lectures.
declare global {
  interface Window {
    __videoPlays: number
  }
}
const stubVideo = (page: Page) =>
  page.addInitScript(() => {
    window.__videoPlays = 0
    HTMLMediaElement.prototype.play = function () {
      window.__videoPlays++
      this.dispatchEvent(new Event('play'))
      return Promise.resolve()
    }
    HTMLMediaElement.prototype.pause = function () {
      this.dispatchEvent(new Event('pause'))
    }
  })

test.describe('vidéo de l’accueil', () => {
  test('se lance au chargement et se met en pause par son bouton', async ({ page }) => {
    await stubVideo(page)
    await gotoReady(page, '/')
    const pause = page.getByRole('button', { name: 'Mettre la vidéo en pause' })
    test.skip((await page.locator('video source').count()) === 0, 'pas de vidéo : CDN_URL vide')
    await expect(pause).toBeVisible()
    expect(await page.evaluate(() => window.__videoPlays)).toBe(1)

    await pause.click()
    await expect(page.getByRole('button', { name: 'Lire la vidéo' })).toBeVisible()
  })
})

// Lien « Durées de conservation » du sommaire de /rgpd (liste de grand écran ou menu de téléphone)
const tocLink = (page: Page) =>
  page
    .locator('nav a[data-slot="link"]', { hasText: 'Durées de conservation' })
    .locator('visible=true')
// Menu du sommaire sur téléphone, ouvert et immobile : un clic pendant son animation peut manquer le lien
const openMobileToc = async (page: Page) => {
  await page.getByRole('button', { name: 'Sur cette page' }).click()
  const content = page.locator('[data-slot="content"][data-state="open"]').locator('visible=true')
  await expect(content).toBeVisible()
  await expect
    .poll(() => content.evaluate((el) => el.getAnimations({ subtree: true }).length))
    .toBe(0)
}
const sectionTop = (page: Page) =>
  page.getByRole('heading', { level: 2, name: /Durées de conservation/ }).evaluate((el) => ({
    top: el.getBoundingClientRect().top,
    header: document.querySelector('header')!.getBoundingClientRect().bottom,
  }))

test.describe('pages légales', () => {
  test('le sommaire fait défiler jusqu’à la section, sans « # » dans l’adresse', async ({
    page,
    isMobile,
  }) => {
    await gotoReady(page, '/rgpd')
    if (isMobile) await openMobileToc(page)
    await tocLink(page).click()
    await expect
      .poll(async () => {
        const { top, header } = await sectionTop(page)
        return top >= header && top < header + 120
      })
      .toBe(true)
    expect(new URL(page.url()).hash).toBe('')
  })

  test('le défilement attend le repli du menu, même sur un téléphone lent', async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, 'menu repliable sur téléphone seulement')
    await gotoReady(page, '/rgpd')
    await openMobileToc(page)
    await page.addStyleTag({
      content: '[data-slot="content"][data-state="closed"] { animation-duration: 1s !important }',
    })
    await tocLink(page).click()
    await expect
      .poll(async () => {
        const { top, header } = await sectionTop(page)
        return top >= header && top < header + 120
      })
      .toBe(true)
  })
})

test.describe('réduire les animations', () => {
  test.use({ reducedMotion: 'reduce' })

  test('les compteurs de l’accueil affichent directement leur valeur', async ({ page }) => {
    await gotoReady(page, '/')
    const counter = page
      .getByText('Année de création du club')
      .locator('xpath=preceding-sibling::span[1]')
    await counter.scrollIntoViewIfNeeded()
    await page.waitForTimeout(500)
    expect(await counter.textContent()).toBe('2016')
  })

  test('le sommaire d’une page légale amène directement à la section', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'menu replié avant le défilement sur téléphone')
    await gotoReady(page, '/rgpd')
    await tocLink(page).click()
    // Sans attendre : avec « réduire les animations », le défilement est immédiat
    const { top, header } = await sectionTop(page)
    expect(top).toBeGreaterThanOrEqual(header)
    expect(top).toBeLessThan(header + 120)
  })

  test('la vidéo de l’accueil ne se lance pas seule', async ({ page }) => {
    await stubVideo(page)
    await gotoReady(page, '/')
    test.skip((await page.locator('video source').count()) === 0, 'pas de vidéo : CDN_URL vide')
    await page.waitForTimeout(500)
    expect(await page.evaluate(() => window.__videoPlays)).toBe(0)
    await expect(page.getByRole('button', { name: 'Lire la vidéo' })).toBeVisible()
  })

  test('le carrousel d’une activité ne défile pas tout seul', async ({ page }) => {
    // Photos du CDN remplacées par une image de 1 px (le CDN est coupé par les fixtures)
    const pixel = Buffer.from(
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=',
      'base64',
    )
    await page.route(/\/activites\/carrousel\/tandem-\d+-\d+\.webp/, (route) =>
      route.fulfill({ contentType: 'image/png', body: pixel }),
    )
    await gotoReady(page, '/activites/tandem')
    const container = page.locator('[aria-roledescription="carrousel"] [data-slot="container"]')
    test.skip((await container.count()) === 0, 'pas de carrousel : CDN_URL vide au build')

    const position = () => container.evaluate((el) => getComputedStyle(el).transform)
    // Embla positionne les diapositives à l'initialisation : mesure une fois en place
    await page.waitForTimeout(1000)
    const before = await position()
    await page.waitForTimeout(4000)
    expect(await position()).toBe(before)
  })

  test('une pastille de catégorie amène directement à sa section, sous l’en-tête', async ({
    page,
  }) => {
    const docs = readYaml<{ categories: { name: string }[] }>('pages/documents.yml')
    const second = docs.categories[1]!.name
    await gotoReady(page, '/documents')
    await page.getByRole('button', { name: second }).click()
    // Sans attendre : avec « réduire les animations », le défilement est immédiat
    const { top, header } = await page
      .getByRole('heading', { level: 2, name: second })
      .evaluate((el) => ({
        top: el.closest('section')!.getBoundingClientRect().top,
        header: document.querySelector('header')!.getBoundingClientRect().bottom,
      }))
    expect(top).toBeGreaterThanOrEqual(header)
    expect(top).toBeLessThan(header + 64)
  })
})

test.describe('galerie', () => {
  const items = readYaml<{ items: { type: string }[] }>('pages/galerie.yml').items
  const cards = (page: import('@playwright/test').Page) =>
    page.locator('main a[target="_blank"]').filter({ has: page.locator('img') })

  test('les filtres ne gardent que les albums du type choisi', async ({ page }) => {
    await gotoReady(page, '/galerie')
    await expect(cards(page)).toHaveCount(items.length)

    const tandem = items.filter((item) => item.type === 'tandem').length
    await page.getByRole('button', { name: 'Tandem' }).click()
    await expect(cards(page)).toHaveCount(tandem)

    await page.getByRole('button', { name: 'Tout voir' }).click()
    await expect(cards(page)).toHaveCount(items.length)
  })

  test('le compteur suit le filtre et le focus reste sur le filtre', async ({ page }) => {
    const { count } = readYaml<{ count: { one: string; other: string } }>('pages/galerie.yml')
    const label = (n: number) => `${n} ${n > 1 ? count.other : count.one}`
    await gotoReady(page, '/galerie')
    await expect(page.getByText(label(items.length), { exact: true })).toBeVisible()

    const tandemCount = items.filter((item) => item.type === 'tandem').length
    const tandem = page.getByRole('button', { name: 'Tandem' })
    await tandem.focus()
    await page.keyboard.press('Enter')
    await expect(page.getByText(label(tandemCount), { exact: true })).toBeVisible()
    await expect(tandem).toHaveAttribute('aria-pressed', 'true')
    await expect(tandem).toBeFocused()
    // Noms de transition retirés ensuite : la bascule clair / sombre garde son cercle
    await expect(page.locator('html')).not.toHaveClass(/gallery-transition/)
    await expect(cards(page).first()).not.toHaveAttribute('style', /view-transition-name/)
  })
})

test.describe('FAQ et documents', () => {
  test('chaque document indique son site de destination', async ({ page }) => {
    const { defaults } = readYaml<{ defaults: { siteName: string } }>('global/seo.yml')
    await gotoReady(page, '/documents')
    await expect(page.getByRole('link', { name: /Règlement intérieur/ })).toContainText(
      defaults.siteName,
    )
    await expect(page.getByRole('link', { name: /Contre-indications médicales/ })).toContainText(
      'ffp.asso.fr',
    )
  })

  test('une question de la FAQ s’ouvre au clic', async ({ page }) => {
    const faq = readYaml<{ categories: { questions: { question: string }[] }[] }>('pages/faq.yml')
    const first = faq.categories[0]!.questions[0]!.question
    await gotoReady(page, '/faq')
    const trigger = page.getByRole('button', { name: first })
    await trigger.click()
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
  })

  test('la molette interrompt le défilement lancé par une pastille', async ({ page }) => {
    const docs = readYaml<{ categories: { name: string }[] }>('pages/documents.yml')
    const last = docs.categories.at(-1)!.name
    await gotoReady(page, '/documents')
    await page.getByRole('button', { name: last }).click()
    await page.waitForTimeout(250)
    // Vrai geste de molette (Chromium) : un mouse.wheel synthétique ne reproduit pas le cas
    const cdp = await page.context().newCDPSession(page)
    await cdp.send('Input.synthesizeScrollGesture', {
      x: 200,
      y: 400,
      yDistance: -100,
      gestureSourceType: 'mouse',
    })
    const stopped = await page.evaluate(() => window.scrollY)
    await page.waitForTimeout(1000)
    expect(await page.evaluate(() => window.scrollY)).toBe(stopped)
  })

  test('la molette interrompt le défilement, même après un scrollend d’un défilement précédent', async ({
    page,
  }) => {
    const docs = readYaml<{ categories: { name: string }[] }>('pages/documents.yml')
    await gotoReady(page, '/documents')
    await page.getByRole('button', { name: docs.categories.at(-1)!.name }).click()
    // Ce que Chromium envoie en retard après un autre défilement (celui qui amène la pastille à l'écran)
    await page.evaluate(() => window.dispatchEvent(new Event('scrollend')))
    const cdp = await page.context().newCDPSession(page)
    await cdp.send('Input.synthesizeScrollGesture', {
      x: 200,
      y: 400,
      yDistance: -100,
      gestureSourceType: 'mouse',
    })
    const stopped = await page.evaluate(() => window.scrollY)
    await page.waitForTimeout(1000)
    expect(await page.evaluate(() => window.scrollY)).toBe(stopped)
  })

  test('une pastille de catégorie fait défiler jusqu’à sa section', async ({ page }) => {
    const docs = readYaml<{ categories: { name: string }[] }>('pages/documents.yml')
    const last = docs.categories.at(-1)!.name
    await gotoReady(page, '/documents')
    await page.getByRole('button', { name: last }).click()
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(200)
  })
})

test.describe('activités', () => {
  test('les sections facultatives suivent le contenu', async ({ page }) => {
    await gotoReady(page, '/activites/tandem')
    await expect(page.getByRole('heading', { name: 'Comment ça se passe ?' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Prérequis' })).toBeVisible()

    // OA n'a pas de photos de carrousel (imageCount: 0)
    await gotoReady(page, '/activites/oa')
    await expect(page.locator('[aria-roledescription="carrousel"]')).toHaveCount(0)
  })
})

test.describe('boutons', () => {
  test('un bouton étiré centre son contenu (Discord de « Nous rejoindre »)', async ({ page }) => {
    const { alert } = readYaml<{ alert: { actionLabel: string } }>('pages/rejoindre.yml')
    await gotoReady(page, '/rejoindre')
    const offset = await page.getByRole('link', { name: alert.actionLabel }).evaluate((el) => {
      const kids = [...el.children].map((child) => child.getBoundingClientRect())
      const box = el.getBoundingClientRect()
      const middle =
        (Math.min(...kids.map((r) => r.left)) + Math.max(...kids.map((r) => r.right))) / 2
      return Math.abs(middle - (box.left + box.width / 2))
    })
    expect(offset).toBeLessThanOrEqual(1)
  })
})

test.describe('comportement d’application', () => {
  const userSelect = (locator: ReturnType<Page['locator']>) =>
    locator.evaluate((el) => getComputedStyle(el).userSelect)

  // Événement annulable, comme le clic droit ou l'appui long : true si le site l'a bloqué
  const contextMenuBlocked = (locator: ReturnType<Page['locator']>) =>
    locator.evaluate(
      (el) => !el.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true })),
    )

  test('le texte n’est pas sélectionnable par défaut', async ({ page }) => {
    await gotoReady(page, '/')
    expect(await userSelect(page.locator('body'))).toBe('none')
  })

  test('l’e-mail et l’adresse du club restent copiables', async ({ page }) => {
    const { email, address } = readYaml<{ email: string; address: string }>('global/club.yml')
    await gotoReady(page, '/contact')
    expect(await userSelect(page.getByText(email, { exact: true }))).toBe('text')
    expect(await userSelect(page.getByText(address, { exact: true }))).toBe('text')
  })

  test('les réponses de la FAQ et les pages légales restent copiables', async ({ page }) => {
    const faq = readYaml<{ categories: { questions: { question: string }[] }[] }>('pages/faq.yml')
    await gotoReady(page, '/faq')
    await page.getByRole('button', { name: faq.categories[0]!.questions[0]!.question }).click()
    expect(await userSelect(page.getByRole('region').first().locator('.select-text'))).toBe('text')

    await gotoReady(page, '/rgpd')
    expect(await userSelect(page.locator('.legal-content'))).toBe('text')
  })

  test('les images n’ont pas de menu contextuel, les liens si', async ({ page }) => {
    await gotoReady(page, '/')
    expect(await contextMenuBlocked(page.locator('main img:not(a img)').first())).toBe(true)
    expect(await contextMenuBlocked(page.locator('header a[href="/"]').first())).toBe(false)
  })

  test('sur une carte d’album, le pointeur vise le lien et non la photo', async ({ page }) => {
    await gotoReady(page, '/galerie')
    const img = page.locator('main a img').first()
    await img.scrollIntoViewIfNeeded()
    const target = await img.evaluate((el) => {
      const { left, top, width, height } = el.getBoundingClientRect()
      const hit = document.elementFromPoint(left + width / 2, top + height / 2)
      return { isImg: hit instanceof HTMLImageElement, inLink: !!hit?.closest('a') }
    })
    expect(target).toEqual({ isImg: false, inLink: true })
  })
})
