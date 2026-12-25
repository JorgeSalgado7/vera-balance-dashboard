import { api } from '../../../../infrastructure/http/api'
import type { ChangeUserPasswordRepository } from '../../domain/repositories/change-user-password.repository'
import type { ChangePasswordInput } from '../../domain/entities/user'
import { locales } from '../../../../locales'

export class ChangeUserPasswordAdapter implements ChangeUserPasswordRepository {
  async execute(id: string, input: ChangePasswordInput): Promise<string> {
    const { data } = await api.patch<unknown>(`/users/${encodeURIComponent(id)}/password`, { current_password: input.currentPassword, password: input.password, password_confirmation: input.confirmation })
    if (!data || typeof data !== 'object' || !('message' in data) || typeof data.message !== 'string') throw new Error(locales.api.requestError)
    return data.message
  }
}
