import { api } from '../../../../infrastructure/http/api'
import type { Patient } from '../../domain/entities/patient'
import type { GetPatientRepository } from '../../domain/repositories/get-patient.repository'
import { mapPatient } from '../mappers/patient.mapper'
export class GetPatientAdapter implements GetPatientRepository {
  async execute(id: string): Promise<Patient> {
    const { data } = await api.get<unknown>(`/patients/${encodeURIComponent(id)}`)
    return mapPatient(data)
  }
}
