import type { Project, ProjectComponentEntry } from '../database/schema'

const STORAGE_KEY = 'engineering-planner:projects'

function readAll(): Project[] {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return []
  try {
    return JSON.parse(raw) as Project[]
  } catch {
    return []
  }
}

function writeAll(projects: Project[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects))
}

export function listProjects(): Project[] {
  return readAll().sort((a, b) => b.updatedAt - a.updatedAt)
}

export function getProject(id: string): Project | undefined {
  return readAll().find((p) => p.id === id)
}

export function createProject(name: string, description?: string): Project {
  const now = Date.now()
  const project: Project = {
    id: `proj-${now}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    description,
    entries: [],
    createdAt: now,
    updatedAt: now,
  }
  const projects = readAll()
  projects.push(project)
  writeAll(projects)
  return project
}

export function saveProject(project: Project): void {
  const projects = readAll()
  const index = projects.findIndex((p) => p.id === project.id)
  const updated = { ...project, updatedAt: Date.now() }
  if (index === -1) {
    projects.push(updated)
  } else {
    projects[index] = updated
  }
  writeAll(projects)
}

export function deleteProject(id: string): void {
  writeAll(readAll().filter((p) => p.id !== id))
}

export function addComponentToProject(projectId: string, componentId: string, quantity = 1): Project | undefined {
  const project = getProject(projectId)
  if (!project) return undefined

  const existing = project.entries.find((e) => e.componentId === componentId)
  if (existing) {
    existing.quantity += quantity
  } else {
    const entry: ProjectComponentEntry = { componentId, quantity }
    project.entries.push(entry)
  }
  saveProject(project)
  return project
}

export function removeComponentFromProject(projectId: string, componentId: string): Project | undefined {
  const project = getProject(projectId)
  if (!project) return undefined
  project.entries = project.entries.filter((e) => e.componentId !== componentId)
  saveProject(project)
  return project
}
