import { ApiPropertyOptional } from '@nestjs/swagger'
import { ArrayMinSize, ArrayUnique, IsArray, IsBoolean, IsNotEmpty, IsString, ValidateIf } from 'class-validator'
const defined = (_object: object, value: unknown) => value !== undefined
export class UpdateTherapeuticProcessDto {
  @ApiPropertyOptional({ enum: ['individual', 'couple', 'family', 'child'] }) @ValidateIf(defined) @IsString() @IsNotEmpty() therapy_type?: string
  @ApiPropertyOptional() @ValidateIf(defined) @IsString() @IsNotEmpty() therapist?: string
  @ApiPropertyOptional({ type: [String], minItems: 1, uniqueItems: true }) @ValidateIf(defined) @IsArray() @ArrayMinSize(1) @ArrayUnique() @IsString({ each: true }) @IsNotEmpty({ each: true }) patients?: string[]
  @ApiPropertyOptional() @ValidateIf(defined) @IsBoolean() is_first_time?: boolean
  @ApiPropertyOptional() @ValidateIf(defined) @IsString() @IsNotEmpty() consultation_reason?: string
  @ApiPropertyOptional() @ValidateIf(defined) @IsString() @IsNotEmpty() goals?: string
}
