import { Inject, Injectable } from '@nestjs/common'
import type { PatientRepository, PatientChanges } from '../../domain/repositories/patient.repository'
import { EmptyPatientUpdateError, PatientNotFoundError } from '../../domain/errors/patient.error'
import { PatientResponseMapper } from '../mappers/patient-response.mapper'
@Injectable()
export class UpdatePatientUseCase {
  constructor(@Inject('PatientRepository') private readonly repository: PatientRepository) {}
  async execute(id: string, changes: PatientChanges) {
    const defined = Object.fromEntries(Object.entries(changes).filter(([, value]) => value !== undefined)) as PatientChanges
    if (!Object.keys(defined).length) throw new EmptyPatientUpdateError()
    const patient = await this.repository.findById(id)
    if (!patient) throw new PatientNotFoundError()
    return PatientResponseMapper.toResponse(await this.repository.update(patient, defined, new Date().toISOString()))
  }
}
