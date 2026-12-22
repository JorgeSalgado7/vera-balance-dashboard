import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import { IsDateString, IsIn, IsNotEmpty, IsString, Matches, ValidateIf, ValidateNested } from 'class-validator'

const nullable = (_object: object, value: unknown) => value !== undefined && value !== null
export class GuardianDto {
  @ApiProperty() @IsString() @IsNotEmpty() @Matches(/\S/) name: string
  @ApiProperty() @IsString() @IsNotEmpty() @Matches(/\S/) phone_number: string
  @ApiProperty() @IsString() @IsNotEmpty() @Matches(/\S/) relationship: string
}
export class PartnerDataDto {
  @ApiProperty() @IsString() @IsNotEmpty() @Matches(/\S/) name: string
  @ApiProperty() @IsString() @IsNotEmpty() @Matches(/\S/) relationship_time: string
  @ApiProperty() @IsString() @IsNotEmpty() @Matches(/\S/) occupation: string
}
export class CreatePatientDto {
  @ApiProperty() @IsString() @IsNotEmpty() @Matches(/\S/) name: string
  @ApiProperty({ format: 'date' }) @IsDateString({ strict: true }) @Matches(/^\d{4}-\d{2}-\d{2}$/) birthday: string
  @ApiPropertyOptional({ type: GuardianDto, nullable: true }) @ValidateIf(nullable) @ValidateNested() @Type(() => GuardianDto) guardian?: GuardianDto | null
  @ApiPropertyOptional({ nullable: true }) @ValidateIf(nullable) @IsString() phone_number?: string | null
  @ApiProperty({ enum: ['Masculino', 'Femenino'] }) @IsIn(['Masculino', 'Femenino']) gender: string
  @ApiProperty({ enum: ['Kinder', 'Primaria', 'Secundaria', 'Preparatoria', 'Universidad', 'Maestría', 'Sin estudios'] }) @IsIn(['Kinder', 'Primaria', 'Secundaria', 'Preparatoria', 'Universidad', 'Maestría', 'Sin estudios']) educational_level: string
  @ApiProperty() @IsString() @IsNotEmpty() @Matches(/\S/) occupation: string
  @ApiProperty({ enum: ['Soltero', 'Casado', 'En una relación', 'Viudo'] }) @IsIn(['Soltero', 'Casado', 'En una relación', 'Viudo']) marital_status: string
  @ApiPropertyOptional({ type: PartnerDataDto, nullable: true }) @ValidateIf(nullable) @ValidateNested() @Type(() => PartnerDataDto) partner_data?: PartnerDataDto | null
  @ApiProperty() @IsString() @IsNotEmpty() @Matches(/\S/) religion: string
  @ApiProperty() @IsString() @IsNotEmpty() @Matches(/\S/) address: string
}
export class UpdatePatientDto extends PartialType(CreatePatientDto, { skipNullProperties: false }) {}
export class PatientResponseDto {
  @ApiProperty({ format: 'uuid' }) id: string
  @ApiProperty() name: string
  @ApiProperty({ format: 'date' }) birthday: string
  @ApiProperty({ type: GuardianDto, nullable: true }) guardian: GuardianDto | null
  @ApiProperty({ nullable: true }) phone_number: string | null
  @ApiProperty({ enum: ['Masculino', 'Femenino'] }) gender: string
  @ApiProperty({ enum: ['Kinder', 'Primaria', 'Secundaria', 'Preparatoria', 'Universidad', 'Maestría', 'Sin estudios'] }) educational_level: string
  @ApiProperty() occupation: string
  @ApiProperty({ enum: ['Soltero', 'Casado', 'En una relación', 'Viudo'] }) marital_status: string
  @ApiProperty({ type: PartnerDataDto, nullable: true }) partner_data: PartnerDataDto | null
  @ApiProperty() religion: string
  @ApiProperty() address: string
  @ApiProperty({ format: 'date-time' }) created_at: string
  @ApiProperty({ format: 'date-time' }) updated_at: string
}
