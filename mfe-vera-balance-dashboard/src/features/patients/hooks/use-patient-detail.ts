import { useEffect, useState } from 'react'
import { locales } from '../../../locales'
import type { Patient } from '../domain/entities/patient'
import { getPatient } from '../patients.composition'

export const usePatientDetail = (id: string) => {
  const [patient, setPatient] = useState<Patient | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    setLoading(true); setError('')
    getPatient.execute(id).then(value => { if (active) setPatient(value) })
      .catch(failure => { if (active) setError(failure instanceof Error ? failure.message : locales.api.requestError) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [id])
  return { patient, loading, error }
}
