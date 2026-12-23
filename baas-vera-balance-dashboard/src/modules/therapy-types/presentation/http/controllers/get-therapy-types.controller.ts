import { Controller, Get } from '@nestjs/common'
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'
import { GetTherapyTypesUseCase } from '../../../application/use-cases/get-therapy-types.use-case'
import { TherapyTypeResponseDto } from '../../../application/dtos/therapy-type-response.dto'

@Controller('therapy-types')
@ApiTags('Therapy Types')
export class GetTherapyTypesController {
  constructor(private readonly useCase: GetTherapyTypesUseCase) {}

  @Get()
  @ApiOperation({ operationId: 'getTherapyTypes', summary: 'Obtener tipos de terapia', description: 'Catalogo estatico del BAAS, sin consulta a DynamoDB.' })
  @ApiResponse({ status: 200, description: 'Tipos de terapia encontrados', type: TherapyTypeResponseDto, isArray: true })
  @ApiResponse({ status: 500 })
  async execute(): Promise<TherapyTypeResponseDto[]> {
    return this.useCase.execute()
  }
}
