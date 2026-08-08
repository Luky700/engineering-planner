import type { Component } from '../../database/schema'
import Button from '../Button/Button'
import './ComponentCard.css'

interface ComponentCardProps {
  component: Component
  onAdd?: (component: Component) => void
  actionLabel?: string
}

function specEntries(component: Component): [string, string][] {
  switch (component.category) {
    case 'Motor':
      return [
        ['Voltage', `${component.specs.voltage}V`],
        ['Current', `${component.specs.current}A`],
        ['Torque', `${component.specs.torque} N·cm`],
        ['Mount', component.specs.mountingType],
      ]
    case 'Motor Driver':
      return [
        ['Input', `${component.specs.inputVoltageMin}-${component.specs.inputVoltageMax}V`],
        ['Max current', `${component.specs.outputCurrentMax}A`],
        ['Logic', `${component.specs.logicVoltage}V`],
      ]
    case 'Bearing':
      return [
        ['Inner dia', `${component.specs.innerDiameter}mm`],
        ['Outer dia', `${component.specs.outerDiameter}mm`],
        ['Width', `${component.specs.width}mm`],
        ['Type', component.specs.bearingType],
      ]
    case 'LED/Lamp':
      return [
        ['Voltage', `${component.specs.voltage}V`],
        ['Current', `${component.specs.current}A`],
        ['Lumens', component.specs.lumens ? `${component.specs.lumens}lm` : '—'],
      ]
    case 'Power Supply':
      return [
        ['Output', `${component.specs.outputVoltage}V`],
        ['Max current', `${component.specs.maxCurrent}A`],
        ['Max power', `${component.specs.maxPower}W`],
      ]
    case 'Sensor':
      return [
        ['Voltage', `${component.specs.voltage}V`],
        ['Current', `${component.specs.current}A`],
        ['Interface', component.specs.interface],
      ]
    case 'Fastener':
      return [
        ['Thread', component.specs.threadSize],
        ['Length', `${component.specs.length}mm`],
        ['Material', component.specs.material],
      ]
  }
}

export default function ComponentCard({ component, onAdd, actionLabel = 'Add to project' }: ComponentCardProps) {
  return (
    <article className="component-card">
      <div className="component-card-corner tl" />
      <div className="component-card-corner tr" />
      <div className="component-card-corner bl" />
      <div className="component-card-corner br" />

      <div className="component-card-header">
        <span className="eyebrow">{component.category}</span>
        <span className="component-card-price mono">${component.price.toFixed(2)}</span>
      </div>

      <h3 className="component-card-name">{component.name}</h3>
      <div className="component-card-manufacturer mono">{component.manufacturer}</div>

      <dl className="component-card-specs">
        {specEntries(component).map(([label, value]) => (
          <div key={label} className="component-card-spec">
            <dt>{label}</dt>
            <dd className="mono">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="component-card-footer">
        <a href={component.purchaseUrl} target="_blank" rel="noreferrer" className="component-card-link">
          View source ↗
        </a>
        {onAdd && (
          <Button variant="secondary" onClick={() => onAdd(component)}>
            {actionLabel}
          </Button>
        )}
      </div>
    </article>
  )
}
