import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch } from '../../../store/hooks'
import { useAlert } from '../../../shared/hooks/use-alert'
import { locales } from '../../../locales'
import { clearSession } from '../application/store/session/session.slice'
import { resetLogin } from '../application/store/login/login.slice'
import { logoutUseCase } from '../logout.composition'

export const useLogout = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const pending = useRef(false)
  const { show, clear } = useAlert('auth-logout')

  return async () => {
    if (pending.current) return
    pending.current = true
    clear()
    try {
      await logoutUseCase.execute()
      dispatch(clearSession())
      dispatch(resetLogin())
      navigate('/', { replace: true })
    } catch (failure) {
      show(failure instanceof Error ? failure.message : locales.api.requestError, 'error')
    } finally {
      pending.current = false
    }
  }
}
