import { Inject, Injectable } from '@nestjs/common'
import type { PatientRepository } from '../../domain/repositories/patient.repository'
import { PatientNotFoundError } from '../../domain/errors/patient.error'
import { PatientResponseMapper } from '../mappers/patient-response.mapper'
@Injectable()
export class GetPatientByIdUseCase {
  constructor(@Inject('PatientRepository') private readonly repository: PatientRepository) {}
  async execute(id: string) {
    const patient = await this.repository.findById(id)
    if (!patient) throw new PatientNotFoundError()
    return PatientResponseMapper.toResponse(patient)
  }
}
