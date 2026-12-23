import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { IsDateString, IsIn, IsNotEmpty, IsString, ValidateIf } from 'class-validator'
import type { RecordAttendance } from '../../domain/entities/record.entity'

const nullable = (_object: object, value: unknown) => value !== null && value !== undefined
export class CreateRecordDto {
  @ApiProperty({ format: 'date-time' }) @IsDateString({ strict: true }) session_date: string
  @ApiProperty({ enum: ['attended', 'cancelled', 'late', 'absent'] }) @IsIn(['attended', 'cancelled', 'late', 'absent']) attendance: RecordAttendance
  @ApiPropertyOptional({ nullable: true }) @ValidateIf(nullable) @IsString() resume?: string | null
  @ApiPropertyOptional({ nullable: true }) @ValidateIf(nullable) @IsString() tools?: string | null
  @ApiProperty() @IsString() @IsNotEmpty() therapeutic_process: string
}
