import { Button, Popconfirm, Tag } from 'antd'
import { DeleteOutlined, EditOutlined } from '@ant-design/icons'
import { Link } from 'react-router-dom'
import { getInitials } from '../../../shared/strings/get-initials'
import type { User } from '../domain/entities/user'

interface UserCardProps { user: User; busy: boolean; onDelete: () => void; onToggleStatus: () => void }

export const UserCard = ({ user, busy, onDelete, onToggleStatus }: UserCardProps) => (
  <article className="vb-user-card vb-user-card--user">
    <div className="vb-user-card__avatar" aria-hidden="true">{getInitials(user.name)}</div>
    <div className="vb-user-card__top-actions">
      <Link to={`/dashboard/users/${encodeURIComponent(user.id)}/edit`} tabIndex={busy ? -1 : undefined} onClick={event => { if (busy) event.preventDefault() }}>
        <Button type="text" icon={<EditOutlined />} disabled={busy} aria-label={`Editar a ${user.name}`} />
      </Link>
      <Popconfirm title="¿Eliminar usuario?" description="Esta acción no se puede deshacer." okText="Eliminar" cancelText="Cancelar" onConfirm={onDelete}>
        <Button type="text" danger icon={<DeleteOutlined />} disabled={busy} aria-label={`Eliminar a ${user.name}`} />
      </Popconfirm>
    </div>
    <h2>{user.name}</h2>
    <Tag color={user.status === 'active' ? 'green' : 'red'}>{user.status === 'active' ? 'Activo' : 'Inactivo'}</Tag>
    <div className="vb-user-card__actions">
      <Button block className="vb-user-card__status-button" disabled={busy} onClick={onToggleStatus}>{user.status === 'active' ? 'Desactivar' : 'Activar'}</Button>
      <Link className="vb-user-card__password-link" to={`/dashboard/users/${encodeURIComponent(user.id)}/password`} tabIndex={busy ? -1 : undefined} onClick={event => { if (busy) event.preventDefault() }}><Button block disabled={busy}>Cambiar contraseña</Button></Link>
    </div>
  </article>
)
