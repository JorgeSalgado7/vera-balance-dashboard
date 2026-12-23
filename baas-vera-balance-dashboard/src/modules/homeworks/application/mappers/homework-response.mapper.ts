import type { HomeworkEntity } from '../../domain/entities/homework.entity'
import type { HomeworkResponseDto } from '../dtos/homework-response.dto'
export class HomeworkResponseMapper {
  static toResponse(homework: HomeworkEntity, therapeuticProcess: string): HomeworkResponseDto {
    return { id: homework.pk, description: homework.description, record: homework.record, therapeutic_process: therapeuticProcess, created_at: homework.created_at, updated_at: homework.updated_at }
  }
}
