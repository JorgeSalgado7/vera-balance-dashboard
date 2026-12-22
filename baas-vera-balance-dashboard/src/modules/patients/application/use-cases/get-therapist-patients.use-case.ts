import { Inject, Injectable } from '@nestjs/common'
import { GetUserByIdUseCase } from '../../../users/application/use-cases/get-user-by-id.use-case'
import { UserNotFoundError } from '../../../users/domain/errors/user.error'
import type { PatientRepository } from '../../domain/repositories/patient.repository'
import { TherapistNotFoundError } from '../../domain/errors/patient.error'
import { PatientResponseMapper } from '../mappers/patient-response.mapper'
@Injectable()
export class GetTherapistPatientsUseCase {
  constructor(@Inject('PatientRepository') private readonly repository: PatientRepository, private readonly users: GetUserByIdUseCase) {}
  async execute(id: string) {
    let user
    try { user = await this.users.execute(id) } catch (error) { if (error instanceof UserNotFoundError) throw new TherapistNotFoundError(); throw error }
    if (user.role !== 'therapist') throw new TherapistNotFoundError()
    const ids = [...new Set(await this.repository.findIdsByTherapist(id))]
    if (!ids.length) return []
    return (await this.repository.findByIds(ids)).map(PatientResponseMapper.toResponse)
  }
}
