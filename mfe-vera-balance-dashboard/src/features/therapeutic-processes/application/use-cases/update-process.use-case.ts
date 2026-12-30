import type { UpdateProcessInput } from '../../domain/entities/process'
import type { UpdateProcessRepository } from '../../domain/repositories/update-process.repository'
export class UpdateProcessUseCase {
  constructor(private readonly repository: UpdateProcessRepository) {}
  execute(id: string, input: UpdateProcessInput) { return this.repository.execute(id, input) }
}
