import { Button, Spin } from 'antd'
import { Link, useParams } from 'react-router-dom'
import { DashbaordLayout } from '../../../layouts/dashboard/DashbaordLayout'
import { usePublishAlert } from '../../../shared/hooks/use-publish-alert'
import { usePatientDetail } from '../hooks/use-patient-detail'

export const PatientDetail = () => {
  const { patientId = '' } = useParams()
  const { patient, loading, error } = usePatientDetail(patientId)
  usePublishAlert('patient-detail', error, 'error')
  return <DashbaordLayout pageTitle="Detalle del paciente"><section className="vb-user-form vb-patient-detail">
    <Link to="/dashboard/patients">← Volver a pacientes</Link><h1>Detalle del paciente</h1>
    {loading ? <Spin tip="Cargando paciente"><div className="vb-users__spinner" /></Spin> : patient ? <>
      <div className="vb-patient-detail__panel"><h2>{patient.name}</h2><dl>
        <dt>Fecha de nacimiento</dt><dd>{patient.birthday}</dd><dt>Teléfono</dt><dd>{patient.phoneNumber || 'No registrado'}</dd>
        <dt>Género</dt><dd>{patient.gender}</dd><dt>Escolaridad</dt><dd>{patient.educationalLevel}</dd><dt>Ocupación</dt><dd>{patient.occupation}</dd>
        <dt>Estado civil</dt><dd>{patient.maritalStatus}</dd><dt>Religión</dt><dd>{patient.religion}</dd><dt>Dirección</dt><dd>{patient.address}</dd>
        {patient.guardian && <><dt>Tutor</dt><dd>{patient.guardian.name} · {patient.guardian.relationship} · {patient.guardian.phoneNumber}</dd></>}
        {patient.partnerData && <><dt>Pareja</dt><dd>{patient.partnerData.name} · {patient.partnerData.relationshipTime} · {patient.partnerData.occupation}</dd></>}
      </dl></div>
      <Link to={`/dashboard/patients/${encodeURIComponent(patient.id)}/edit`}><Button type="primary">Editar paciente</Button></Link>
    </> : <p>No fue posible cargar el paciente.</p>}
  </section></DashbaordLayout>
}
