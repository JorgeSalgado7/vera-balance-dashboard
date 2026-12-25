import type { Patient, PatientInput } from '../../domain/entities/patient'
import type { CreatePatientRepository } from '../../domain/repositories/create-patient.repository'
export class CreatePatientUseCase {
  constructor(private readonly repository: CreatePatientRepository) {}
  execute(input: PatientInput): Promise<Patient> { return this.repository.execute(input) }
}
