import type { SessionRecord, UpdateRecordInput } from '../../domain/entities/record'
import type { UpdateRecordRepository } from '../../domain/repositories/update-record.repository'
export class UpdateRecordUseCase {
  constructor(private readonly repository: UpdateRecordRepository) {}
  execute(id: string, input: UpdateRecordInput): Promise<SessionRecord> { return this.repository.execute(id, input) }
}
