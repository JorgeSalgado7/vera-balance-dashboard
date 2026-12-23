import { Inject, Injectable } from '@nestjs/common'
import { GetPatientByIdUseCase } from '../../../patients/application/use-cases/get-patient-by-id.use-case'
import type { FindTherapeuticProcessesByPatientRepository } from '../../domain/repositories/find-therapeutic-processes-by-patient.repository'
import { ResolveTherapeuticProcessService } from '../services/resolve-therapeutic-process.service'
@Injectable()
export class GetTherapeuticProcessesByPatientUseCase {
  constructor(@Inject('FindTherapeuticProcessesByPatientRepository') private readonly repository: FindTherapeuticProcessesByPatientRepository, private readonly patients: GetPatientByIdUseCase, private readonly resolver: ResolveTherapeuticProcessService) {}
  async execute(id: string) { await this.patients.execute(id); return Promise.all((await this.repository.findByPatient(id)).map(value => this.resolver.execute(value))) }
}
