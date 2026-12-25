import { isEmail } from '../../../../shared/validations/is-email'
import type { CreateUserInput, UpdateUserInput } from '../entities/user'

export const validateUser = (input: CreateUserInput | UpdateUserInput): Record<string, string> => {
  const errors: Record<string, string> = {}
  if (!input.name.trim()) errors.name = 'Ingresa el nombre.'
  if (!input.email.trim()) errors.email = 'Ingresa el correo electrónico.'
  else if (!isEmail(input.email.trim())) errors.email = 'Ingresa un correo electrónico válido.'
  if (!input.professionalLicense.trim()) errors.professionalLicense = 'Ingresa la cédula profesional.'
  if ('password' in input && !input.password.trim()) errors.password = 'Ingresa la contraseña.'
  return errors
}
