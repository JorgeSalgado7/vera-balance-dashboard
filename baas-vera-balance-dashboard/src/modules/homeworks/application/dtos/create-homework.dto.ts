import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, IsString, Matches } from 'class-validator'
export class CreateHomeworkDto {
  @ApiProperty() @IsString() @IsNotEmpty() @Matches(/\S/) description: string
  @ApiProperty() @IsString() @IsNotEmpty() @Matches(/\S/) record: string
}
