import { Inject, Injectable } from '@nestjs/common'
import { GetRecordByIdUseCase } from '../../../records/application/use-cases/get-record-by-id.use-case'
import type { HomeworkRepository } from '../../domain/repositories/homework.repository'
import { HomeworkResponseMapper } from '../mappers/homework-response.mapper'
@Injectable()
export class GetHomeworksByRecordUseCase {
  constructor(@Inject('HomeworkRepository') private readonly repository: HomeworkRepository, private readonly records: GetRecordByIdUseCase) {}
  async execute(id: string) {
    const record = await this.records.execute(id)
    return (await this.repository.findByRecord(id)).map(homework => HomeworkResponseMapper.toResponse(homework, homework.therapeutic_process ?? record.therapeutic_process))
  }
}
