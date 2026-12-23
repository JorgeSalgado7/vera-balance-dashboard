import { Inject, Injectable } from '@nestjs/common'
import { randomUUID } from 'crypto'
import { GetRecordByIdUseCase } from '../../../records/application/use-cases/get-record-by-id.use-case'
import type { HomeworkRepository } from '../../domain/repositories/homework.repository'
import type { CreateHomeworkDto } from '../dtos/create-homework.dto'
import { HomeworkResponseMapper } from '../mappers/homework-response.mapper'
@Injectable()
export class CreateHomeworkUseCase {
  constructor(@Inject('HomeworkRepository') private readonly repository: HomeworkRepository, private readonly records: GetRecordByIdUseCase) {}
  async execute(dto: CreateHomeworkDto) {
    const record = await this.records.execute(dto.record); const id = randomUUID(); const now = new Date().toISOString()
    const homework = await this.repository.create({ pk: id, sk: 'HOME_WORK', gsi1pk: 'HOME_WORK', gsi1sk: `HOME_WORK#${id}`, gsi2pk: `RECORD#${dto.record}`, gsi2sk: `HOME_WORK#${id}`, description: dto.description, record: dto.record, therapeutic_process: record.therapeutic_process, created_at: now, updated_at: now })
    return HomeworkResponseMapper.toResponse(homework, record.therapeutic_process)
  }
}
