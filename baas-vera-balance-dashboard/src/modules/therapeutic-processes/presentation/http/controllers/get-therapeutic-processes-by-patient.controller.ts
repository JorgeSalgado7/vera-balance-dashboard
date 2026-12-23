import { Controller, Get, Param } from '@nestjs/common'
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'
import { GetTherapeuticProcessesByPatientUseCase } from '../../../application/use-cases/get-therapeutic-processes-by-patient.use-case'
import { TherapeuticProcessResponseDto } from '../../../application/dtos/therapeutic-process-response.dto'
import { TherapeuticProcessErrorTranslator } from '../errors/therapeutic-process-error.translator'
@Controller('therapeutic-processes') @ApiTags('Therapeutic Processes')
export class GetTherapeuticProcessesByPatientController {
  constructor(private readonly useCase: GetTherapeuticProcessesByPatientUseCase) {}
  @Get('patients/:patientId') @ApiOperation({ operationId: 'getPatientTherapeuticProcesses' }) @ApiResponse({ status: 200, type: TherapeuticProcessResponseDto, isArray: true }) @ApiResponse({ status: 400 }) @ApiResponse({ status: 404 }) @ApiResponse({ status: 500 })
  async execute(@Param('patientId') id: string) { try { return await this.useCase.execute(id) } catch (error) { TherapeuticProcessErrorTranslator.translate(error, `/therapeutic-processes/patients/${id}`); throw error } }
}
