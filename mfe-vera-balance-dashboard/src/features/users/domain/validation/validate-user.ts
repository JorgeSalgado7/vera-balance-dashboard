import { isEmail } from '../../../../shared/validations/is-email'
import type { CreateUserInput } from '../entities/user'

export const validateUser = (input: Omit<CreateUserInput, 'password'> & { password?: string }): Record<string, string> => {
  const errors: Record<string, string> = {}
  if (!input.name.trim()) errors.name = 'Ingresa el nombre.'
  if (!input.email.trim()) errors.email = 'Ingresa el correo electrónico.'
  else if (!isEmail(input.email.trim())) errors.email = 'Ingresa un correo electrónico válido.'
  if (!input.professionalLicense.trim()) errors.professionalLicense = 'Ingresa la cédula profesional.'
  if (input.password !== undefined && !input.password.trim()) errors.password = 'Ingresa la contraseña.'
  return errors
}
