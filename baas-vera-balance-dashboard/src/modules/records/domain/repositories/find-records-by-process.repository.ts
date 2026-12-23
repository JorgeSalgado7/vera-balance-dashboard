import type { RecordEntity } from '../entities/record.entity'
export interface FindRecordsByProcessRepository { findByProcess(id: string): Promise<RecordEntity[]> }
