import type { TherapeuticProcess, CreateProcessInput } from '../../domain/entities/process'
import type { CreateProcessRepository } from '../../domain/repositories/create-process.repository'
export class CreateProcessUseCase {
  constructor(private readonly repository: CreateProcessRepository) {}
  execute(input: CreateProcessInput): Promise<TherapeuticProcess> { return this.repository.execute(input) }
}
