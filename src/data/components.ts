import { collection, getDocs, orderBy, query } from 'firebase/firestore'
import type { Component } from '../database/schema'
import { db } from '../firebase/config'
import seedComponents from './seed-components.json'

const COMPONENTS_COLLECTION = 'components'

export interface ComponentLoadResult {
  components: Component[]
  source: 'firebase' | 'seed'
  error?: string
}

const fallbackComponents = seedComponents as Component[]

export function buildComponentIndex(components: Component[]): Map<string, Component> {
  return new Map(components.map((component) => [component.id, component]))
}

export async function loadComponents(): Promise<ComponentLoadResult> {
  if (!db) {
    return { components: fallbackComponents, source: 'seed' }
  }

  try {
    const snapshot = await getDocs(query(collection(db, COMPONENTS_COLLECTION), orderBy('name')))
    const components = snapshot.docs.map((doc) => {
      const data = doc.data()
      return {
        ...data,
        id: typeof data.id === 'string' ? data.id : doc.id,
      } as Component
    })

    if (components.length === 0) {
      return {
        components: fallbackComponents,
        source: 'seed',
        error: 'Firebase is configured, but the components collection is empty.',
      }
    }

    return { components, source: 'firebase' }
  } catch (error) {
    return {
      components: fallbackComponents,
      source: 'seed',
      error: error instanceof Error ? error.message : 'Could not load components from Firebase.',
    }
  }
}
