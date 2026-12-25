import { useEffect, useState } from 'react'
import { locales } from '../../../locales'
import { listProcesses } from '../../therapeutic-processes/therapeutic-processes.composition'

export const usePatientTherapists = (enabled: boolean) => {
  const [names, setNames] = useState<Record<string, string[]>>({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    if (!enabled) return
    let active = true
    setLoading(true)
    setError('')
    listProcesses.execute().then(processes => {
      if (!active) return
      const byPatient = new Map<string, Map<string, string>>()
      for (const process of processes) {
        for (const patient of process.patients) {
          const therapists = byPatient.get(patient.id) ?? new Map<string, string>()
          therapists.set(process.therapist.id, process.therapist.name)
          byPatient.set(patient.id, therapists)
        }
      }
      setNames(Object.fromEntries(Array.from(byPatient, ([id, therapists]) => [id, Array.from(therapists.values())])))
    }).catch(failure => {
      if (active) setError(failure instanceof Error ? failure.message : locales.api.requestError)
    }).finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [enabled, retry])

  return { names, loading, error, reload: () => setRetry(value => value + 1) }
}
