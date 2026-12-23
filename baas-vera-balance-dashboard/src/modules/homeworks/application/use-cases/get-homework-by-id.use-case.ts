import { Inject, Injectable } from '@nestjs/common'
import { GetRecordByIdUseCase } from '../../../records/application/use-cases/get-record-by-id.use-case'
import type { HomeworkRepository } from '../../domain/repositories/homework.repository'
import { HomeworkNotFoundError } from '../../domain/errors/homework.error'
import { HomeworkResponseMapper } from '../mappers/homework-response.mapper'
@Injectable()
export class GetHomeworkByIdUseCase {
  constructor(@Inject('HomeworkRepository') private readonly repository: HomeworkRepository, private readonly records: GetRecordByIdUseCase) {}
  async execute(id: string) {
    const homework = await this.repository.findById(id)
    if (!homework) throw new HomeworkNotFoundError()
    const processId = homework.therapeutic_process ?? (await this.records.execute(homework.record)).therapeutic_process
    return HomeworkResponseMapper.toResponse(homework, processId)
  }
}
