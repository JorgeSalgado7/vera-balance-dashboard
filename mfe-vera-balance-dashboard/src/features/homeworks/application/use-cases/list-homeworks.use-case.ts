import type { Homework } from '../../domain/entities/homework'
import type { ListHomeworksRepository } from '../../domain/repositories/list-homeworks.repository'
export class ListHomeworksUseCase {
  constructor(private readonly repository: ListHomeworksRepository) {}
  execute(id: string): Promise<Homework[]> { return this.repository.execute(id) }
}
