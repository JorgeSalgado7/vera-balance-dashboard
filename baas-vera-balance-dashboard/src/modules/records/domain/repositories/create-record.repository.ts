import type { RecordEntity } from '../entities/record.entity'
export interface CreateRecordRepository { create(record: RecordEntity): Promise<RecordEntity> }
