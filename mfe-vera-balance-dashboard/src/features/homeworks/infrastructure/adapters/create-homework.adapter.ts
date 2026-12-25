import { api } from '../../../../infrastructure/http/api'
import type { Homework } from '../../domain/entities/homework'
import type { CreateHomeworkRepository } from '../../domain/repositories/create-homework.repository'
export class CreateHomeworkAdapter implements CreateHomeworkRepository {
  async execute(record: string, description: string): Promise<Homework> { return (await api.post<Homework>('/homeworks', { record, description })).data }
}
