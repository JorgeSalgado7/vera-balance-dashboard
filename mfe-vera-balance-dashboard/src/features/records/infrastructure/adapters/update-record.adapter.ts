import { api } from '../../../../infrastructure/http/api'
import type { SessionRecord, UpdateRecordInput } from '../../domain/entities/record'
import type { UpdateRecordRepository } from '../../domain/repositories/update-record.repository'
export class UpdateRecordAdapter implements UpdateRecordRepository {
  async execute(id: string, input: UpdateRecordInput): Promise<SessionRecord> { return (await api.patch<SessionRecord>(`/records/${encodeURIComponent(id)}`, input)).data }
}
