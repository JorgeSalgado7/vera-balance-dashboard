import { Body, Controller, Get, HttpCode, Param, Patch, Post } from '@nestjs/common'
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'
import { UpdateRecordUseCase } from '../../../application/use-cases/update-record.use-case'
import { UpdateRecordDto } from '../../../application/dtos/update-record.dto'
import { RecordResponseDto } from '../../../application/dtos/record-response.dto'
import { RecordErrorTranslator } from '../errors/record-error.translator'
@Controller('records')
@ApiTags('Records')
export class UpdateRecordController {
  constructor(private readonly useCase: UpdateRecordUseCase) {}
  @Patch(':recordId') @HttpCode(200) @ApiOperation({ operationId: 'updateRecord' })
  @ApiResponse({ status: 200, type: RecordResponseDto, isArray: false }) @ApiResponse({ status: 400 }) @ApiResponse({ status: 404 }) @ApiResponse({ status: 500 })
  async execute(@Param('recordId') recordId: string, @Body() dto: UpdateRecordDto) { try { return await this.useCase.execute(recordId, dto) } catch (error) { RecordErrorTranslator.translate(error, `/records/${recordId}`); throw error } }
}
