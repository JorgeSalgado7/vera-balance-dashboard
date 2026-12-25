import type { TherapeuticProcess } from '../../domain/entities/process'
import type { ListProcessesRepository } from '../../domain/repositories/list-processes.repository'
export class ListProcessesUseCase {
  constructor(private readonly repository: ListProcessesRepository) {}
  execute(): Promise<TherapeuticProcess[]> { return this.repository.execute() }
}
