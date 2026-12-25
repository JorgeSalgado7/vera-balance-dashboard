import type { Homework } from '../../domain/entities/homework'
import type { CreateHomeworkRepository } from '../../domain/repositories/create-homework.repository'
export class CreateHomeworkUseCase {
  constructor(private readonly repository: CreateHomeworkRepository) {}
  execute(record: string, description: string): Promise<Homework> { return this.repository.execute(record, description) }
}
