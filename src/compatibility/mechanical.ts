import type { BearingComponent, MotorComponent } from '../database/schema'
import type { CompatCheck } from './electrical'

const SHAFT_FIT_TOLERANCE = 0.2 // mm, loose running fit

export function checkMotorBearingFit(motor: MotorComponent, bearing: BearingComponent): CompatCheck[] {
  const checks: CompatCheck[] = []
  const diff = bearing.specs.innerDiameter - motor.specs.shaftDiameter

  if (diff < 0) {
    checks.push({
      level: 'error',
      message: `Bearing bore ${bearing.specs.innerDiameter}mm is smaller than shaft ${motor.specs.shaftDiameter}mm`,
    })
  } else if (diff > SHAFT_FIT_TOLERANCE) {
    checks.push({
      level: 'warning',
      message: `Bearing bore ${bearing.specs.innerDiameter}mm is loose on ${motor.specs.shaftDiameter}mm shaft`,
    })
  } else {
    checks.push({ level: 'ok', message: 'Shaft fits bearing bore' })
  }

  return checks
}

export function checkMountingMatch(a: { mountingType: string }, b: { mountingType: string }): CompatCheck {
  if (a.mountingType === 'None' || b.mountingType === 'None') {
    return { level: 'ok', message: 'No mounting constraint' }
  }
  if (a.mountingType === b.mountingType) {
    return { level: 'ok', message: 'Mounting pattern matches' }
  }
  return {
    level: 'warning',
    message: `Mounting types differ: ${a.mountingType} vs ${b.mountingType}`,
  }
}
