import { useEffect, useState } from 'react'
import { locales } from '../../../locales'
import type { Homework } from '../domain/entities/homework'
import { createHomework, listHomeworks, updateHomework } from '../homeworks.composition'
export const useHomeworks = (recordId: string) => {
  const [items, setItems] = useState<Homework[]>([]); const [loading, setLoading] = useState(true); const [pending, setPending] = useState(false); const [error, setError] = useState('')
  useEffect(() => { let active = true; setLoading(true); setError(''); listHomeworks.execute(recordId).then(data => { if (active) setItems(data) }).catch(e => { if (active) setError(e instanceof Error ? e.message : locales.api.requestError) }).finally(() => { if (active) setLoading(false) }); return () => { active = false } }, [recordId])
  const save = async (description: string, id?: string) => {
    if (pending) return false
    setPending(true); setError('')
    try { const result = id ? await updateHomework.execute(id, description) : await createHomework.execute(recordId, description)
      setItems(current => id ? current.map(item => item.id === id ? result : item) : [...current, result]); return true
    } catch (e) { setError(e instanceof Error ? e.message : locales.api.requestError); return false } finally { setPending(false) }
  }
  return { items, loading, pending, error, save }
}
