import { Body, Controller, Get, HttpCode, Param, Patch, Post } from '@nestjs/common'
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'
import { CreateHomeworkUseCase } from '../../../application/use-cases/create-homework.use-case'
import { CreateHomeworkDto } from '../../../application/dtos/create-homework.dto'
import { HomeworkResponseDto } from '../../../application/dtos/homework-response.dto'
import { HomeworkErrorTranslator } from '../errors/homework-error.translator'
@Controller('homeworks')
@ApiTags('HomeWorks')
export class CreateHomeworkController {
  constructor(private readonly useCase: CreateHomeworkUseCase) {}
  @Post('') @HttpCode(201) @ApiOperation({ operationId: 'createHomework' })
  @ApiResponse({ status: 201, type: HomeworkResponseDto, isArray: false }) @ApiResponse({ status: 400 }) @ApiResponse({ status: 404 }) @ApiResponse({ status: 500 })
  async execute(@Body() dto: CreateHomeworkDto) { try { return await this.useCase.execute(dto) } catch (error) { HomeworkErrorTranslator.translate(error, '/homeworks'); throw error } }
}
