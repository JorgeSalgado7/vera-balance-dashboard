import type { Patient, PatientInput } from '../../domain/entities/patient'
import type { UpdatePatientRepository } from '../../domain/repositories/update-patient.repository'
export class UpdatePatientUseCase {
  constructor(private readonly repository: UpdatePatientRepository) {}
  execute(id: string, input: PatientInput): Promise<Patient> { return this.repository.execute(id, input) }
}
