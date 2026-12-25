import { Button, Select, Spin } from 'antd'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { DashbaordLayout } from '../../../layouts/dashboard/DashbaordLayout'
import { usePublishAlert } from '../../../shared/hooks/use-publish-alert'
import { VBInputText } from '../../../ui/components/inputs/VBInputText'
import { VBInputEmail } from '../../../ui/components/inputs/VBInputEmail'
import { VBInputPassword } from '../../../ui/components/inputs/VBInputPassword'
import { useUserForm } from '../hooks/use-user-form'

export const UserForm = () => {
  const { userId } = useParams()
  const navigate = useNavigate()
  const form = useUserForm(userId)
  const title = userId ? 'Editar usuario' : 'Agregar terapeuta'
  usePublishAlert('user-form', form.error || form.loadError, 'error')
  return <DashbaordLayout pageTitle={title}>
    <section className="vb-user-form"><Link to="/dashboard/users">← Volver a usuarios</Link><h1>{title}</h1>
      {form.loading ? <Spin tip="Cargando usuario"><div className="vb-users__spinner" /></Spin> : form.loadError ?
        <p>No fue posible cargar el usuario.</p> :
        <form onSubmit={async event => { event.preventDefault(); if (await form.submit()) navigate('/dashboard/users') }} noValidate>
          <VBInputText label="Nombre completo" value={form.values.name} setValue={value => form.change('name', value)} hasError={Boolean(form.errors.name)} errorMessage={form.errors.name} disabled={form.pending} />
          <VBInputEmail label="Correo electrónico" value={form.values.email} setValue={value => form.change('email', value)} hasError={Boolean(form.errors.email)} errorMessage={form.errors.email} disabled={form.pending} />
          <VBInputText label="Cédula profesional" value={form.values.professionalLicense} setValue={value => form.change('professionalLicense', value)} hasError={Boolean(form.errors.professionalLicense)} errorMessage={form.errors.professionalLicense} disabled={form.pending} />
          {userId ? <div className="vb-user-form__field"><label htmlFor="user-role">Rol</label><Select id="user-role" value={form.values.role} onChange={value => form.change('role', value)} disabled={form.pending} options={[{ value: 'admin', label: 'Administrador' }, { value: 'therapist', label: 'Terapeuta' }]} /></div> :
            <VBInputPassword label="Contraseña" value={form.values.password} setValue={value => form.change('password', value)} hasError={Boolean(form.errors.password)} errorMessage={form.errors.password} disabled={form.pending} autoComplete="new-password" />}
          <div className="vb-user-form__actions"><Button htmlType="submit" type="primary" loading={form.pending}>Guardar</Button><Link to="/dashboard/users"><Button disabled={form.pending}>Cancelar</Button></Link></div>
        </form>}
    </section>
  </DashbaordLayout>
}
