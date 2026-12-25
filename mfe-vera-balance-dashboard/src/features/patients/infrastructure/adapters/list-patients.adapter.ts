import { api } from '../../../../infrastructure/http/api'
import type { Patient } from '../../domain/entities/patient'
import type { ListPatientsRepository } from '../../domain/repositories/list-patients.repository'
import { mapPatient } from '../mappers/patient.mapper'
import { locales } from '../../../../locales'
export class ListPatientsAdapter implements ListPatientsRepository {
  async execute(): Promise<Patient[]> {
    const { data } = await api.get<unknown>('/patients')
    if (!Array.isArray(data)) throw new Error(locales.api.requestError)
    return data.map(mapPatient)
  }
}
