import { api } from '../../../../infrastructure/http/api'
import type { Patient } from '../../domain/entities/patient'
import type { GetTherapistPatientsRepository } from '../../domain/repositories/get-therapist-patients.repository'
import { mapPatient } from '../mappers/patient.mapper'
import { locales } from '../../../../locales'
export class GetTherapistPatientsAdapter implements GetTherapistPatientsRepository {
  async execute(therapistId: string): Promise<Patient[]> {
    const { data } = await api.get<unknown>(`/patients/therapists/${encodeURIComponent(therapistId)}`)
    if (!Array.isArray(data)) throw new Error(locales.api.requestError)
    return data.map(mapPatient)
  }
}
