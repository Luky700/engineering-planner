import type { Component, ProjectComponentEntry } from '../database/schema'
import { getCurrent, getVoltage } from './electrical'

export interface ProjectTotals {
  totalPowerWatts: number
  requiredVoltages: number[]
  estimatedCurrentByVoltage: Record<number, number>
}

export function calculateProjectTotals(
  entries: ProjectComponentEntry[],
  componentsById: Map<string, Component>
): ProjectTotals {
  const totals: ProjectTotals = {
    totalPowerWatts: 0,
    requiredVoltages: [],
    estimatedCurrentByVoltage: {},
  }

  for (const entry of entries) {
    const component = componentsById.get(entry.componentId)
    if (!component) continue

    const voltage = getVoltage(component)
    const current = getCurrent(component)
    if (voltage === null || current === null) continue

    const power = voltage * current * entry.quantity
    totals.totalPowerWatts += power

    if (!totals.requiredVoltages.includes(voltage)) {
      totals.requiredVoltages.push(voltage)
    }

    totals.estimatedCurrentByVoltage[voltage] =
      (totals.estimatedCurrentByVoltage[voltage] ?? 0) + current * entry.quantity
  }

  totals.requiredVoltages.sort((a, b) => a - b)
  return totals
}

export function componentDrawsPower(c: Component): boolean {
  return getVoltage(c) !== null && getCurrent(c) !== null
}
