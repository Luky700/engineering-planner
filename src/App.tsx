import { HashRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home/Home'
import Project from './pages/Project/Project'
import ComponentSearch from './pages/ComponentSearch/ComponentSearch'
import './App.css'

export default function App() {
  return (
    <HashRouter>
      <div className="app-shell">
        <header className="app-header">
          <Link to="/" className="app-logo">
            <span className="app-logo-mark">EP</span>
            Engineering Planner
          </Link>
          <nav className="app-nav">
            <Link to="/">Projects</Link>
            <Link to="/search">Browse Components</Link>
          </nav>
        </header>
        <main className="app-main grid-surface">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/project/:projectId" element={<Project />} />
            <Route path="/search" element={<ComponentSearch />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  )
}
