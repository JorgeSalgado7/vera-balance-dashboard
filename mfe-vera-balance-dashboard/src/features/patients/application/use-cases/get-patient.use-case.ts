import type { Patient } from '../../domain/entities/patient'
import type { GetPatientRepository } from '../../domain/repositories/get-patient.repository'
export class GetPatientUseCase {
  constructor(private readonly repository: GetPatientRepository) {}
  execute(id: string): Promise<Patient> { return this.repository.execute(id) }
}
