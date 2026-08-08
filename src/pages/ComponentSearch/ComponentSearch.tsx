import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loadComponents } from '../../data/components'
import type { Component, ComponentCategory } from '../../database/schema'
import { createProject, listProjects, addComponentToProject } from '../../store/projectStore'
import SearchBar from '../../components/SearchBar/SearchBar'
import ComponentCard from '../../components/ComponentCard/ComponentCard'
import Button from '../../components/Button/Button'
import './ComponentSearch.css'

interface AddToast {
  id: number
  componentName: string
  projectId: string
  projectName: string
}

export default function ComponentSearch() {
  const [keyword, setKeyword] = useState('')
  const [category, setCategory] = useState<ComponentCategory | 'All'>('All')
  const [target, setTarget] = useState<Component | null>(null)
  const [components, setComponents] = useState<Component[]>([])
  const [loading, setLoading] = useState(true)
  const [loadMessage, setLoadMessage] = useState<string | null>(null)
  const [addToast, setAddToast] = useState<AddToast | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    let alive = true

    loadComponents().then((result) => {
      if (!alive) return
      setComponents(result.components)
      setLoadMessage(result.error ?? (result.source === 'seed' ? 'Using local seed components until Firebase is configured.' : null))
      setLoading(false)
    })

    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    if (!addToast) return

    const timeout = window.setTimeout(() => setAddToast(null), 5000)
    return () => window.clearTimeout(timeout)
  }, [addToast])

  const results = useMemo(() => {
    const q = keyword.trim().toLowerCase()
    return components.filter((c) => {
      if (category !== 'All' && c.category !== category) return false
      if (!q) return true
      return c.name.toLowerCase().includes(q) || c.manufacturer.toLowerCase().includes(q)
    })
  }, [components, keyword, category])

  const projects = listProjects()

  function addToExisting(projectId: string) {
    if (!target) return
    const project = projects.find((p) => p.id === projectId)
    addComponentToProject(projectId, target.id)
    setAddToast({
      id: Date.now(),
      componentName: target.name,
      projectId,
      projectName: project?.name ?? 'project',
    })
    setTarget(null)
  }

  function addToNew() {
    if (!target) return
    const project = createProject(`New project with ${target.name}`)
    addComponentToProject(project.id, target.id)
    navigate(`/project/${project.id}`)
  }

  function openToastProject() {
    if (!addToast) return
    navigate(`/project/${addToast.projectId}`)
  }

  return (
    <div className="component-search">
      <span className="eyebrow">Search Parts</span>
      <h1>Find a component</h1>
      <div className="component-search-bar">
        <SearchBar keyword={keyword} onKeywordChange={setKeyword} category={category} onCategoryChange={setCategory} />
      </div>

      {loading && <p className="component-search-empty">Loading components...</p>}
      {loadMessage && <p className="component-search-empty">{loadMessage}</p>}

      <div className="component-search-grid">
        {results.map((c) => (
          <ComponentCard key={c.id} component={c} onAdd={() => setTarget(c)} />
        ))}
        {!loading && results.length === 0 && <p className="component-search-empty">No parts match that search.</p>}
      </div>

      {target && (
        <div className="component-search-modal-backdrop" onClick={() => setTarget(null)}>
          <div className="component-search-modal" onClick={(e) => e.stopPropagation()}>
            <span className="eyebrow">Add {target.name}</span>
            <div className="component-search-modal-actions">
              <Button onClick={addToNew}>Create new project</Button>
              {projects.map((p) => (
                <Button key={p.id} variant="secondary" onClick={() => addToExisting(p.id)}>
                  Add to "{p.name}"
                </Button>
              ))}
              <Button variant="secondary" onClick={() => setTarget(null)}>
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}

      {addToast && (
        <div
          key={addToast.id}
          className="component-search-toast"
          role="button"
          tabIndex={0}
          onClick={openToastProject}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') openToastProject()
          }}
        >
          <div className="component-search-toast-content">
            <div>
              <div className="component-search-toast-title">Added to {addToast.projectName}</div>
              <div className="component-search-toast-copy">{addToast.componentName}</div>
            </div>
            <Button
              variant="secondary"
              className="component-search-toast-action"
              onClick={(e) => {
                e.stopPropagation()
                openToastProject()
              }}
            >
              View
            </Button>
          </div>
          <div className="component-search-toast-progress" />
        </div>
      )}
    </div>
  )
}
