import type { Component, DriverComponent, MotorComponent, PowerSupplyComponent } from '../database/schema'

export type CompatLevel = 'ok' | 'warning' | 'error'

export interface CompatCheck {
  level: CompatLevel
  message: string
}

export function checkDriverMotor(driver: DriverComponent, motor: MotorComponent): CompatCheck[] {
  const checks: CompatCheck[] = []

  if (motor.specs.voltage < driver.specs.inputVoltageMin || motor.specs.voltage > driver.specs.inputVoltageMax) {
    checks.push({
      level: 'error',
      message: `${motor.name} runs at ${motor.specs.voltage}V, outside ${driver.name}'s ${driver.specs.inputVoltageMin}-${driver.specs.inputVoltageMax}V range`,
    })
  } else {
    checks.push({ level: 'ok', message: 'Voltage matches' })
  }

  if (motor.specs.current > driver.specs.outputCurrentMax) {
    checks.push({
      level: 'error',
      message: `${motor.name} draws ${motor.specs.current}A, exceeds driver max of ${driver.specs.outputCurrentMax}A`,
    })
  } else if (motor.specs.current > driver.specs.outputCurrentMax * 0.9) {
    checks.push({ level: 'warning', message: 'Motor current is close to driver max, consider headroom' })
  } else {
    checks.push({ level: 'ok', message: 'Current capacity sufficient' })
  }

  if (!driver.specs.compatibleMountingTypes.includes(motor.specs.mountingType)) {
    checks.push({
      level: 'warning',
      message: `${driver.name} is not listed as compatible with ${motor.specs.mountingType} motors`,
    })
  }

  return checks
}

export function checkPowerSupplyLoad(
  psu: PowerSupplyComponent,
  loadVoltage: number,
  loadCurrent: number,
  loadName: string
): CompatCheck[] {
  const checks: CompatCheck[] = []

  if (psu.specs.outputVoltage !== loadVoltage) {
    checks.push({
      level: 'error',
      message: `${loadName} needs ${loadVoltage}V, supply outputs ${psu.specs.outputVoltage}V`,
    })
  } else {
    checks.push({ level: 'ok', message: 'Voltage matches' })
  }

  if (loadCurrent > psu.specs.maxCurrent) {
    checks.push({
      level: 'error',
      message: `${loadName} draws ${loadCurrent}A, exceeds supply max of ${psu.specs.maxCurrent}A`,
    })
  } else {
    checks.push({ level: 'ok', message: 'Current capacity sufficient' })
  }

  return checks
}

export function getVoltage(c: Component): number | null {
  switch (c.category) {
    case 'Motor':
    case 'LED/Lamp':
    case 'Sensor':
      return c.specs.voltage
    case 'Power Supply':
      return c.specs.outputVoltage
    default:
      return null
  }
}

export function getCurrent(c: Component): number | null {
  switch (c.category) {
    case 'Motor':
    case 'LED/Lamp':
    case 'Sensor':
      return c.specs.current
    case 'Motor Driver':
      return c.specs.outputCurrentMax
    default:
      return null
  }
}
