import { Body, Controller, Get, HttpCode, Param, Patch, Post } from '@nestjs/common'
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'
import { GetPatientByIdUseCase } from '../../../application/use-cases/get-patient-by-id.use-case'
import { PatientResponseDto } from '../../../application/dtos/patient.dto'
import { PatientErrorTranslator } from '../errors/patient-error.translator'
@Controller('patients')
@ApiTags('Patients')
export class GetPatientByIdController {
  constructor(private readonly useCase: GetPatientByIdUseCase) {}
  @Get(':patientId') @HttpCode(200) @ApiOperation({ operationId: 'getPatient' }) @ApiResponse({ status: 200, type: PatientResponseDto, isArray: false })
  @ApiResponse({ status: 400 })
  @ApiResponse({ status: 404 })
  @ApiResponse({ status: 500 })
  async execute(@Param('patientId') patientId: string) {
    try { return await this.useCase.execute(patientId) } catch (error) { PatientErrorTranslator.translate(error, `/patients/${patientId}`); throw error }
  }
}
