import { ApiProperty } from '@nestjs/swagger'
import type { RecordAttendance } from '../../domain/entities/record.entity'
export class RecordResponseDto {
  @ApiProperty({ format: 'uuid' }) id: string
  @ApiProperty({ format: 'date-time' }) session_date: string
  @ApiProperty({ enum: ['attended', 'cancelled', 'late', 'absent'] }) attendance: RecordAttendance
  @ApiProperty({ nullable: true, type: String }) resume: string | null
  @ApiProperty({ nullable: true, type: String }) tools: string | null
  @ApiProperty() therapeutic_process: string
  @ApiProperty({ format: 'date-time' }) created_at: string
  @ApiProperty({ format: 'date-time' }) updated_at: string
}
