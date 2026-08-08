export type ComponentCategory =
  | 'Motor'
  | 'Motor Driver'
  | 'Bearing'
  | 'LED/Lamp'
  | 'Power Supply'
  | 'Sensor'
  | 'Fastener'

export type MountingType =
  | 'NEMA 17'
  | 'NEMA 23'
  | 'NEMA 34'
  | 'Screw'
  | 'Panel'
  | 'Press-fit'
  | 'DIN Rail'
  | 'None'

interface BaseComponent {
  id: string
  name: string
  category: ComponentCategory
  manufacturer: string
  price: number // usd
  purchaseUrl: string
  imageUrl?: string
  description?: string
}

export interface MotorSpecs {
  voltage: number
  current: number // amps, rated
  power: number // watts
  rpm: number
  torque: number // N*cm holding torque
  mountingType: MountingType
  shaftDiameter: number // mm
  bodyLength: number // mm
  weight: number // grams
}

export interface DriverSpecs {
  inputVoltageMin: number
  inputVoltageMax: number
  outputCurrentMax: number // amps per phase
  logicVoltage: number
  compatibleMountingTypes: MountingType[]
  microstepping: boolean
}

export interface BearingSpecs {
  innerDiameter: number // mm
  outerDiameter: number // mm
  width: number // mm
  bearingType: 'Ball' | 'Roller' | 'Thrust' | 'Sleeve'
  material: string
}

export interface LedSpecs {
  voltage: number
  current: number // amps
  colorTempK?: number
  lumens?: number
  mountingType: MountingType
}

export interface PowerSupplySpecs {
  outputVoltage: number
  maxCurrent: number
  maxPower: number
  connectorType: string
  mountingType: MountingType
}

export interface SensorSpecs {
  voltage: number
  current: number
  interface: 'I2C' | 'SPI' | 'Analog' | 'Digital' | 'UART'
  rangeDescription?: string
}

export interface FastenerSpecs {
  threadSize: string // e.g. M3, M4, #6-32
  length: number // mm
  headType: string
  material: string
}

export type MotorComponent = BaseComponent & { category: 'Motor'; specs: MotorSpecs }
export type DriverComponent = BaseComponent & { category: 'Motor Driver'; specs: DriverSpecs }
export type BearingComponent = BaseComponent & { category: 'Bearing'; specs: BearingSpecs }
export type LedComponent = BaseComponent & { category: 'LED/Lamp'; specs: LedSpecs }
export type PowerSupplyComponent = BaseComponent & { category: 'Power Supply'; specs: PowerSupplySpecs }
export type SensorComponent = BaseComponent & { category: 'Sensor'; specs: SensorSpecs }
export type FastenerComponent = BaseComponent & { category: 'Fastener'; specs: FastenerSpecs }

export type Component =
  | MotorComponent
  | DriverComponent
  | BearingComponent
  | LedComponent
  | PowerSupplyComponent
  | SensorComponent
  | FastenerComponent

export interface ProjectComponentEntry {
  componentId: string
  quantity: number
  notes?: string
}

export interface Project {
  id: string
  name: string
  description?: string
  entries: ProjectComponentEntry[]
  createdAt: number
  updatedAt: number
}

export const CATEGORIES: ComponentCategory[] = [
  'Motor',
  'Motor Driver',
  'Bearing',
  'LED/Lamp',
  'Power Supply',
  'Sensor',
  'Fastener',
]
