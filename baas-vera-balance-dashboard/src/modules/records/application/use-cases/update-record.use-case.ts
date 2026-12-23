import { Inject, Injectable } from '@nestjs/common'
import type { FindRecordByIdRepository } from '../../domain/repositories/find-record-by-id.repository'
import type { UpdateRecordRepository } from '../../domain/repositories/update-record.repository'
import { EmptyRecordUpdateError, RecordNotFoundError } from '../../domain/errors/record.error'
import type { UpdateRecordDto } from '../dtos/update-record.dto'
import { RecordResponseMapper } from '../mappers/record-response.mapper'
@Injectable()
export class UpdateRecordUseCase {
  constructor(@Inject('FindRecordByIdRepository') private readonly find: FindRecordByIdRepository, @Inject('UpdateRecordRepository') private readonly repository: UpdateRecordRepository) {}
  async execute(id: string, input: UpdateRecordDto) {
    const changes = Object.fromEntries(Object.entries(input).filter(([, value]) => value !== undefined)) as UpdateRecordDto
    if (!Object.keys(changes).length) throw new EmptyRecordUpdateError()
    const record = await this.find.findById(id)
    if (!record) throw new RecordNotFoundError()
    return RecordResponseMapper.toResponse(await this.repository.update(record, changes, new Date().toISOString()))
  }
}
