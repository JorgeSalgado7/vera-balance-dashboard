import type { TherapyType } from '../../domain/entities/process'
import type { ListTherapyTypesRepository } from '../../domain/repositories/list-therapy-types.repository'
export class ListTherapyTypesUseCase {
  constructor(private readonly repository: ListTherapyTypesRepository) {}
  execute(): Promise<TherapyType[]> { return this.repository.execute() }
}
