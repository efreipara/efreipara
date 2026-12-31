import { ACTIVITY_KEYS } from '../../app/utils/activities'
import { readYaml } from '../content/helpers'
import { expect, gotoReady, test } from './fixtures'

const club = readYaml<{ email: string; socials: { key: string; name: string; url: string }[] }>(
  'global/club.yml',
)
const navigation = readYaml<{
  accessibilityMenu: { label: string }
  accessibility: { key: string; label: string }[]
}>('global/navigation.yml')
const bio = readYaml<{
  profile: { site: { label: string } }
  instagram: { key: string }
  discord: { key: string }
  join: { title: string }
  club: {
    gallery: { title: string }
    email: { title: string }
    socials: { key: string }[]
  }
  site: { label: string }
}>('pages/bio.yml')

test('/bio relit les chiffres Discord de /discord.json une fois chargée', async ({ page }) => {
  await page.route('**/discord.json', (route) =>
    route.fulfill({ json: { members: 456, online: 78 } }),
  )
  await gotoReady(page, '/bio')
  const card = page.getByRole('link', { name: 'Discord', exact: true }).locator('..')
  await expect(card).toContainText('456')
  await expect(card).toContainText('78')
})

test.describe('/bio', () => {
  test.beforeEach(async ({ page }) => {
    await gotoReady(page, '/bio')
  })

  test('page autonome : ni en-tête ni pied de page', async ({ page }) => {
    await expect(page.locator('header nav, footer')).toHaveCount(0)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  })

  test('menu d’accessibilité sans les décorations de saison', async ({ page }) => {
    await page.getByRole('button', { name: navigation.accessibilityMenu.label }).click()
    const options = page.getByRole('menuitemcheckbox')
    const expected = navigation.accessibility.filter(({ key }) => key !== 'seasonal')
    await expect(options).toHaveCount(expected.length)
    for (const { label } of expected) {
      await expect(page.getByRole('menuitemcheckbox', { name: label })).toBeVisible()
    }
  })

  test('chaque réseau de bio.yml mène à son adresse de club.yml', async ({ page }) => {
    const keys = [bio.instagram.key, bio.discord.key, ...bio.club.socials.map(({ key }) => key)]
    for (const key of keys) {
      const social = club.socials.find((item) => item.key === key)
      expect(social, key).toBeTruthy()
      const link = page.getByRole('link', { name: social!.name, exact: true })
      await expect(link).toHaveAttribute('href', social!.url)
      await expect(link).toHaveAttribute('target', '_blank')
    }
  })

  test('le site, les activités, l’adhésion, la galerie et l’e-mail', async ({ page }) => {
    for (const label of [bio.profile.site.label, bio.site.label]) {
      await expect(page.getByRole('link', { name: label })).toHaveAttribute('href', '/')
    }
    for (const key of ACTIVITY_KEYS) {
      await expect(page.locator(`a[href="/activites/${key}"]`)).toHaveCount(1)
    }
    const links: [string, string][] = [
      [bio.join.title, '/rejoindre'],
      [bio.club.gallery.title, '/galerie'],
      [bio.club.email.title, `mailto:${club.email}`],
    ]
    for (const [name, href] of links) {
      await expect(page.getByRole('link', { name, exact: true })).toHaveAttribute('href', href)
    }
  })
})
