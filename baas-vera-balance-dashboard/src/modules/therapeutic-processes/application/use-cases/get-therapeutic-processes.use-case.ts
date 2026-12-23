import { Inject, Injectable } from '@nestjs/common'
import type { FindAllTherapeuticProcessesRepository } from '../../domain/repositories/find-all-therapeutic-processes.repository'
import { ResolveTherapeuticProcessService } from '../services/resolve-therapeutic-process.service'
@Injectable()
export class GetTherapeuticProcessesUseCase {
  constructor(@Inject('FindAllTherapeuticProcessesRepository') private readonly repository: FindAllTherapeuticProcessesRepository, private readonly resolver: ResolveTherapeuticProcessService) {}
  async execute() { return Promise.all((await this.repository.findAll()).map(value => this.resolver.execute(value))) }
}
