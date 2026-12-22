import { Inject, Injectable } from '@nestjs/common'
import type { PatientRepository } from '../../domain/repositories/patient.repository'
import { PatientResponseMapper } from '../mappers/patient-response.mapper'
@Injectable()
export class GetPatientsUseCase {
  constructor(@Inject('PatientRepository') private readonly repository: PatientRepository) {}
  async execute() { return (await this.repository.findAll()).map(PatientResponseMapper.toResponse) }
}
