import { Body, Controller, Get, HttpCode, Param, Patch, Post } from '@nestjs/common'
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'
import { GetRecordsByProcessUseCase } from '../../../application/use-cases/get-records-by-process.use-case'
import { RecordResponseDto } from '../../../application/dtos/record-response.dto'
import { RecordErrorTranslator } from '../errors/record-error.translator'
@Controller('records')
@ApiTags('Records')
export class GetRecordsByProcessController {
  constructor(private readonly useCase: GetRecordsByProcessUseCase) {}
  @Get('therapeutic-processes/:processId') @HttpCode(200) @ApiOperation({ operationId: 'getTherapeuticProcessRecords' })
  @ApiResponse({ status: 200, type: RecordResponseDto, isArray: true }) @ApiResponse({ status: 400 }) @ApiResponse({ status: 404 }) @ApiResponse({ status: 500 })
  async execute(@Param('processId') processId: string) { try { return await this.useCase.execute(processId) } catch (error) { RecordErrorTranslator.translate(error, `/records/therapeutic-processes/${processId}`); throw error } }
}
