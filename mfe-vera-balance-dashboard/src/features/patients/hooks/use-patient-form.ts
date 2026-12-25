import { useEffect, useState } from 'react'
import { locales } from '../../../locales'
import type { Patient, PatientInput } from '../domain/entities/patient'
import { createPatient, getPatient, updatePatient } from '../patients.composition'

export const usePatientForm = (id?: string) => {
  const [patient, setPatient] = useState<Patient | null>(null)
  const [loading, setLoading] = useState(Boolean(id))
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const [loadError, setLoadError] = useState('')
  useEffect(() => {
    if (!id) return
    let active = true
    setLoading(true); setLoadError('')
    getPatient.execute(id).then(value => { if (active) setPatient(value) })
      .catch(failure => { if (active) setLoadError(failure instanceof Error ? failure.message : locales.api.requestError) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [id])
  const submit = async (input: PatientInput) => {
    if (pending || loading || loadError) return false
    setPending(true); setError('')
    try { if (id) await updatePatient.execute(id, input); else await createPatient.execute(input); return true }
    catch (failure) { setError(failure instanceof Error ? failure.message : locales.api.requestError); return false }
    finally { setPending(false) }
  }
  return { patient, loading, loadError, pending, error, submit }
}
