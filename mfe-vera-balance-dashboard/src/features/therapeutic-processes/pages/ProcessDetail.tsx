import { TherapyIcon } from '../components/TherapyIcon'
import { Spin } from 'antd'
import { Link, useParams } from 'react-router-dom'
import { DashbaordLayout } from '../../../layouts/dashboard/DashbaordLayout'
import { usePublishAlert } from '../../../shared/hooks/use-publish-alert'
import { ProcessRecords } from '../../records/components/ProcessRecords'
import { useProcessDetail } from '../hooks/use-process-detail'
export const ProcessDetail = () => {
  const { processId = '' } = useParams(); const { process, loading, error } = useProcessDetail(processId)
  usePublishAlert('process-detail', error, 'error')
  return <DashbaordLayout pageTitle="Proceso terapéutico"><section className="vb-processes">
    <Link to="/dashboard/processes">← Volver a procesos</Link><h1>Proceso terapéutico</h1>
    {loading ? <Spin /> : !process ? <p>No fue posible cargar el proceso.</p> : <>
      <div className="vb-processes__card"><h2><TherapyIcon icon={process.therapy_type.icon} /> {process.therapy_type.name}</h2>
        <p><strong>Pacientes:</strong> {process.patients.map(p => p.name).join(', ')}</p><p><strong>Terapeuta:</strong> {process.therapist.name}</p>
        <p><strong>Primera vez:</strong> {process.is_first_time ? 'Sí' : 'No'}</p><p><strong>Motivo de consulta:</strong> {process.consultation_reason}</p><p><strong>Objetivos:</strong> {process.goals}</p>
        <p><strong>Estado:</strong> {({ active: 'Activo', discharged: 'Alta', interrupted: 'Interrumpido', cancelled: 'Cancelado' })[process.status]}</p>
      </div><ProcessRecords processId={process.id} />
    </>}
  </section></DashbaordLayout>
}
