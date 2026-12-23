import { ApiProperty } from '@nestjs/swagger'
import { IsIn } from 'class-validator'
import type { TherapeuticProcessStatus } from '../../domain/entities/therapeutic-process.entity'
export class UpdateTherapeuticProcessStatusDto {
  @ApiProperty({ enum: ['active', 'discharged', 'interrupted', 'cancelled'] })
  @IsIn(['active', 'discharged', 'interrupted', 'cancelled'])
  status: TherapeuticProcessStatus
}
