export interface TherapyType { id: string; name: string; icon: string }
export type ProcessStatus = 'active' | 'discharged' | 'interrupted' | 'cancelled'
export interface TherapeuticProcess {
  id: string; therapy_type: TherapyType; therapist: { id: string; name: string; professional_license: string }
  patients: { id: string; name: string }[]; is_first_time: boolean; consultation_reason: string; goals: string
  status: ProcessStatus; created_at: string; updated_at: string
}
export interface CreateProcessInput { therapy_type: string; therapist: string; patients: string[]; is_first_time: boolean; consultation_reason: string; goals: string; status: ProcessStatus }
export type UpdateProcessInput = Partial<Omit<CreateProcessInput, 'status'>>
