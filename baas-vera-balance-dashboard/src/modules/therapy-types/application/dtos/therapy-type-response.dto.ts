import { ApiProperty } from '@nestjs/swagger'

export class TherapyTypeResponseDto {
  @ApiProperty({ enum: ['individual', 'couple', 'family', 'child'] }) id: string
  @ApiProperty() name: string
  @ApiProperty({ description: 'Nombre del icono de Ant Design' }) icon: string
}
