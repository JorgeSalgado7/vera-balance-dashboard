import { Controller, HttpCode, Post } from '@nestjs/common'
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'
import { LogoutUseCase } from '../../../application/use-cases/logout.use-case'
@Controller('auth')
@ApiTags('Auth')
export class LogoutController {
  constructor(private readonly useCase: LogoutUseCase) {}
  @Post('logout') @HttpCode(204) @ApiOperation({ operationId: 'logout' }) @ApiResponse({ status: 204 }) @ApiResponse({ status: 500 })
  execute(): void { this.useCase.execute() }
}
