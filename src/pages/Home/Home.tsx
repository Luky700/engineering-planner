import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createProject, listProjects } from '../../store/projectStore'
import type { Project } from '../../database/schema'
import Button from '../../components/Button/Button'
import './Home.css'

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([])
  const [name, setName] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    setProjects(listProjects())
  }, [])

  function handleCreate() {
    if (!name.trim()) return
    const project = createProject(name.trim())
    navigate(`/project/${project.id}`)
  }

  return (
    <div className="home">
      <div className="home-hero">
        <span className="eyebrow">Engineering Planner</span>
        <h1>Plan a project, part by part.</h1>
        <p className="home-subtitle">
          Pick motors, drivers, bearings, and supplies. Compatibility gets checked as you go.
        </p>
        <div className="home-create">
          <input
            type="text"
            placeholder="Project name, e.g. Robot Arm"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
          />
          <Button onClick={handleCreate}>New project</Button>
        </div>
      </div>

      <div className="home-projects">
        <span className="eyebrow">Your projects</span>
        {projects.length === 0 && <p className="home-empty">No projects yet.</p>}
        <div className="home-project-grid">
          {projects.map((p) => (
            <button key={p.id} className="home-project-card" onClick={() => navigate(`/project/${p.id}`)}>
              <div className="home-project-name">{p.name}</div>
              <div className="home-project-meta mono">
                {p.entries.length} component{p.entries.length === 1 ? '' : 's'}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
