export type RecordAttendance = 'attended' | 'cancelled' | 'late' | 'absent'
export interface RecordEntity {
  pk: string
  sk: 'RECORD'
  gsi1pk: 'RECORD'
  gsi1sk: string
  gsi2pk: string
  gsi2sk: string
  session_date: string
  attendance: RecordAttendance
  resume: string | null
  tools: string | null
  therapeutic_process: string
  created_at: string
  updated_at: string
}
