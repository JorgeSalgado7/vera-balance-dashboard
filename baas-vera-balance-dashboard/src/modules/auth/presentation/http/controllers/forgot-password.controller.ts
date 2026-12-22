import { Body, Controller, HttpCode, Post } from '@nestjs/common'
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'
import { ForgotPasswordDto } from '../../../application/dtos/forgot-password.dto'
import { MessageResponseDto } from '../../../application/dtos/auth-response.dto'
import { ForgotPasswordUseCase } from '../../../application/use-cases/forgot-password.use-case'
import { AuthErrorTranslator } from '../errors/auth-error.translator'
@Controller('auth')
@ApiTags('Auth')
export class ForgotPasswordController {
  constructor(private readonly useCase: ForgotPasswordUseCase) {}
  @Post('forgot-password') @HttpCode(200) @ApiOperation({ operationId: 'forgotPassword' }) @ApiBody({ type: ForgotPasswordDto })
  @ApiResponse({ status: 200, type: MessageResponseDto }) @ApiResponse({ status: 400 }) @ApiResponse({ status: 500 })
  async execute(@Body() dto: ForgotPasswordDto): Promise<MessageResponseDto> {
    try { return this.useCase.execute(dto.email) } catch (error) { AuthErrorTranslator.translate(error, '/auth/forgot-password'); throw error }
  }
}
