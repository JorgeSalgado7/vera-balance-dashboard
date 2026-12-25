import { api } from '../../../../infrastructure/http/api'
import type { Patient, PatientInput } from '../../domain/entities/patient'
import type { CreatePatientRepository } from '../../domain/repositories/create-patient.repository'
import { mapPatient } from '../mappers/patient.mapper'
import { mapPatientRequest } from '../mappers/patient-request.mapper'
export class CreatePatientAdapter implements CreatePatientRepository {
  async execute(input: PatientInput): Promise<Patient> {
    const { data } = await api.post<unknown>('/patients', mapPatientRequest(input))
    return mapPatient(data)
  }
}
