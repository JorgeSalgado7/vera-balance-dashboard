import { api } from '../../../../infrastructure/http/api'
import type { SessionRecord, CreateRecordInput } from '../../domain/entities/record'
import type { CreateRecordRepository } from '../../domain/repositories/create-record.repository'
export class CreateRecordAdapter implements CreateRecordRepository {
  async execute(input: CreateRecordInput): Promise<SessionRecord> { return (await api.post<SessionRecord>('/records', input)).data }
}
