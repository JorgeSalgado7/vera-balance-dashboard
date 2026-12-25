import { useEffect, useState } from 'react'
import { locales } from '../../../locales'
import type { UserRole } from '../domain/entities/user'
import { validateUser } from '../domain/validation/validate-user'
import { createUser, getUser, updateUser } from '../users.composition'

const initial = { name: '', email: '', professionalLicense: '', role: 'therapist' as UserRole, password: '' }
export const useUserForm = (id?: string, canEditRestrictedFields = false) => {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(Boolean(id))
  const [loadError, setLoadError] = useState('')
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => {
    if (!id) return
    let active = true
    setLoading(true); setLoadError('')
    getUser.execute(id).then(user => {
      if (active) setValues({ name: user.name, email: user.email, professionalLicense: user.professionalLicense, role: user.role, password: '' })
    }).catch(failure => {
      if (active) setLoadError(failure instanceof Error ? failure.message : locales.api.requestError)
    }).finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [id])
  const change = (field: keyof typeof initial, value: string) => {
    setValues(previous => ({ ...previous, [field]: value }))
    setErrors(previous => ({ ...previous, [field]: '' }))
  }
  const submit = async (): Promise<boolean> => {
    if (pending || loading || loadError) return false
    const input = { name: values.name.trim(), email: values.email.trim(), professionalLicense: values.professionalLicense.trim(), role: values.role }
    const nextErrors = validateUser(id ? input : { ...input, password: values.password })
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return false
    setPending(true); setError('')
    try {
      if (id) await updateUser.execute(id, canEditRestrictedFields ? input : { name: input.name, professionalLicense: input.professionalLicense })
      else await createUser.execute({ ...input, role: canEditRestrictedFields ? input.role : 'therapist', password: values.password })
      setValues(initial)
      return true
    } catch (failure) { setError(failure instanceof Error ? failure.message : locales.api.requestError); return false }
    finally { setPending(false) }
  }
  return { values, errors, loading, loadError, pending, error, change, submit }
}
