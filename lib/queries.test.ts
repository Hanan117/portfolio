import { describe, expect, it } from 'vitest'
import { getExperience, getProfile, getProjectBySlug, getProjects, getSkills } from './queries'

describe('content', () => {
  it('has profile with PRD identity', async () => {
    const p = await getProfile()
    expect(p?.fullName).toBe('A Hanan Ashrawi Manap')
    expect(p?.email).toBe('ashrawyhanan1117@gmail.com')
    expect(p?.phoneWa).toBe('+6287755889669')
  })

  it('has exactly 5 unique projects in sort order', async () => {
    const projects = await getProjects()
    expect(projects).toHaveLength(5)
    expect(new Set(projects.map((p) => p.slug)).size).toBe(5)
    expect(projects.map((p) => p.slug)).toEqual([
      'santri-permit',
      'lifeup',
      'literacy',
      'voxly',
      'portofolio',
    ])
  })

  it('finds project by slug and returns null otherwise', async () => {
    expect((await getProjectBySlug('voxly'))?.title).toBe('Voxly')
    expect(await getProjectBySlug('nope')).toBeNull()
  })

  it('has 3 skill categories and 1 experience', async () => {
    const skills = await getSkills()
    expect(new Set(skills.map((s) => s.category))).toEqual(new Set(['hard', 'soft', 'tools']))
    expect(await getExperience()).toHaveLength(1)
  })
})
