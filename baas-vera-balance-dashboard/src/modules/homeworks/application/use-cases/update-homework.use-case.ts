import { Inject, Injectable } from '@nestjs/common'
import { GetRecordByIdUseCase } from '../../../records/application/use-cases/get-record-by-id.use-case'
import type { HomeworkRepository } from '../../domain/repositories/homework.repository'
import { EmptyHomeworkUpdateError, HomeworkNotFoundError } from '../../domain/errors/homework.error'
import type { UpdateHomeworkDto } from '../dtos/update-homework.dto'
import { HomeworkResponseMapper } from '../mappers/homework-response.mapper'
@Injectable()
export class UpdateHomeworkUseCase {
  constructor(@Inject('HomeworkRepository') private readonly repository: HomeworkRepository, private readonly records: GetRecordByIdUseCase) {}
  async execute(id: string, input: UpdateHomeworkDto) {
    if (input.description === undefined) throw new EmptyHomeworkUpdateError()
    const homework = await this.repository.findById(id)
    if (!homework) throw new HomeworkNotFoundError()
    const saved = await this.repository.update(homework, input.description, new Date().toISOString())
    const processId = saved.therapeutic_process ?? (await this.records.execute(saved.record)).therapeutic_process
    return HomeworkResponseMapper.toResponse(saved, processId)
  }
}
