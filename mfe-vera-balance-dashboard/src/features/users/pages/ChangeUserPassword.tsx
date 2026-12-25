import { Button } from 'antd'
import { Link, useParams } from 'react-router-dom'
import { DashbaordLayout } from '../../../layouts/dashboard/DashbaordLayout'
import { usePublishAlert } from '../../../shared/hooks/use-publish-alert'
import { VBInputPassword } from '../../../ui/components/inputs/VBInputPassword'
import { useChangeUserPassword } from '../hooks/use-change-user-password'

export const ChangeUserPassword = () => {
  const { userId = '' } = useParams()
  const form = useChangeUserPassword(userId)
  usePublishAlert('user-password-error', form.error, 'error')
  usePublishAlert('user-password-success', form.message, 'success')
  return <DashbaordLayout pageTitle="Cambiar contraseña"><section className="vb-user-form">
    <Link to="/dashboard/users">← Volver a usuarios</Link><h1>Cambiar contraseña</h1>
    <form onSubmit={event => { event.preventDefault(); void form.submit() }} noValidate>
      <VBInputPassword label="Contraseña actual" value={form.values.currentPassword} setValue={value => form.change('currentPassword', value)} hasError={Boolean(form.errors.currentPassword)} errorMessage={form.errors.currentPassword} disabled={form.pending} />
      <VBInputPassword label="Nueva contraseña" value={form.values.password} setValue={value => form.change('password', value)} hasError={Boolean(form.errors.password)} errorMessage={form.errors.password} disabled={form.pending} autoComplete="new-password" />
      <VBInputPassword label="Confirmar contraseña" value={form.values.confirmation} setValue={value => form.change('confirmation', value)} hasError={Boolean(form.errors.confirmation)} errorMessage={form.errors.confirmation} disabled={form.pending} autoComplete="new-password" />
      <div className="vb-user-form__actions"><Button htmlType="submit" type="primary" loading={form.pending}>Actualizar contraseña</Button><Link to="/dashboard/users"><Button disabled={form.pending}>Cancelar</Button></Link></div>
    </form>
  </section></DashbaordLayout>
}
