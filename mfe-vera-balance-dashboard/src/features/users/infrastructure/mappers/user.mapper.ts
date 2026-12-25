import type { User } from '../../domain/entities/user'
import { locales } from '../../../../locales'

export const mapUser = (value: unknown): User => {
  if (!value || typeof value !== 'object') throw new Error(locales.api.requestError)
  const user = value as Record<string, unknown>
  if (typeof user.id !== 'string' || typeof user.name !== 'string' || typeof user.email !== 'string' ||
      typeof user.professional_license !== 'string' || (user.role !== 'admin' && user.role !== 'therapist') ||
      (user.status !== 'active' && user.status !== 'inactive') || typeof user.created_at !== 'string' || typeof user.updated_at !== 'string') {
    throw new Error(locales.api.requestError)
  }
  return { id: user.id, name: user.name, email: user.email, professionalLicense: user.professional_license,
    role: user.role, status: user.status, createdAt: user.created_at, updatedAt: user.updated_at }
}
