import { useEffect, useState } from 'react'
import { locales } from '../../../locales'
import { listUsers } from '../../users/users.composition'
import type { Patient } from '../domain/entities/patient'
import { getTherapistPatients, listPatients } from '../patients.composition'

export const usePatients = () => {
  const [patients, setPatients] = useState<Patient[]>([])
  const [therapists, setTherapists] = useState<{ value: string; label: string }[]>([])
  const [therapistsError, setTherapistsError] = useState('')
  const [therapistId, setTherapistId] = useState('')
  const [search, setSearch] = useState('')
  const [gender, setGender] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    let active = true
    listUsers.execute().then(users => { if (active) setTherapists(users.filter(user => user.role === 'therapist').map(user => ({ value: user.id, label: user.name }))) })
      .catch(failure => { if (active) setTherapistsError(failure instanceof Error ? failure.message : locales.api.requestError) })
    return () => { active = false }
  }, [])
  useEffect(() => {
    let active = true
    setLoading(true); setError('')
    const request = therapistId ? getTherapistPatients.execute(therapistId) : listPatients.execute()
    request.then(value => { if (active) setPatients(value) })
      .catch(failure => { if (active) { setPatients([]); setError(failure instanceof Error ? failure.message : locales.api.requestError) } })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [therapistId, retry])
  const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es')
  const query = normalize(search.trim())
  const filtered = patients.filter(patient => (!gender || patient.gender === gender) &&
    (!query || normalize([patient.name, patient.phoneNumber ?? '', patient.guardian?.phoneNumber ?? ''].join(' ')).includes(query)))
  return { patients, filtered, therapists, therapistsError, therapistId, setTherapistId, search, setSearch, gender, setGender, loading, error, reload: () => setRetry(value => value + 1) }
}
