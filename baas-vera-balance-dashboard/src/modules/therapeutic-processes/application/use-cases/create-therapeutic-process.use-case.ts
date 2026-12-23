import { Inject, Injectable } from '@nestjs/common'
import { randomUUID } from 'crypto'
import { GetUserByIdUseCase } from '../../../users/application/use-cases/get-user-by-id.use-case'
import { FindPatientsByIdsUseCase } from '../../../patients/application/use-cases/find-patients-by-ids.use-case'
import { GetTherapyTypesUseCase } from '../../../therapy-types/application/use-cases/get-therapy-types.use-case'
import type { CreateTherapeuticProcessRepository } from '../../domain/repositories/create-therapeutic-process.repository'
import { ValidateTherapyParticipantsDomainService } from '../../domain/services/validate-therapy-participants.domain-service'
import { InvalidProcessTherapistError, ProcessPatientNotFoundError } from '../../domain/errors/therapeutic-process.error'
import type { CreateTherapeuticProcessDto } from '../dtos/create-therapeutic-process.dto'
import type { TherapeuticProcessResponseDto } from '../dtos/therapeutic-process-response.dto'
@Injectable()
export class CreateTherapeuticProcessUseCase {
  constructor(@Inject('CreateTherapeuticProcessRepository') private readonly repository: CreateTherapeuticProcessRepository, private readonly users: GetUserByIdUseCase, private readonly patients: FindPatientsByIdsUseCase, private readonly types: GetTherapyTypesUseCase, private readonly validate: ValidateTherapyParticipantsDomainService) {}
  async execute(dto: CreateTherapeuticProcessDto): Promise<TherapeuticProcessResponseDto> {
    const [therapist, patients, types] = await Promise.all([this.users.execute(dto.therapist), this.patients.execute(dto.patients), this.types.execute()])
    if (therapist.role !== 'therapist') throw new InvalidProcessTherapistError()
    const byId = new Map(patients.map(patient => [patient.id, patient]))
    if (dto.patients.some(id => !byId.has(id))) throw new ProcessPatientNotFoundError()
    const participants = dto.patients.map(id => byId.get(id)!)
    this.validate.execute(dto.therapy_type, participants, types)
    const id = randomUUID(); const now = new Date().toISOString()
    const saved = await this.repository.create({ pk: id, sk: 'THERAPEUTIC_PROCESS', gsi1pk: 'THERAPEUTIC_PROCESS', gsi1sk: `THERAPEUTIC_PROCESS#${id}`, gsi3pk: `THERAPIST#${dto.therapist}`, gsi3sk: `THERAPEUTIC_PROCESS#${id}`, therapy_type: dto.therapy_type, therapist: dto.therapist, patients: dto.patients, is_first_time: dto.is_first_time, consultation_reason: dto.consultation_reason, goals: dto.goals, status: dto.status, created_at: now, updated_at: now })
    const type = types.find(value => value.id === saved.therapy_type)!
    return { id: saved.pk, therapy_type: type, therapist: { id: therapist.id, name: therapist.name, professional_license: therapist.professional_license }, patients: participants.map(patient => ({ id: patient.id, name: patient.name })), is_first_time: saved.is_first_time, consultation_reason: saved.consultation_reason, goals: saved.goals, status: saved.status, created_at: saved.created_at, updated_at: saved.updated_at }
  }
}
