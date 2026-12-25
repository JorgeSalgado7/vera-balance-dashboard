import { useEffect, useState } from 'react'
import { locales } from '../../../locales'
import type { TherapeuticProcess } from '../domain/entities/process'
import { getProcess } from '../therapeutic-processes.composition'
export const useProcessDetail = (id: string) => {
  const [process, setProcess] = useState<TherapeuticProcess | null>(null); const [loading, setLoading] = useState(true); const [error, setError] = useState('')
  useEffect(() => { let active = true; setLoading(true); setError(''); getProcess.execute(id).then(data => { if (active) setProcess(data) }).catch(e => { if (active) setError(e instanceof Error ? e.message : locales.api.requestError) }).finally(() => { if (active) setLoading(false) }); return () => { active = false } }, [id])
  return { process, loading, error }
}
