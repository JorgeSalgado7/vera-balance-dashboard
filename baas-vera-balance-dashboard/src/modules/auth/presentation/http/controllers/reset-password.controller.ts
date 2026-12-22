import { Body, Controller, HttpCode, Post } from '@nestjs/common'
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'
import { ResetPasswordDto } from '../../../application/dtos/reset-password.dto'
import { MessageResponseDto } from '../../../application/dtos/auth-response.dto'
import { ResetPasswordUseCase } from '../../../application/use-cases/reset-password.use-case'
import { AuthErrorTranslator } from '../errors/auth-error.translator'
@Controller('auth')
@ApiTags('Auth')
export class ResetPasswordController {
  constructor(private readonly useCase: ResetPasswordUseCase) {}
  @Post('forgot-password/reset') @HttpCode(200) @ApiOperation({ operationId: 'resetPassword' }) @ApiBody({ type: ResetPasswordDto })
  @ApiResponse({ status: 200, type: MessageResponseDto }) @ApiResponse({ status: 400 }) @ApiResponse({ status: 429 }) @ApiResponse({ status: 500 })
  async execute(@Body() dto: ResetPasswordDto): Promise<MessageResponseDto> {
    try { return await this.useCase.execute(dto) } catch (error) { AuthErrorTranslator.translate(error, '/auth/forgot-password/reset'); throw error }
  }
}
