import type { TherapeuticProcess } from '../../domain/entities/process'
import type { GetProcessRepository } from '../../domain/repositories/get-process.repository'
export class GetProcessUseCase {
  constructor(private readonly repository: GetProcessRepository) {}
  execute(id: string): Promise<TherapeuticProcess> { return this.repository.execute(id) }
}
