import { ApiProperty } from '@nestjs/swagger'
import { USER_ROLE_VALUES } from '../../../../constants/user-roles.constant'
import type { UserRole } from '../../../../constants/user-roles.constant'
export class AuthUserDto {
  @ApiProperty({ format: 'uuid' }) id: string
  @ApiProperty() name: string
  @ApiProperty({ format: 'email' }) email: string
  @ApiProperty({ enum: USER_ROLE_VALUES }) role: UserRole
}
export class RefreshResponseDto {
  @ApiProperty() access_token: string
  @ApiProperty() refresh_token: string
}
export class AuthResponseDto extends RefreshResponseDto { @ApiProperty({ type: AuthUserDto }) user: AuthUserDto }
export class MessageResponseDto { @ApiProperty() message: string }
