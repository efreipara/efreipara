import { basename } from 'node:path'
import { describe, expect, it } from 'bun:test'
import { defaultAccessibility } from '../../app/utils/accessibility'
import { ACTIVITY_KEYS } from '../../app/utils/activities'
import { activityShortcuts } from '../../content.routes'
import { readYaml, siteRoutes, sourceFiles } from './helpers'

describe('activités', () => {
  it('chaque activité a son fichier, et chaque fichier est une activité', () => {
    const files = sourceFiles('pages/activites/*.yml').map((f) => basename(f, '.yml'))
    expect(files.sort()).toEqual([...ACTIVITY_KEYS].sort())
  })

  it('aucun raccourci /<activité> ne reprend une autre route', () => {
    const routes = siteRoutes()
    expect(activityShortcuts().filter((key) => routes.includes(`/${key}`))).toEqual([])
  })
})

describe('accessibilité', () => {
  it('chaque option du menu correspond à une option de useAccessibility', () => {
    const keys = readYaml<{ accessibility: { key: string }[] }>(
      'global/navigation.yml',
    ).accessibility.map((a) => a.key)
    expect(keys.filter((key) => !Object.hasOwn(defaultAccessibility, key))).toEqual([])
  })
})

describe('saisons', () => {
  it('chaque saison a une clé unique', () => {
    const keys = readYaml<{ items: { key: string }[] }>('global/seasons.yml').items.map(
      (s) => s.key,
    )
    expect(keys.filter((key, i) => keys.indexOf(key) !== i)).toEqual([])
  })
})
