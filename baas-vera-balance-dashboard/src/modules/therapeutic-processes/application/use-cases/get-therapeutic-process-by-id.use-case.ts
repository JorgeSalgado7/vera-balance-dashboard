import { Inject, Injectable } from '@nestjs/common'
import type { FindTherapeuticProcessByIdRepository } from '../../domain/repositories/find-therapeutic-process-by-id.repository'
import { TherapeuticProcessNotFoundError } from '../../domain/errors/therapeutic-process.error'
import { ResolveTherapeuticProcessService } from '../services/resolve-therapeutic-process.service'
import type { TherapeuticProcessResponseDto } from '../dtos/therapeutic-process-response.dto'
@Injectable()
export class GetTherapeuticProcessByIdUseCase {
  constructor(@Inject('FindTherapeuticProcessByIdRepository') private readonly repository: FindTherapeuticProcessByIdRepository, private readonly resolver: ResolveTherapeuticProcessService) {}
  async execute(id: string): Promise<TherapeuticProcessResponseDto> {
    const process = await this.repository.findById(id)
    if (!process) throw new TherapeuticProcessNotFoundError()
    return this.resolver.execute(process)
  }
}
