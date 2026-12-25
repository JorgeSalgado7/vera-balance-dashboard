import { Button, Empty, Spin } from 'antd'
import { PlusOutlined, ReloadOutlined } from '@ant-design/icons'
import { Link } from 'react-router-dom'
import { DashbaordLayout } from '../../../layouts/dashboard/DashbaordLayout'
import { usePublishAlert } from '../../../shared/hooks/use-publish-alert'
import { useUsers } from '../hooks/use-users'
import { UserCard } from '../components/UserCard'

export const Users = () => {
  const { users, loading, busyId, error, load, remove, toggleStatus } = useUsers()
  usePublishAlert('users-list', error, 'error')
  return <DashbaordLayout pageTitle="Usuarios">
    <section className="vb-users" aria-label="Usuarios">
      <div className="vb-users__heading"><div><h1>Usuarios</h1><p>Administra los usuarios de Vera Balance.</p></div>
        <Link to="/dashboard/users/new"><Button type="primary" icon={<PlusOutlined />}>Agregar terapeuta</Button></Link>
      </div>
      {loading ? <div className="vb-users__state"><Spin size="large" tip="Cargando usuarios"><div className="vb-users__spinner" /></Spin></div> :
        error && users.length === 0 ? <div className="vb-users__state"><p>No fue posible cargar los usuarios.</p><Button icon={<ReloadOutlined />} onClick={() => void load()}>Reintentar</Button></div> :
        users.length === 0 ? <Empty description="Aún no hay usuarios registrados" /> :
        <div className="vb-users__grid">{users.map(user => <UserCard key={user.id} user={user} busy={busyId !== null} onDelete={() => void remove(user.id)} onToggleStatus={() => void toggleStatus(user)} />)}</div>}
    </section>
  </DashbaordLayout>
}
