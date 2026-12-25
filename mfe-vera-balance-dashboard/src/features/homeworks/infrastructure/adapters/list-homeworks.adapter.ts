import { api } from '../../../../infrastructure/http/api'
import type { Homework } from '../../domain/entities/homework'
import type { ListHomeworksRepository } from '../../domain/repositories/list-homeworks.repository'
export class ListHomeworksAdapter implements ListHomeworksRepository {
  async execute(id: string): Promise<Homework[]> { return (await api.get<Homework[]>(`/homeworks/records/${encodeURIComponent(id)}`)).data }
}
