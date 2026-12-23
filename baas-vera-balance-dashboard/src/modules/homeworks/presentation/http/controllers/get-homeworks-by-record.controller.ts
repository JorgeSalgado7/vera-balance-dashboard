import { Body, Controller, Get, HttpCode, Param, Patch, Post } from '@nestjs/common'
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'
import { GetHomeworksByRecordUseCase } from '../../../application/use-cases/get-homeworks-by-record.use-case'
import { HomeworkResponseDto } from '../../../application/dtos/homework-response.dto'
import { HomeworkErrorTranslator } from '../errors/homework-error.translator'
@Controller('homeworks')
@ApiTags('HomeWorks')
export class GetHomeworksByRecordController {
  constructor(private readonly useCase: GetHomeworksByRecordUseCase) {}
  @Get('records/:recordId') @HttpCode(200) @ApiOperation({ operationId: 'getRecordHomeworks' })
  @ApiResponse({ status: 200, type: HomeworkResponseDto, isArray: true }) @ApiResponse({ status: 400 }) @ApiResponse({ status: 404 }) @ApiResponse({ status: 500 })
  async execute(@Param('recordId') recordId: string) { try { return await this.useCase.execute(recordId) } catch (error) { HomeworkErrorTranslator.translate(error, `/homeworks/records/${recordId}`); throw error } }
}
