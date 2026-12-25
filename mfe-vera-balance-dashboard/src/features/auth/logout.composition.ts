import { LogoutUseCase } from './application/use-cases/logout.use-case'
import { LogoutAdapter } from './infrastructure/adapters/logout.adapter'

export const logoutUseCase = new LogoutUseCase(new LogoutAdapter())
