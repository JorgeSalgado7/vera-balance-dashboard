import { UpdateUserDomainService } from '../../../domain/services/update-user.domain-service'
import type { UpdateUserChanges } from '../../../domain/interfaces/update-user-changes'
import {
  EmptyUserUpdateError,
  InvalidUserUpdateFieldsError,
  MissingUserNameError,
  MissingUserProfessionalLicenseError,
  InvalidUserRoleError,
  InvalidUserEmailError,
} from '../../../domain/errors/user.error'
import { UserEntity } from '../../../domain/entities/user.entity'
import { USER_ROLES } from '../../../../../constants/user-roles.constant'

const clinic = '11111111-1111-4111-8111-111111111111'
const user = Object.assign(new UserEntity(), { pk: 'user-1', role: USER_ROLES.THERAPIST, clinic })

describe('UpdateUserDomainService', () => {
  const domain = new UpdateUserDomainService()

  it('normalizes only supplied fields without mutating inputs or requiring unrelated fields', () => {
    const input = { name: ' User ', professional_license: ' 456 ' }
    expect(domain.execute(user, input)).toEqual({ name: 'User', professional_license: '456' })
    expect(input.name).toBe(' User ')
    expect(user.name).toBeUndefined()
  })

  it('normalizes email', () => { expect(domain.execute(user, { email: ' New@Example.com ' })).toEqual({ email: 'new@example.com' }) })

  it('preserves missing fields and skips explicit undefined values', () => {
    expect(domain.execute(user, { name: 'New' })).toEqual({ name: 'New' })
    expect(domain.execute(user, { role: USER_ROLES.THERAPIST })).toEqual({ role: USER_ROLES.THERAPIST })
  })

  it.each([{}, { name: undefined }])('rejects an empty patch (%j)', (input) => {
    expect(() => domain.execute(user, input)).toThrow(EmptyUserUpdateError)
  })

  it.each(['clinic', 'password', 'status', 'pk', 'sk', 'created_at', 'updated_at', 'gsi1pk', 'gsi2pk', 'gsi3pk'])('rejects protected field %s', (field) => {
    expect(() => domain.execute(user, { name: 'New', [field]: 'forged' })).toThrow(InvalidUserUpdateFieldsError)
  })

  it.each([
    [{ name: ' ' }, MissingUserNameError],
    [{ name: null }, MissingUserNameError],
    [{ email: '' }, InvalidUserEmailError],
    [{ email: null }, InvalidUserEmailError],
    [{ email: 'invalid' }, InvalidUserEmailError],
    [{ professional_license: '' }, MissingUserProfessionalLicenseError],
    [{ professional_license: null }, MissingUserProfessionalLicenseError],
    [{ role: 'owner' }, InvalidUserRoleError],
    [{ role: null }, InvalidUserRoleError],
  ] as const)('rejects invalid data %j', (input, ErrorType) => {
    expect(() => domain.execute(user, input as UpdateUserChanges)).toThrow(ErrorType)
  })
})
