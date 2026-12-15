import {
  experience,
  profile,
  projects,
  skills,
  stats,
  type Experience,
  type Profile,
  type Project,
  type Skill,
  type Stat,
} from './content'

// Local-first query layer. P2 replaces these bodies with Supabase calls; signatures stay.
export async function getProfile(): Promise<Profile | null> {
  return profile
}

export async function getStats(): Promise<Stat[]> {
  return [...stats].sort((a, b) => a.sortOrder - b.sortOrder)
}

export async function getProjects(): Promise<Project[]> {
  return [...projects].sort((a, b) => a.sortOrder - b.sortOrder)
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  return projects.find((p) => p.slug === slug) ?? null
}

export async function getSkills(): Promise<Skill[]> {
  return [...skills].sort((a, b) => a.sortOrder - b.sortOrder)
}

export async function getExperience(): Promise<Experience[]> {
  return [...experience].sort((a, b) => a.sortOrder - b.sortOrder)
}

export const PROJECT_SLUGS = projects.map((p) => p.slug)
