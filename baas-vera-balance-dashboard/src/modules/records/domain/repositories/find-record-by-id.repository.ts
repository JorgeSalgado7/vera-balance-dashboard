import type { RecordEntity } from '../entities/record.entity'
export interface FindRecordByIdRepository {
  findById(id: string): Promise<RecordEntity | null>
}
