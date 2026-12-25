import { Button, Popconfirm, Tag } from 'antd'
import { DeleteOutlined, EditOutlined, KeyOutlined } from '@ant-design/icons'
import { Link } from 'react-router-dom'
import { getInitials } from '../../../shared/strings/get-initials'
import type { User } from '../domain/entities/user'

interface UserCardProps { user: User; busy: boolean; onDelete: () => void; onToggleStatus: () => void }

export const UserCard = ({ user, busy, onDelete, onToggleStatus }: UserCardProps) => (
  <article className="vb-user-card">
    <div className="vb-user-card__avatar" aria-hidden="true">{getInitials(user.name)}</div>
    <h2>{user.name}</h2>
    <p className="vb-user-card__role">{user.role === 'admin' ? 'Administrador' : 'Terapeuta'}</p>
    <p className="vb-user-card__email">{user.email}</p>
    <p className="vb-user-card__license">Cédula profesional: {user.professionalLicense}</p>
    <Tag color={user.status === 'active' ? 'green' : 'default'}>{user.status === 'active' ? 'Activo' : 'Inactivo'}</Tag>
    <div className="vb-user-card__actions">
      <Link to={`/dashboard/users/${encodeURIComponent(user.id)}/edit`}><Button icon={<EditOutlined />} disabled={busy}>Editar</Button></Link>
      <Popconfirm title="¿Eliminar usuario?" description="Esta acción no se puede deshacer." okText="Eliminar" cancelText="Cancelar" onConfirm={onDelete}>
        <Button danger icon={<DeleteOutlined />} disabled={busy}>Eliminar</Button>
      </Popconfirm>
      <Button type="link" disabled={busy} onClick={onToggleStatus}>{user.status === 'active' ? 'Desactivar' : 'Activar'}</Button>
      <Link to={`/dashboard/users/${encodeURIComponent(user.id)}/password`}><Button type="link" icon={<KeyOutlined />} disabled={busy}>Cambiar contraseña</Button></Link>
    </div>
  </article>
)
