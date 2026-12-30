import { useEffect, useState } from 'react'
import { locales } from '../../../locales'
import type { ProcessStatus, TherapeuticProcess, UpdateProcessInput } from '../domain/entities/process'
import { getProcess, updateProcess, updateProcessStatus } from '../therapeutic-processes.composition'
export const useProcessDetail = (id: string) => {
  const [process, setProcess] = useState<TherapeuticProcess | null>(null); const [loading, setLoading] = useState(true); const [error, setError] = useState('')
  const [pending, setPending] = useState(false); const [saveError, setSaveError] = useState('')
  useEffect(() => { let active = true; setLoading(true); setError(''); getProcess.execute(id).then(data => { if (active) setProcess(data) }).catch(e => { if (active) setError(e instanceof Error ? e.message : locales.api.requestError) }).finally(() => { if (active) setLoading(false) }); return () => { active = false } }, [id])
  const save = async (input: UpdateProcessInput) => {
    if (pending) return false
    setPending(true); setSaveError('')
    try { setProcess(await updateProcess.execute(id, input)); return true } catch (e) { setSaveError(e instanceof Error ? e.message : locales.api.requestError); return false } finally { setPending(false) }
  }
  const saveStatus = async (status: ProcessStatus) => {
    if (pending) return false
    setPending(true); setSaveError('')
    try { setProcess(await updateProcessStatus.execute(id, status)); return true } catch (e) { setSaveError(e instanceof Error ? e.message : locales.api.requestError); return false } finally { setPending(false) }
  }
  return { process, loading, error, pending, saveError, save, saveStatus, clearSaveError: () => setSaveError('') }
}
