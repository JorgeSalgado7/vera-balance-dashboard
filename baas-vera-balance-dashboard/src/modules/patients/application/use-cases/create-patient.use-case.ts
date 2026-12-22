import { Inject, Injectable } from '@nestjs/common'
import { randomUUID } from 'crypto'
import type { PatientRepository } from '../../domain/repositories/patient.repository'
import { PatientResponseMapper } from '../mappers/patient-response.mapper'
import type { CreatePatientDto } from '../dtos/patient.dto'
@Injectable()
export class CreatePatientUseCase {
  constructor(@Inject('PatientRepository') private readonly repository: PatientRepository) {}
  async execute(dto: CreatePatientDto) {
    const id = randomUUID(); const now = new Date().toISOString()
    const patient = await this.repository.create({ ...dto, pk: id, sk: 'PATIENT', gsi1pk: 'PATIENT', gsi1sk: `PATIENT#${id}`, guardian: dto.guardian ?? null, phone_number: dto.phone_number ?? null, partner_data: dto.partner_data ?? null, created_at: now, updated_at: now })
    return PatientResponseMapper.toResponse(patient)
  }
}
