import { ApiPropertyOptional } from '@nestjs/swagger'
import { IsNotEmpty, IsString, Matches, ValidateIf } from 'class-validator'
export class UpdateHomeworkDto {
  @ApiPropertyOptional() @ValidateIf((_object, value) => value !== undefined) @IsString() @IsNotEmpty() @Matches(/\S/) description?: string
}
