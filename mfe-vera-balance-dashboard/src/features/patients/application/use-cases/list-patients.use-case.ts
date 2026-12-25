import type { Patient } from '../../domain/entities/patient'
import type { ListPatientsRepository } from '../../domain/repositories/list-patients.repository'
export class ListPatientsUseCase {
  constructor(private readonly repository: ListPatientsRepository) {}
  execute(): Promise<Patient[]> { return this.repository.execute() }
}
