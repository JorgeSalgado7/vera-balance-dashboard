import { ApiPropertyOptional } from '@nestjs/swagger'
import { IsDateString, IsIn, IsString, ValidateIf } from 'class-validator'
import type { RecordAttendance } from '../../domain/entities/record.entity'

const defined = (_object: object, value: unknown) => value !== undefined
const nullable = (_object: object, value: unknown) => value !== null && value !== undefined
export class UpdateRecordDto {
  @ApiPropertyOptional({ format: 'date-time' }) @ValidateIf(defined) @IsDateString({ strict: true }) session_date?: string
  @ApiPropertyOptional({ enum: ['attended', 'cancelled', 'late', 'absent'] }) @ValidateIf(defined) @IsIn(['attended', 'cancelled', 'late', 'absent']) attendance?: RecordAttendance
  @ApiPropertyOptional({ nullable: true }) @ValidateIf(nullable) @IsString() resume?: string | null
  @ApiPropertyOptional({ nullable: true }) @ValidateIf(nullable) @IsString() tools?: string | null
}
