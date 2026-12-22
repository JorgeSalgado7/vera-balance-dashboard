import { ValidateChangeUserPasswordDomainService } from '../../../domain/services/validate-change-user-password.domain-service'
import { InvalidNewUserPasswordError, UserPasswordConfirmationMismatchError } from '../../../domain/errors/user.error'
describe('ValidateChangeUserPasswordDomainService', () => {
  const service = new ValidateChangeUserPasswordDomainService()
  it('accepts matching nonempty passwords', () => expect(() => service.execute('password', 'password')).not.toThrow())
  it.each(['', '   ', null, undefined])('rejects empty password %j', password => expect(() => service.execute(password as string, password as string)).toThrow(InvalidNewUserPasswordError))
  it('rejects a mismatched confirmation', () => expect(() => service.execute('password', 'different')).toThrow(UserPasswordConfirmationMismatchError))
})
