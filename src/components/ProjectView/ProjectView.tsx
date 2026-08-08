import type { Component, Project } from '../../database/schema'
import { buildComponentIndex } from '../../data/components'
import { calculateProjectTotals, runCompatibilityChecks } from '../../compatibility'
import CompatibilityWarning from '../CompatibilityWarning/CompatibilityWarning'
import Button from '../Button/Button'
import './ProjectView.css'

interface ProjectViewProps {
  project: Project
  components: Component[]
  onRemoveComponent: (componentId: string) => void
  onQuantityChange: (componentId: string, quantity: number) => void
}

export default function ProjectView({ project, components, onRemoveComponent, onQuantityChange }: ProjectViewProps) {
  const componentsById = buildComponentIndex(components)
  const totals = calculateProjectTotals(project.entries, componentsById)
  const compatResults = runCompatibilityChecks(project.entries, componentsById)

  return (
    <div className="project-view">
      <section className="project-view-panel">
        <span className="eyebrow">Components</span>
        {project.entries.length === 0 && <p className="project-view-empty">No components yet. Search parts to add some.</p>}
        <ul className="project-view-list">
          {project.entries.map((entry) => {
            const component = componentsById.get(entry.componentId)
            if (!component) return null
            return (
              <li key={entry.componentId} className="project-view-item">
                <div>
                  <div className="project-view-item-name">{component.name}</div>
                  <div className="project-view-item-category mono">{component.category}</div>
                </div>
                <div className="project-view-item-controls">
                  <input
                    type="number"
                    min={1}
                    value={entry.quantity}
                    onChange={(e) => onQuantityChange(entry.componentId, Number(e.target.value))}
                    className="project-view-qty"
                  />
                  <Button variant="danger" onClick={() => onRemoveComponent(entry.componentId)}>
                    Remove
                  </Button>
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="project-view-panel">
        <span className="eyebrow">Totals</span>
        <div className="project-view-totals">
          <div className="project-view-total">
            <div className="project-view-total-value mono">{totals.totalPowerWatts.toFixed(1)}W</div>
            <div className="project-view-total-label">Total power</div>
          </div>
          <div className="project-view-total">
            <div className="project-view-total-value mono">
              {totals.requiredVoltages.length ? totals.requiredVoltages.join('V, ') + 'V' : '—'}
            </div>
            <div className="project-view-total-label">Required voltage rails</div>
          </div>
          <div className="project-view-total">
            <div className="project-view-total-value mono">
              {Object.entries(totals.estimatedCurrentByVoltage)
                .map(([v, a]) => `${a.toFixed(2)}A @ ${v}V`)
                .join(', ') || '—'}
            </div>
            <div className="project-view-total-label">Estimated current</div>
          </div>
        </div>
      </section>

      <section className="project-view-panel">
        <span className="eyebrow">Compatibility</span>
        {compatResults.length === 0 && (
          <p className="project-view-empty">Add two or more components to run compatibility checks.</p>
        )}
        <div className="project-view-compat-list">
          {compatResults.map((result, i) => (
            <CompatibilityWarning key={i} result={result} />
          ))}
        </div>
      </section>
    </div>
  )
}
