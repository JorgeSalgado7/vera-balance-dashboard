import { api } from '../../../../infrastructure/http/api'
import type { Patient, PatientInput } from '../../domain/entities/patient'
import type { UpdatePatientRepository } from '../../domain/repositories/update-patient.repository'
import { mapPatient } from '../mappers/patient.mapper'
import { mapPatientRequest } from '../mappers/patient-request.mapper'
export class UpdatePatientAdapter implements UpdatePatientRepository {
  async execute(id: string, input: PatientInput): Promise<Patient> {
    const { data } = await api.patch<unknown>(`/patients/${encodeURIComponent(id)}`, mapPatientRequest(input))
    return mapPatient(data)
  }
}
