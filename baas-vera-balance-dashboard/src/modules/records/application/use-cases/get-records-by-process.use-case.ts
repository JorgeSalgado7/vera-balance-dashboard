import { Inject, Injectable } from '@nestjs/common'
import { GetTherapeuticProcessByIdUseCase } from '../../../therapeutic-processes/application/use-cases/get-therapeutic-process-by-id.use-case'
import type { FindRecordsByProcessRepository } from '../../domain/repositories/find-records-by-process.repository'
import { RecordResponseMapper } from '../mappers/record-response.mapper'
@Injectable()
export class GetRecordsByProcessUseCase {
  constructor(@Inject('FindRecordsByProcessRepository') private readonly repository: FindRecordsByProcessRepository, private readonly processes: GetTherapeuticProcessByIdUseCase) {}
  async execute(id: string) {
    await this.processes.execute(id)
    return (await this.repository.findByProcess(id)).map(RecordResponseMapper.toResponse)
  }
}
