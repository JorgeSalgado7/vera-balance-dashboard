import { Inject, Injectable } from '@nestjs/common'
import { randomUUID } from 'crypto'
import { GetTherapeuticProcessByIdUseCase } from '../../../therapeutic-processes/application/use-cases/get-therapeutic-process-by-id.use-case'
import type { CreateRecordRepository } from '../../domain/repositories/create-record.repository'
import { RecordResponseMapper } from '../mappers/record-response.mapper'
import type { CreateRecordDto } from '../dtos/create-record.dto'
@Injectable()
export class CreateRecordUseCase {
  constructor(@Inject('CreateRecordRepository') private readonly repository: CreateRecordRepository, private readonly processes: GetTherapeuticProcessByIdUseCase) {}
  async execute(dto: CreateRecordDto) {
    await this.processes.execute(dto.therapeutic_process)
    const id = randomUUID(); const now = new Date().toISOString()
    const record = await this.repository.create({ pk: id, sk: 'RECORD', gsi1pk: 'RECORD', gsi1sk: `RECORD#${id}`, gsi2pk: `THERAPEUTIC_PROCESS#${dto.therapeutic_process}`, gsi2sk: `RECORD#${id}`, session_date: dto.session_date, attendance: dto.attendance, resume: dto.resume ?? null, tools: dto.tools ?? null, therapeutic_process: dto.therapeutic_process, created_at: now, updated_at: now })
    return RecordResponseMapper.toResponse(record)
  }
}
