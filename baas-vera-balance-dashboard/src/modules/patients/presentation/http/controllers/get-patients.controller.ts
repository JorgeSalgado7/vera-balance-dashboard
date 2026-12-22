import { Body, Controller, Get, HttpCode, Param, Patch, Post } from '@nestjs/common'
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'
import { GetPatientsUseCase } from '../../../application/use-cases/get-patients.use-case'
import { PatientResponseDto } from '../../../application/dtos/patient.dto'
import { PatientErrorTranslator } from '../errors/patient-error.translator'
@Controller('patients')
@ApiTags('Patients')
export class GetPatientsController {
  constructor(private readonly useCase: GetPatientsUseCase) {}
  @Get('') @HttpCode(200) @ApiOperation({ operationId: 'getPatients' }) @ApiResponse({ status: 200, type: PatientResponseDto, isArray: true })
  @ApiResponse({ status: 500 })
  async execute() {
    try { return await this.useCase.execute() } catch (error) { PatientErrorTranslator.translate(error, '/patients'); throw error }
  }
}
