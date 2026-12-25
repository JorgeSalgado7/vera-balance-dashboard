import { useCallback, useEffect, useState } from 'react'
import { locales } from '../../../locales'
import type { User } from '../domain/entities/user'
import { listUsers, deleteUser, updateUserStatus } from '../users.composition'

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const load = useCallback(async () => {
    setLoading(true); setError('')
    try { setUsers(await listUsers.execute()) }
    catch (failure) { setError(failure instanceof Error ? failure.message : locales.api.requestError) }
    finally { setLoading(false) }
  }, [])
  useEffect(() => { void load() }, [load])
  const remove = async (id: string) => {
    setBusyId(id); setError('')
    try { await deleteUser.execute(id); setUsers(current => current.filter(user => user.id !== id)) }
    catch (failure) { setError(failure instanceof Error ? failure.message : locales.api.requestError) }
    finally { setBusyId(null) }
  }
  const toggleStatus = async (user: User) => {
    setBusyId(user.id); setError('')
    try {
      const updated = await updateUserStatus.execute(user.id, user.status === 'active' ? 'inactive' : 'active')
      setUsers(current => current.map(item => item.id === updated.id ? updated : item))
    } catch (failure) { setError(failure instanceof Error ? failure.message : locales.api.requestError) }
    finally { setBusyId(null) }
  }
  return { users, loading, busyId, error, load, remove, toggleStatus }
}
