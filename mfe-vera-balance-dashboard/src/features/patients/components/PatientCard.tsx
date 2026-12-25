import { Button } from 'antd'
import { EditOutlined, EyeOutlined } from '@ant-design/icons'
import { Link } from 'react-router-dom'
import { getInitials } from '../../../shared/strings/get-initials'
import type { Patient } from '../domain/entities/patient'

export const PatientCard = ({ patient }: { patient: Patient }) => (
  <article className="vb-user-card">
    <div className="vb-user-card__avatar" aria-hidden="true">{getInitials(patient.name)}</div>
    <h2>{patient.name}</h2>
    <p className="vb-user-card__role">{patient.gender}</p>
    <p className="vb-user-card__email">Fecha de nacimiento: {patient.birthday}</p>
    <p className="vb-user-card__license">Contacto: {patient.phoneNumber || patient.guardian?.phoneNumber || 'No registrado'}</p>
    <div className="vb-user-card__actions">
      <Link to={`/dashboard/patients/${encodeURIComponent(patient.id)}`}><Button icon={<EyeOutlined />}>Ver detalle</Button></Link>
      <Link to={`/dashboard/patients/${encodeURIComponent(patient.id)}/edit`}><Button icon={<EditOutlined />}>Editar</Button></Link>
    </div>
  </article>
)
