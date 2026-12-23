export type TherapeuticProcessStatus = 'active' | 'discharged' | 'interrupted' | 'cancelled'

export interface TherapeuticProcessEntity {
  pk: string
  sk: 'THERAPEUTIC_PROCESS'
  gsi1pk: 'THERAPEUTIC_PROCESS'
  gsi1sk: string
  gsi3pk: string
  gsi3sk: string
  therapy_type: string
  therapist: string
  patients: string[]
  is_first_time: boolean
  consultation_reason: string
  goals: string
  status: TherapeuticProcessStatus
  created_at: string
  updated_at: string
}
