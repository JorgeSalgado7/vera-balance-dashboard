import type { Homework } from '../../domain/entities/homework'
import type { UpdateHomeworkRepository } from '../../domain/repositories/update-homework.repository'
export class UpdateHomeworkUseCase {
  constructor(private readonly repository: UpdateHomeworkRepository) {}
  execute(id: string, description: string): Promise<Homework> { return this.repository.execute(id, description) }
}
