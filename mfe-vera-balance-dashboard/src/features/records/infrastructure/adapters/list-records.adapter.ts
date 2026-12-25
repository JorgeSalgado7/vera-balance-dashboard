import { api } from '../../../../infrastructure/http/api'
import type { SessionRecord } from '../../domain/entities/record'
import type { ListRecordsRepository } from '../../domain/repositories/list-records.repository'
export class ListRecordsAdapter implements ListRecordsRepository {
  async execute(id: string): Promise<SessionRecord[]> { return (await api.get<SessionRecord[]>(`/records/therapeutic-processes/${encodeURIComponent(id)}`)).data }
}
