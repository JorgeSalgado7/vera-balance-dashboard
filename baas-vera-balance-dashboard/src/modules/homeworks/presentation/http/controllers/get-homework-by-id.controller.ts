import { Body, Controller, Get, HttpCode, Param, Patch, Post } from '@nestjs/common'
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'
import { GetHomeworkByIdUseCase } from '../../../application/use-cases/get-homework-by-id.use-case'
import { HomeworkResponseDto } from '../../../application/dtos/homework-response.dto'
import { HomeworkErrorTranslator } from '../errors/homework-error.translator'
@Controller('homeworks')
@ApiTags('HomeWorks')
export class GetHomeworkByIdController {
  constructor(private readonly useCase: GetHomeworkByIdUseCase) {}
  @Get(':homeworkId') @HttpCode(200) @ApiOperation({ operationId: 'getHomework' })
  @ApiResponse({ status: 200, type: HomeworkResponseDto, isArray: false }) @ApiResponse({ status: 400 }) @ApiResponse({ status: 404 }) @ApiResponse({ status: 500 })
  async execute(@Param('homeworkId') homeworkId: string) { try { return await this.useCase.execute(homeworkId) } catch (error) { HomeworkErrorTranslator.translate(error, `/homeworks/${homeworkId}`); throw error } }
}
