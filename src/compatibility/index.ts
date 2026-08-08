import type { Component, ProjectComponentEntry } from '../database/schema'
import { checkDriverMotor, checkPowerSupplyLoad, getCurrent, getVoltage, type CompatCheck } from './electrical'
import { checkMotorBearingFit } from './mechanical'

export interface CompatibilityResult extends CompatCheck {
  componentIds: [string, string]
}

export function runCompatibilityChecks(
  entries: ProjectComponentEntry[],
  componentsById: Map<string, Component>
): CompatibilityResult[] {
  const results: CompatibilityResult[] = []
  const componentEntries = entries
    .map((entry) => {
      const component = componentsById.get(entry.componentId)
      return component ? { component, quantity: entry.quantity } : null
    })
    .filter((entry): entry is { component: Component; quantity: number } => entry !== null)

  for (let i = 0; i < componentEntries.length; i++) {
    for (let j = i + 1; j < componentEntries.length; j++) {
      const a = componentEntries[i]
      const b = componentEntries[j]
      const pairChecks = checkPair(a.component, b.component, a.quantity, b.quantity)
      for (const check of pairChecks) {
        results.push({ ...check, componentIds: [a.component.id, b.component.id] })
      }
    }
  }

  return results
}

function checkPair(a: Component, b: Component, aQuantity: number, bQuantity: number): CompatCheck[] {
  if (a.category === 'Motor Driver' && b.category === 'Motor') {
    return checkDriverMotor(a, b)
  }
  if (a.category === 'Motor' && b.category === 'Motor Driver') {
    return checkDriverMotor(b, a)
  }

  if (a.category === 'Motor' && b.category === 'Bearing') {
    return checkMotorBearingFit(a, b)
  }
  if (a.category === 'Bearing' && b.category === 'Motor') {
    return checkMotorBearingFit(b, a)
  }

  if (a.category === 'Power Supply' && componentDrawsPower(b)) {
    return checkPowerSupplyLoad(
      withEffectiveSupplyQuantity(a, aQuantity),
      getVoltage(b) as number,
      (getCurrent(b) as number) * bQuantity,
      quantityLabel(b.name, bQuantity)
    )
  }
  if (b.category === 'Power Supply' && componentDrawsPower(a)) {
    return checkPowerSupplyLoad(
      withEffectiveSupplyQuantity(b, bQuantity),
      getVoltage(a) as number,
      (getCurrent(a) as number) * aQuantity,
      quantityLabel(a.name, aQuantity)
    )
  }

  return []
}

function withEffectiveSupplyQuantity(psu: Extract<Component, { category: 'Power Supply' }>, quantity: number) {
  if (quantity <= 1) return psu
  return {
    ...psu,
    name: quantityLabel(psu.name, quantity),
    specs: {
      ...psu.specs,
      maxCurrent: psu.specs.maxCurrent * quantity,
      maxPower: psu.specs.maxPower * quantity,
    },
  }
}

function quantityLabel(name: string, quantity: number): string {
  return quantity > 1 ? `${quantity}x ${name}` : name
}

function componentDrawsPower(c: Component): boolean {
  return getVoltage(c) !== null && getCurrent(c) !== null
}

export type { CompatCheck, CompatLevel } from './electrical'
export { calculateProjectTotals } from './calculations'
