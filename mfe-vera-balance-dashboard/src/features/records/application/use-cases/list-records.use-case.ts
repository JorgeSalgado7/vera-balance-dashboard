import type { SessionRecord } from '../../domain/entities/record'
import type { ListRecordsRepository } from '../../domain/repositories/list-records.repository'
export class ListRecordsUseCase {
  constructor(private readonly repository: ListRecordsRepository) {}
  execute(id: string): Promise<SessionRecord[]> { return this.repository.execute(id) }
}
