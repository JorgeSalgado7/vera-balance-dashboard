import { Body, Controller, Get, HttpCode, Param, Patch, Post } from '@nestjs/common'
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'
import { UpdateHomeworkUseCase } from '../../../application/use-cases/update-homework.use-case'
import { UpdateHomeworkDto } from '../../../application/dtos/update-homework.dto'
import { HomeworkResponseDto } from '../../../application/dtos/homework-response.dto'
import { HomeworkErrorTranslator } from '../errors/homework-error.translator'
@Controller('homeworks')
@ApiTags('HomeWorks')
export class UpdateHomeworkController {
  constructor(private readonly useCase: UpdateHomeworkUseCase) {}
  @Patch(':homeworkId') @HttpCode(200) @ApiOperation({ operationId: 'updateHomework' })
  @ApiResponse({ status: 200, type: HomeworkResponseDto, isArray: false }) @ApiResponse({ status: 400 }) @ApiResponse({ status: 404 }) @ApiResponse({ status: 500 })
  async execute(@Param('homeworkId') homeworkId: string, @Body() dto: UpdateHomeworkDto) { try { return await this.useCase.execute(homeworkId, dto) } catch (error) { HomeworkErrorTranslator.translate(error, `/homeworks/${homeworkId}`); throw error } }
}
