import { useEffect, useState } from 'react'
import { locales } from '../../../locales'
import { listPatients } from '../../patients/patients.composition'
import { listUsers } from '../../users/users.composition'
import type { Patient } from '../../patients/domain/entities/patient'
import type { CreateProcessInput, TherapyType } from '../domain/entities/process'
import { validateParticipants } from '../domain/validate-participants'
import { createProcess, listTherapyTypes } from '../therapeutic-processes.composition'
export const useCreateProcess = () => {
  const [types, setTypes] = useState<TherapyType[]>([]); const [patients, setPatients] = useState<Patient[]>([])
  const [therapists, setTherapists] = useState<{ label: string; value: string }[]>([])
  const [loading, setLoading] = useState(true); const [pending, setPending] = useState(false); const [error, setError] = useState(''); const [loadError, setLoadError] = useState('')
  useEffect(() => { let active = true
    Promise.all([listTherapyTypes.execute(), listPatients.execute(), listUsers.execute()]).then(([t, p, u]) => { if (active) { setTypes(t); setPatients(p); setTherapists(u.filter(user => user.role === 'therapist').map(user => ({ label: user.name, value: user.id }))) } })
      .catch(e => { if (active) setLoadError(e instanceof Error ? e.message : locales.api.requestError) }).finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])
  const submit = async (input: CreateProcessInput) => {
    if (pending) return null
    const problem = validateParticipants(input.therapy_type, input.patients, patients)
    if (problem) { setError(problem); return null }
    setPending(true); setError('')
    try { return await createProcess.execute(input) } catch (e) { setError(e instanceof Error ? e.message : locales.api.requestError); return null } finally { setPending(false) }
  }
  return { types, patients, setPatients, therapists, loading, pending, error, loadError, submit }
}
