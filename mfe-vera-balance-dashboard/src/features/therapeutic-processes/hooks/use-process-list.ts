import { useEffect, useState } from 'react'
import { locales } from '../../../locales'
import type { TherapeuticProcess } from '../domain/entities/process'
import { listProcesses } from '../therapeutic-processes.composition'
export const useProcessList = () => {
  const [items, setItems] = useState<TherapeuticProcess[]>([]); const [loading, setLoading] = useState(true); const [error, setError] = useState(''); const [retry, setRetry] = useState(0)
  useEffect(() => { let active = true; setLoading(true); setError(''); listProcesses.execute().then(data => { if (active) setItems(data) }).catch(e => { if (active) setError(e instanceof Error ? e.message : locales.api.requestError) }).finally(() => { if (active) setLoading(false) }); return () => { active = false } }, [retry])
  return { items, loading, error, reload: () => setRetry(value => value + 1) }
}
