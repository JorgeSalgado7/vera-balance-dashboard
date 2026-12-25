import { api } from '../../../../infrastructure/http/api'
import type { Homework } from '../../domain/entities/homework'
import type { UpdateHomeworkRepository } from '../../domain/repositories/update-homework.repository'
export class UpdateHomeworkAdapter implements UpdateHomeworkRepository {
  async execute(id: string, description: string): Promise<Homework> { return (await api.patch<Homework>(`/homeworks/${encodeURIComponent(id)}`, { description })).data }
}
