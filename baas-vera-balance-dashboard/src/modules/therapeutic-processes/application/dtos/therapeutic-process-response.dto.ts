import { ApiProperty } from '@nestjs/swagger'
import type { TherapeuticProcessStatus } from '../../domain/entities/therapeutic-process.entity'
export class ProcessTherapyTypeDto {
  @ApiProperty({ enum: ['individual', 'couple', 'family', 'child'] }) id: string
  @ApiProperty() name: string
  @ApiProperty() icon: string
}
export class ProcessTherapistDto {
  @ApiProperty() id: string
  @ApiProperty() name: string
  @ApiProperty() professional_license: string
}
export class ProcessPatientDto {
  @ApiProperty() id: string
  @ApiProperty() name: string
}
export class TherapeuticProcessResponseDto {
  @ApiProperty({ format: 'uuid' }) id: string
  @ApiProperty({ type: ProcessTherapyTypeDto }) therapy_type: ProcessTherapyTypeDto
  @ApiProperty({ type: ProcessTherapistDto }) therapist: ProcessTherapistDto
  @ApiProperty({ type: [ProcessPatientDto] }) patients: ProcessPatientDto[]
  @ApiProperty() is_first_time: boolean
  @ApiProperty() consultation_reason: string
  @ApiProperty() goals: string
  @ApiProperty({ enum: ['active', 'discharged', 'interrupted', 'cancelled'] }) status: TherapeuticProcessStatus
  @ApiProperty({ format: 'date-time' }) created_at: string
  @ApiProperty({ format: 'date-time' }) updated_at: string
}
