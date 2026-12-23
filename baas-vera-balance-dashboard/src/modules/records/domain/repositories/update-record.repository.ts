import type { RecordEntity } from '../entities/record.entity'
export type RecordChanges = Partial<Pick<RecordEntity, 'session_date' | 'attendance' | 'resume' | 'tools'>>
export interface UpdateRecordRepository { update(record: RecordEntity, changes: RecordChanges, updatedAt: string): Promise<RecordEntity> }
