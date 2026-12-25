import { useState } from 'react'
import { locales } from '../../../locales'
import { changeUserPassword } from '../users.composition'

export const useChangeUserPassword = (id: string) => {
  const [values, setValues] = useState({ currentPassword: '', password: '', confirmation: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const change = (field: keyof typeof values, value: string) => { setValues(previous => ({ ...previous, [field]: value })); setErrors(previous => ({ ...previous, [field]: '' })) }
  const submit = async () => {
    if (pending) return
    const next: Record<string, string> = {}
    if (!values.currentPassword.trim()) next.currentPassword = 'Ingresa la contraseña actual.'
    if (!values.password.trim()) next.password = 'Ingresa la nueva contraseña.'
    if (!values.confirmation.trim()) next.confirmation = 'Confirma la nueva contraseña.'
    else if (values.confirmation !== values.password) next.confirmation = 'Las contraseñas no coinciden.'
    setErrors(next)
    if (Object.keys(next).length) return
    setPending(true); setError(''); setMessage('')
    try { setMessage(await changeUserPassword.execute(id, values)); setValues({ currentPassword: '', password: '', confirmation: '' }) }
    catch (failure) { setError(failure instanceof Error ? failure.message : locales.api.requestError) }
    finally { setPending(false) }
  }
  return { values, errors, pending, error, message, change, submit }
}
