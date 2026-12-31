import { describe, expect, it } from 'bun:test'
import {
  discordInviteApi,
  discordInviteCode,
  discordInviteCounts,
  parseDiscordCounts,
} from '../../app/utils/discord'
import { discordInvite } from '../../content.routes'

describe('discordInviteCode', () => {
  it('lit le code de discord.gg et de discord.com/invite', () => {
    expect(discordInviteCode('https://discord.gg/mYKagj9XR3')).toBe('mYKagj9XR3')
    expect(discordInviteCode('https://www.discord.com/invite/mYKagj9XR3')).toBe('mYKagj9XR3')
    expect(discordInviteCode('https://discordapp.com/invite/abc-123')).toBe('abc-123')
  })

  it('refuse une adresse qui n’est pas une invitation', () => {
    expect(discordInviteCode('https://discord.com/channels/1/2')).toBeNull()
    expect(discordInviteCode('https://example.org/mYKagj9XR3')).toBeNull()
    expect(discordInviteCode('https://discord.gg/')).toBeNull()
    expect(discordInviteCode('https://discord.gg/a%2Fb')).toBeNull()
    expect(discordInviteCode('pas une adresse')).toBeNull()
  })
})

describe('discordInviteApi', () => {
  it('demande les nombres de membres', () => {
    expect(discordInviteApi('mYKagj9XR3')).toBe(
      'https://discord.com/api/v10/invites/mYKagj9XR3?with_counts=true',
    )
  })
})

describe('discordInviteCounts', () => {
  it('garde seulement les deux nombres', () => {
    const response = {
      code: 'mYKagj9XR3',
      approximate_member_count: 295,
      approximate_presence_count: 36,
      inviter: { username: 'quelqu-un' },
    }
    expect(discordInviteCounts(response)).toEqual({ members: 295, online: 36 })
  })

  it('rejette une réponse incomplète ou incohérente', () => {
    expect(discordInviteCounts(null)).toBeNull()
    expect(discordInviteCounts({ message: 'Unknown Invite', code: 10006 })).toBeNull()
    expect(
      discordInviteCounts({ approximate_member_count: '295', approximate_presence_count: 36 }),
    ).toBeNull()
    expect(
      discordInviteCounts({ approximate_member_count: 0, approximate_presence_count: 0 }),
    ).toBeNull()
    expect(
      discordInviteCounts({ approximate_member_count: 2.5, approximate_presence_count: 1 }),
    ).toBeNull()
  })
})

describe('parseDiscordCounts', () => {
  it('lit les deux nombres du fichier /discord.json', () => {
    expect(parseDiscordCounts({ members: 295, online: 36 })).toEqual({
      members: 295,
      online: 36,
    })
  })

  it('rejette un fichier sans chiffres ou incohérent', () => {
    expect(parseDiscordCounts({ members: null, online: null })).toBeNull()
    expect(parseDiscordCounts({ members: '295', online: 36 })).toBeNull()
    expect(parseDiscordCounts({ members: 0, online: 0 })).toBeNull()
    expect(parseDiscordCounts('<!doctype html>')).toBeNull()
  })
})

describe('discordInvite', () => {
  it('trouve le code de l’invitation Discord de club.yml (fichier du conteneur)', () => {
    expect(discordInvite()).toMatch(/^[\w-]+$/)
  })
})
