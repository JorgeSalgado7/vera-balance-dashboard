import { Body, Controller, Get, HttpCode, Param, Patch, Post } from '@nestjs/common'
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'
import { UpdatePatientUseCase } from '../../../application/use-cases/update-patient.use-case'
import { PatientResponseDto, UpdatePatientDto } from '../../../application/dtos/patient.dto'
import { PatientErrorTranslator } from '../errors/patient-error.translator'
@Controller('patients')
@ApiTags('Patients')
export class UpdatePatientController {
  constructor(private readonly useCase: UpdatePatientUseCase) {}
  @Patch(':patientId') @HttpCode(200) @ApiOperation({ operationId: 'updatePatient' }) @ApiResponse({ status: 200, type: PatientResponseDto, isArray: false })
  @ApiResponse({ status: 400 })
  @ApiResponse({ status: 404 })
  @ApiResponse({ status: 409 })
  @ApiResponse({ status: 500 })
  async execute(@Param('patientId') patientId: string, @Body() dto: UpdatePatientDto) {
    try { return await this.useCase.execute(patientId, dto) } catch (error) { PatientErrorTranslator.translate(error, `/patients/${patientId}`); throw error }
  }
}
