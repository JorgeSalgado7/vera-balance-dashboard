import { Inject, Injectable } from '@nestjs/common'
import type { FindRecordByIdRepository } from '../../domain/repositories/find-record-by-id.repository'
import { RecordNotFoundError } from '../../domain/errors/record.error'
import { RecordResponseMapper } from '../mappers/record-response.mapper'
@Injectable()
export class GetRecordByIdUseCase {
  constructor(@Inject('FindRecordByIdRepository') private readonly repository: FindRecordByIdRepository) {}
  async execute(id: string) {
    const record = await this.repository.findById(id)
    if (!record) throw new RecordNotFoundError()
    return RecordResponseMapper.toResponse(record)
  }
}
