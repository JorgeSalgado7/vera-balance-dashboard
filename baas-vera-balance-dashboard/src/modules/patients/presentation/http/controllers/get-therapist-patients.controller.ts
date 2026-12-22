import { Body, Controller, Get, HttpCode, Param, Patch, Post } from '@nestjs/common'
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'
import { GetTherapistPatientsUseCase } from '../../../application/use-cases/get-therapist-patients.use-case'
import { PatientResponseDto } from '../../../application/dtos/patient.dto'
import { PatientErrorTranslator } from '../errors/patient-error.translator'
@Controller('patients')
@ApiTags('Patients')
export class GetTherapistPatientsController {
  constructor(private readonly useCase: GetTherapistPatientsUseCase) {}
  @Get('therapists/:therapistId') @HttpCode(200) @ApiOperation({ operationId: 'getTherapistPatients' }) @ApiResponse({ status: 200, type: PatientResponseDto, isArray: true })
  @ApiResponse({ status: 400 })
  @ApiResponse({ status: 404 })
  @ApiResponse({ status: 500 })
  async execute(@Param('therapistId') therapistId: string) {
    try { return await this.useCase.execute(therapistId) } catch (error) { PatientErrorTranslator.translate(error, `/patients/therapists/${therapistId}`); throw error }
  }
}
