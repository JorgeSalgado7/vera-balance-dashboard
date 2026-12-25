import { Button, Select, Spin } from 'antd'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { DashbaordLayout } from '../../../layouts/dashboard/DashbaordLayout'
import { usePublishAlert } from '../../../shared/hooks/use-publish-alert'
import { VBInputText } from '../../../ui/components/inputs/VBInputText'
import { VBInputEmail } from '../../../ui/components/inputs/VBInputEmail'
import { VBInputPassword } from '../../../ui/components/inputs/VBInputPassword'
import { useUserForm } from '../hooks/use-user-form'
import { useAppSelector } from '../../../store/hooks'

export const UserForm = () => {
  const { userId } = useParams()
  const navigate = useNavigate()
  const isAdmin = useAppSelector(state => state.session.user?.role === 'admin')
  const form = useUserForm(userId, isAdmin)
  const title = userId ? 'Editar usuario' : 'Agregar usuario'
  usePublishAlert('user-form', form.error || form.loadError, 'error')
  return <DashbaordLayout pageTitle={title}>
    <section className="vb-user-form vb-user-form--account"><Link to="/dashboard/users">← Volver a usuarios</Link><h1>{title}</h1>
      {form.loading ? <Spin tip="Cargando usuario"><div className="vb-users__spinner" /></Spin> : form.loadError ?
        <p>No fue posible cargar el usuario.</p> :
        <form onSubmit={async event => { event.preventDefault(); if (await form.submit()) navigate('/dashboard/users') }} noValidate>
          <VBInputText label="Nombre completo" value={form.values.name} setValue={value => form.change('name', value)} hasError={Boolean(form.errors.name)} errorMessage={form.errors.name} disabled={form.pending} />
          <div>
            <VBInputEmail label="Correo electrónico" value={form.values.email} setValue={value => form.change('email', value)} hasError={Boolean(form.errors.email)} errorMessage={form.errors.email} disabled={form.pending || Boolean(userId && !isAdmin)} />
            {userId && !isAdmin && <small className="vb-user-form__hint">Para cambios, contacta al administrador.</small>}
          </div>
          <VBInputText label="Cédula profesional" value={form.values.professionalLicense} setValue={value => form.change('professionalLicense', value)} hasError={Boolean(form.errors.professionalLicense)} errorMessage={form.errors.professionalLicense} disabled={form.pending} />
          <div className="vb-user-form__field">
            <label htmlFor="user-role">Rol</label>
            <Select id="user-role" value={form.values.role} onChange={value => form.change('role', value)} disabled={form.pending || !isAdmin} aria-describedby={!isAdmin ? 'user-role-hint' : undefined} options={[{ value: 'admin', label: 'Administrador' }, { value: 'therapist', label: 'Terapeuta' }]} />
            {!isAdmin && <small id="user-role-hint" className="vb-user-form__hint">Para cambios, contacta al administrador.</small>}
          </div>
          {!userId && <VBInputPassword label="Contraseña" value={form.values.password} setValue={value => form.change('password', value)} hasError={Boolean(form.errors.password)} errorMessage={form.errors.password} disabled={form.pending} autoComplete="new-password" />}
          <div className="vb-user-form__actions"><Button htmlType="submit" type="primary" loading={form.pending}>Guardar</Button><Link to="/dashboard/users"><Button disabled={form.pending}>Cancelar</Button></Link></div>
        </form>}
    </section>
  </DashbaordLayout>
}
