import { describe, expect, it } from 'vitest'
import { buildMailto, contactSchema } from './contact'

describe('buildMailto', () => {
  it('encodes subject and body, includes sender info', () => {
    const url = buildMailto(
      {
        name: 'Hanan',
        email: 'a@b.com',
        subject: 'Magang & Kolaborasi',
        message: 'Halo, saya tertarik.',
      },
      'to@x.com'
    )
    expect(url.startsWith('mailto:to@x.com?')).toBe(true)
    expect(url).toContain('subject=Magang%20%26%20Kolaborasi')
    expect(decodeURIComponent(url)).toContain('Halo, saya tertarik.')
    expect(decodeURIComponent(url)).toContain('a@b.com')
  })
})

describe('contactSchema', () => {
  it('rejects short message and filled honeypot', () => {
    expect(
      contactSchema.safeParse({ name: 'A', email: 'b@c.com', message: 'pendek', honeypot: '' }).success
    ).toBe(false)
    expect(
      contactSchema.safeParse({
        name: 'Hanan',
        email: 'a@b.com',
        message: 'Pesan yang cukup panjang',
        honeypot: 'bot',
      }).success
    ).toBe(false)
  })

  it('accepts a valid submission without subject', () => {
    expect(
      contactSchema.safeParse({
        name: 'Hanan',
        email: 'a@b.com',
        message: 'Pesan yang cukup panjang',
        honeypot: '',
      }).success
    ).toBe(true)
  })
})
