import { Controller, Get } from '@nestjs/common'
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'
import { GetTherapeuticProcessesUseCase } from '../../../application/use-cases/get-therapeutic-processes.use-case'
import { TherapeuticProcessResponseDto } from '../../../application/dtos/therapeutic-process-response.dto'
import { TherapeuticProcessErrorTranslator } from '../errors/therapeutic-process-error.translator'
@Controller('therapeutic-processes') @ApiTags('Therapeutic Processes')
export class GetTherapeuticProcessesController {
  constructor(private readonly useCase: GetTherapeuticProcessesUseCase) {}
  @Get() @ApiOperation({ operationId: 'getTherapeuticProcesses' }) @ApiResponse({ status: 200, type: TherapeuticProcessResponseDto, isArray: true }) @ApiResponse({ status: 500 })
  async execute() { try { return await this.useCase.execute() } catch (error) { TherapeuticProcessErrorTranslator.translate(error, '/therapeutic-processes'); throw error } }
}
