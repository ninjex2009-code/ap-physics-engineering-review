import type { LearnerProfile } from '../types/curriculum'

const STORAGE_KEY = 'phys_eng_review_profiles_v1'

export interface StoredProfilesState {
  activeId: 'learner-1' | 'learner-2'
  profiles: Record<'learner-1' | 'learner-2', LearnerProfile>
}

const DEFAULT_STATE: StoredProfilesState = {
  activeId: 'learner-1',
  profiles: {
    'learner-1': {
      id: 'learner-1',
      name: 'Learner 1',
      unitProgress: {},
    },
    'learner-2': {
      id: 'learner-2',
      name: 'Learner 2',
      unitProgress: {},
    },
  },
}

export function loadProfiles(): StoredProfilesState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_STATE
    const parsed = JSON.parse(raw) as StoredProfilesState
    if (!parsed.profiles?.['learner-1'] || !parsed.profiles?.['learner-2']) {
      return DEFAULT_STATE
    }
    return parsed
  } catch {
    return DEFAULT_STATE
  }
}

export function saveProfiles(state: StoredProfilesState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Ignore storage quota errors
  }
}
