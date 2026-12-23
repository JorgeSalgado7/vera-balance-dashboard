import { ApiProperty } from '@nestjs/swagger'
import { ArrayMinSize, ArrayUnique, IsArray, IsBoolean, IsIn, IsNotEmpty, IsString } from 'class-validator'
import type { TherapeuticProcessStatus } from '../../domain/entities/therapeutic-process.entity'
export class CreateTherapeuticProcessDto {
  @ApiProperty({ enum: ['individual', 'couple', 'family', 'child'] }) @IsString() @IsNotEmpty() therapy_type: string
  @ApiProperty() @IsString() @IsNotEmpty() therapist: string
  @ApiProperty({ type: [String], minItems: 1, uniqueItems: true }) @IsArray() @ArrayMinSize(1) @ArrayUnique() @IsString({ each: true }) @IsNotEmpty({ each: true }) patients: string[]
  @ApiProperty() @IsBoolean() is_first_time: boolean
  @ApiProperty() @IsString() @IsNotEmpty() consultation_reason: string
  @ApiProperty() @IsString() @IsNotEmpty() goals: string
  @ApiProperty({ enum: ['active', 'discharged', 'interrupted', 'cancelled'] }) @IsIn(['active', 'discharged', 'interrupted', 'cancelled']) status: TherapeuticProcessStatus
}
