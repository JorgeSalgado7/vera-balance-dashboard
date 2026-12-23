import type { RecordEntity } from '../../domain/entities/record.entity'
import type { RecordResponseDto } from '../dtos/record-response.dto'
export class RecordResponseMapper {
  static toResponse(record: RecordEntity): RecordResponseDto {
    return { id: record.pk, session_date: record.session_date, attendance: record.attendance, resume: record.resume ?? null, tools: record.tools ?? null, therapeutic_process: record.therapeutic_process, created_at: record.created_at, updated_at: record.updated_at }
  }
}
