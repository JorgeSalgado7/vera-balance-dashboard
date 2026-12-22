import { Body, Controller, HttpCode, Post } from '@nestjs/common'
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'
import { LoginDto } from '../../../application/dtos/login.dto'
import { AuthResponseDto } from '../../../application/dtos/auth-response.dto'
import { LoginUseCase } from '../../../application/use-cases/login.use-case'
import { AuthErrorTranslator } from '../errors/auth-error.translator'
@Controller('auth')
@ApiTags('Auth')
export class LoginController {
  constructor(private readonly useCase: LoginUseCase) {}
  @Post('login') @HttpCode(200) @ApiOperation({ operationId: 'login' }) @ApiBody({ type: LoginDto })
  @ApiResponse({ status: 200, type: AuthResponseDto }) @ApiResponse({ status: 400 }) @ApiResponse({ status: 401 }) @ApiResponse({ status: 429 }) @ApiResponse({ status: 500 })
  async execute(@Body() dto: LoginDto): Promise<AuthResponseDto> {
    try { return await this.useCase.execute(dto) } catch (error) { AuthErrorTranslator.translate(error, '/auth/login'); throw error }
  }
}
