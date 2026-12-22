import { InvalidCredentialsError, InvalidRefreshTokenError, InvalidRecoveryError } from '../../../domain/errors/auth.error'
import { InvalidNewUserPasswordError, UserPasswordConfirmationMismatchError } from '../../../../users/domain/errors/user.error'
import { HttpProblem } from '../../../../../shared/http-problem/http-problem.util'
export class AuthErrorTranslator {
  static translate(error: unknown, instance: string): never | void {
    if (error instanceof InvalidCredentialsError || error instanceof InvalidRefreshTokenError) throw HttpProblem.unauthorized(error.message, instance)
    if (error instanceof InvalidRecoveryError) throw HttpProblem.badRequest(error.message, instance)
    if (error instanceof InvalidNewUserPasswordError || error instanceof UserPasswordConfirmationMismatchError) throw HttpProblem.badRequest(error.message, instance, [{ field: error.field, message: error.message }])
  }
}
