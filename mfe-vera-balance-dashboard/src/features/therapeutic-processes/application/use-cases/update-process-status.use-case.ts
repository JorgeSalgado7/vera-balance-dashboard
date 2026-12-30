import type { ProcessStatus } from '../../domain/entities/process'
import type { UpdateProcessStatusRepository } from '../../domain/repositories/update-process-status.repository'
export class UpdateProcessStatusUseCase {
  constructor(private readonly repository: UpdateProcessStatusRepository) {}
  execute(id: string, status: ProcessStatus) { return this.repository.execute(id, status) }
}
