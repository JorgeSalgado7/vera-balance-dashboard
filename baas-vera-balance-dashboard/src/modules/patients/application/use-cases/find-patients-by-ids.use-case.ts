import { Inject, Injectable } from '@nestjs/common'
import type { PatientRepository } from '../../domain/repositories/patient.repository'
import { PatientResponseMapper } from '../mappers/patient-response.mapper'
@Injectable()
export class FindPatientsByIdsUseCase {
  constructor(@Inject('PatientRepository') private readonly repository: PatientRepository) {}
  async execute(ids: string[]) {
    if (!ids.length) return []
    return (await this.repository.findByIds([...new Set(ids)])).map(PatientResponseMapper.toResponse)
  }
}
