import type { SessionRecord, CreateRecordInput } from '../../domain/entities/record'
import type { CreateRecordRepository } from '../../domain/repositories/create-record.repository'
export class CreateRecordUseCase {
  constructor(private readonly repository: CreateRecordRepository) {}
  execute(input: CreateRecordInput): Promise<SessionRecord> { return this.repository.execute(input) }
}
