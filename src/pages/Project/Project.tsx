import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { Component, Project as ProjectType } from '../../database/schema'
import { loadComponents } from '../../data/components'
import { getProject, removeComponentFromProject, saveProject } from '../../store/projectStore'
import ProjectView from '../../components/ProjectView/ProjectView'
import './Project.css'

export default function Project() {
  const { projectId } = useParams<{ projectId: string }>()
  const [project, setProject] = useState<ProjectType | null | undefined>(undefined)
  const [components, setComponents] = useState<Component[]>([])
  const [componentLoadMessage, setComponentLoadMessage] = useState<string | null>(null)

  useEffect(() => {
    if (projectId) setProject(getProject(projectId))
  }, [projectId])

  useEffect(() => {
    let alive = true

    loadComponents().then((result) => {
      if (!alive) return
      setComponents(result.components)
      setComponentLoadMessage(
        result.error ?? (result.source === 'seed' ? 'Using local seed components until Firebase is configured.' : null)
      )
    })

    return () => {
      alive = false
    }
  }, [])

  if (project === undefined) return null
  if (project === null || !project) {
    return (
      <div className="project-not-found">
        <p>Project not found.</p>
        <Link to="/">Back to projects</Link>
      </div>
    )
  }

  function handleRemove(componentId: string) {
    if (!projectId) return
    const updated = removeComponentFromProject(projectId, componentId)
    if (updated) setProject({ ...updated })
  }

  function handleQuantityChange(componentId: string, quantity: number) {
    if (!project || quantity < 1) return
    const entry = project.entries.find((e) => e.componentId === componentId)
    if (!entry) return
    entry.quantity = quantity
    saveProject(project)
    setProject({ ...project })
  }

  return (
    <div className="project-page">
      <div className="project-page-header">
        <span className="eyebrow">Project</span>
        <h1>{project.name}</h1>
        <Link to="/search" className="project-page-add-link">
          + Add components
        </Link>
      </div>
      {componentLoadMessage && <p className="project-page-message">{componentLoadMessage}</p>}
      <ProjectView
        project={project}
        components={components}
        onRemoveComponent={handleRemove}
        onQuantityChange={handleQuantityChange}
      />
    </div>
  )
}
