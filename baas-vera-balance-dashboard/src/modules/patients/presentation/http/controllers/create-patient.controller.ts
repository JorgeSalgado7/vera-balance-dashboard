import { Body, Controller, Get, HttpCode, Param, Patch, Post } from '@nestjs/common'
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'
import { CreatePatientUseCase } from '../../../application/use-cases/create-patient.use-case'
import { PatientResponseDto, CreatePatientDto } from '../../../application/dtos/patient.dto'
import { PatientErrorTranslator } from '../errors/patient-error.translator'
@Controller('patients')
@ApiTags('Patients')
export class CreatePatientController {
  constructor(private readonly useCase: CreatePatientUseCase) {}
  @Post('') @HttpCode(201) @ApiOperation({ operationId: 'createPatient' }) @ApiResponse({ status: 201, type: PatientResponseDto, isArray: false })
  @ApiResponse({ status: 400 })
  @ApiResponse({ status: 404 })
  @ApiResponse({ status: 500 })
  async execute(@Body() dto: CreatePatientDto) {
    try { return await this.useCase.execute(dto) } catch (error) { PatientErrorTranslator.translate(error, '/patients'); throw error }
  }
}
