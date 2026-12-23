import { Body, Controller, Get, HttpCode, Param, Patch, Post } from '@nestjs/common'
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'
import { CreateRecordUseCase } from '../../../application/use-cases/create-record.use-case'
import { CreateRecordDto } from '../../../application/dtos/create-record.dto'
import { RecordResponseDto } from '../../../application/dtos/record-response.dto'
import { RecordErrorTranslator } from '../errors/record-error.translator'
@Controller('records')
@ApiTags('Records')
export class CreateRecordController {
  constructor(private readonly useCase: CreateRecordUseCase) {}
  @Post('') @HttpCode(201) @ApiOperation({ operationId: 'createRecord' })
  @ApiResponse({ status: 201, type: RecordResponseDto, isArray: false }) @ApiResponse({ status: 400 }) @ApiResponse({ status: 404 }) @ApiResponse({ status: 500 })
  async execute(@Body() dto: CreateRecordDto) { try { return await this.useCase.execute(dto) } catch (error) { RecordErrorTranslator.translate(error, '/records'); throw error } }
}
