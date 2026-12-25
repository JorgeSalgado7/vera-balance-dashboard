export type Attendance = 'attended' | 'cancelled' | 'late' | 'absent'
export interface SessionRecord { id: string; session_date: string; attendance: Attendance; resume: string | null; tools: string | null; therapeutic_process: string; created_at: string; updated_at: string }
export interface CreateRecordInput { session_date: string; attendance: Attendance; resume: string | null; tools: string | null; therapeutic_process: string }
export type UpdateRecordInput = Omit<CreateRecordInput, 'therapeutic_process'>
