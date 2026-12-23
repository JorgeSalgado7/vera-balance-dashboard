import { Controller, Get, Param } from '@nestjs/common'
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'
import { GetTherapeuticProcessByIdUseCase } from '../../../application/use-cases/get-therapeutic-process-by-id.use-case'
import { TherapeuticProcessResponseDto } from '../../../application/dtos/therapeutic-process-response.dto'
import { TherapeuticProcessErrorTranslator } from '../errors/therapeutic-process-error.translator'
@Controller('therapeutic-processes')
@ApiTags('Therapeutic Processes')
export class GetTherapeuticProcessByIdController {
  constructor(private readonly useCase: GetTherapeuticProcessByIdUseCase) {}
  @Get(':processId') @ApiOperation({ operationId: 'getTherapeuticProcess', summary: 'Obtener proceso terapeutico por ID' })
  @ApiResponse({ status: 200, type: TherapeuticProcessResponseDto }) @ApiResponse({ status: 400 }) @ApiResponse({ status: 404 }) @ApiResponse({ status: 500 })
  async execute(@Param('processId') processId: string): Promise<TherapeuticProcessResponseDto> {
    try { return await this.useCase.execute(processId) } catch (error) { TherapeuticProcessErrorTranslator.translate(error, `/therapeutic-processes/${processId}`); throw error }
  }
}
