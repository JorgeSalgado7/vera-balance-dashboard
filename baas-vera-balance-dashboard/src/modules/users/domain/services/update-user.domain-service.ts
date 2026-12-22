import { USER_ROLE_VALUES } from '../../../../constants/user-roles.constant'
import { UPDATE_USER_FIELDS } from '../constants/update-user-fields.constant'
import type { UserEntity } from '../entities/user.entity'
import type { UpdateUserChanges } from '../interfaces/update-user-changes'
import {
  EmptyUserUpdateError,
  InvalidUserUpdateFieldsError,
  MissingUserNameError,
  MissingUserProfessionalLicenseError,
  InvalidUserRoleError,
  InvalidUserEmailError,
} from '../errors/user.error'

export class UpdateUserDomainService {
  execute(user: UserEntity, changes: UpdateUserChanges): UpdateUserChanges {
    const invalidFields = Object.keys(changes).filter(field => !UPDATE_USER_FIELDS.includes(field as (typeof UPDATE_USER_FIELDS)[number]))
    if (invalidFields.length) throw new InvalidUserUpdateFieldsError(invalidFields)
    if (!UPDATE_USER_FIELDS.some((field) => changes[field] !== undefined)) throw new EmptyUserUpdateError()

    const result: UpdateUserChanges = {}
    if (changes.name !== undefined) {
      if (typeof changes.name !== 'string' || !changes.name.trim()) throw new MissingUserNameError()
      result.name = changes.name.trim()
    }
    if (changes.professional_license !== undefined) {
      if (typeof changes.professional_license !== 'string' || !changes.professional_license.trim()) throw new MissingUserProfessionalLicenseError()
      result.professional_license = changes.professional_license.trim()
    }
    if (changes.role !== undefined) {
      if (!USER_ROLE_VALUES.includes(changes.role)) throw new InvalidUserRoleError()
      result.role = changes.role
    }
    if (changes.email !== undefined) {
      if (typeof changes.email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(changes.email.trim())) throw new InvalidUserEmailError()
      result.email = changes.email.trim().toLowerCase()
    }
    return result
  }
}
