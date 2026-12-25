import type { Patient } from '../../domain/entities/patient'
import type { GetTherapistPatientsRepository } from '../../domain/repositories/get-therapist-patients.repository'
export class GetTherapistPatientsUseCase {
  constructor(private readonly repository: GetTherapistPatientsRepository) {}
  execute(therapistId: string): Promise<Patient[]> { return this.repository.execute(therapistId) }
}
