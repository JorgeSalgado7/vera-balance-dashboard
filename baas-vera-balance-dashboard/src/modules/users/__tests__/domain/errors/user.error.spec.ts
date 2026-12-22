import * as errors from '../../../domain/errors/user.error'
describe('user domain errors', () => {
  it.each([
    [errors.MissingUserNameError, 'name'], [errors.MissingUserEmailError, 'email'], [errors.InvalidUserEmailError, 'email'],
    [errors.MissingUserPasswordError, 'password'], [errors.MissingUserProfessionalLicenseError, 'professional_license'],
    [errors.InvalidUserRoleError, 'role'], [errors.InvalidUserStatusError, 'status'], [errors.InvalidUserClinicError, 'clinic'],
    [errors.IncorrectCurrentUserPasswordError, 'current_password'], [errors.InvalidNewUserPasswordError, 'password'],
    [errors.ReusedUserPasswordError, 'password'], [errors.UserPasswordConfirmationMismatchError, 'password_confirmation'],
  ])('exposes the affected field for %s', (ErrorType, field) => {
    const error = new ErrorType(); expect(error).toBeInstanceOf(Error); expect(error.field).toBe(field); expect(error.message).not.toBe('')
  })
  it('retains rejected update fields for translation', () => {
    const error = new errors.InvalidUserUpdateFieldsError(['pk', 'status'])
    expect(error.fields).toEqual(['pk', 'status']); expect(error.message).toContain('pk'); expect(error.message).toContain('status')
  })
})
