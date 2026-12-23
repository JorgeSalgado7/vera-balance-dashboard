import { Injectable } from '@nestjs/common'
import { GetUserByIdUseCase } from '../../../users/application/use-cases/get-user-by-id.use-case'
import { FindPatientsByIdsUseCase } from '../../../patients/application/use-cases/find-patients-by-ids.use-case'
import { GetTherapyTypesUseCase } from '../../../therapy-types/application/use-cases/get-therapy-types.use-case'
import type { TherapeuticProcessEntity } from '../../domain/entities/therapeutic-process.entity'
import { TherapeuticProcessRelatedDataError } from '../../domain/errors/therapeutic-process.error'
import type { TherapeuticProcessResponseDto } from '../dtos/therapeutic-process-response.dto'
@Injectable()
export class ResolveTherapeuticProcessService {
  constructor(private readonly users: GetUserByIdUseCase, private readonly patients: FindPatientsByIdsUseCase, private readonly types: GetTherapyTypesUseCase) {}
  async execute(process: TherapeuticProcessEntity): Promise<TherapeuticProcessResponseDto> {
    const [therapist, patients, types] = await Promise.all([this.users.execute(process.therapist), this.patients.execute(process.patients), this.types.execute()])
    const type = types.find(item => item.id === process.therapy_type)
    const patientsById = new Map(patients.map(patient => [patient.id, patient]))
    if (!type || process.patients.some(patientId => !patientsById.has(patientId))) throw new TherapeuticProcessRelatedDataError()
    return { id: process.pk, therapy_type: type, therapist: { id: therapist.id, name: therapist.name, professional_license: therapist.professional_license }, patients: process.patients.map(patientId => { const patient = patientsById.get(patientId)!; return { id: patient.id, name: patient.name } }), is_first_time: process.is_first_time, consultation_reason: process.consultation_reason, goals: process.goals, status: process.status, created_at: process.created_at, updated_at: process.updated_at }
  }
}
