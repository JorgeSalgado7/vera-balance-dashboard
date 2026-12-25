import { TherapyIcon } from '../components/TherapyIcon'
import { Button, Empty, Spin } from 'antd'
import { PlusOutlined, ReloadOutlined } from '@ant-design/icons'
import { Link } from 'react-router-dom'
import { DashbaordLayout } from '../../../layouts/dashboard/DashbaordLayout'
import { usePublishAlert } from '../../../shared/hooks/use-publish-alert'
import { useProcessList } from '../hooks/use-process-list'
export const Processes = () => {
  const state = useProcessList(); usePublishAlert('process-list', state.error, 'error')
  return <DashbaordLayout pageTitle="Procesos terapéuticos"><section className="vb-users">
    <div className="vb-users__heading"><div><h1>Procesos terapéuticos</h1><p>Consulta el seguimiento de cada proceso.</p></div><Link to="/dashboard/processes/new"><Button type="primary" icon={<PlusOutlined />}>Crear proceso</Button></Link></div>
    {state.loading ? <Spin /> : state.error ? <Button icon={<ReloadOutlined />} onClick={state.reload}>Reintentar</Button> : state.items.length === 0 ? <Empty description="Aún no hay procesos terapéuticos" /> : <div className="vb-processes__grid">{state.items.map(item => <article className="vb-processes__card" key={item.id}>
      <h2><TherapyIcon icon={item.therapy_type.icon} /> {item.therapy_type.name}</h2><p><strong>Paciente{item.patients.length === 1 ? '' : 's'}:</strong> {item.patients.map(p => p.name).join(', ')}</p><p><strong>Terapeuta:</strong> {item.therapist.name}</p><p><strong>Estado:</strong> {({ active: 'Activo', discharged: 'Alta', interrupted: 'Interrumpido', cancelled: 'Cancelado' })[item.status]}</p>
      <Link to={`/dashboard/processes/${encodeURIComponent(item.id)}`}><Button type="primary">Ver proceso</Button></Link>
    </article>)}</div>}
  </section></DashbaordLayout>
}
