import { useEffect, useState } from 'react'
import { locales } from '../../../locales'
import type { CreateRecordInput, SessionRecord, UpdateRecordInput } from '../domain/entities/record'
import { createRecord, listRecords, updateRecord } from '../records.composition'
export const useRecords = (processId: string) => {
  const [items, setItems] = useState<SessionRecord[]>([]); const [loading, setLoading] = useState(true); const [pending, setPending] = useState(false); const [error, setError] = useState('')
  useEffect(() => { let active = true; setLoading(true); setError(''); listRecords.execute(processId).then(data => { if (active) setItems(data) }).catch(e => { if (active) setError(e instanceof Error ? e.message : locales.api.requestError) }).finally(() => { if (active) setLoading(false) }); return () => { active = false } }, [processId])
  const save = async (input: UpdateRecordInput, id?: string) => {
    if (pending) return false
    setPending(true); setError('')
    try {
      const result = id ? await updateRecord.execute(id, input) : await createRecord.execute({ ...input, therapeutic_process: processId } as CreateRecordInput)
      setItems(current => id ? current.map(item => item.id === id ? result : item) : [result, ...current]); return true
    } catch (e) { setError(e instanceof Error ? e.message : locales.api.requestError); return false } finally { setPending(false) }
  }
  return { items, loading, pending, error, save }
}
