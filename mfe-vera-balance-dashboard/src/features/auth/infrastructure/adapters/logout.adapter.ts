import { api } from '../../../../infrastructure/http/api'
import type { LogoutRepository } from '../../domain/repositories/logout.repository'

export class LogoutAdapter implements LogoutRepository {
  async execute(): Promise<void> {
    await api.post('/auth/logout')
  }
}
