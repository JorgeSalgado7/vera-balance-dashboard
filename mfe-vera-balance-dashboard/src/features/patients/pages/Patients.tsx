import { Button, Empty, Input, Select, Spin } from 'antd'
import { PlusOutlined, ReloadOutlined, SearchOutlined } from '@ant-design/icons'
import { Link } from 'react-router-dom'
import { DashbaordLayout } from '../../../layouts/dashboard/DashbaordLayout'
import { usePublishAlert } from '../../../shared/hooks/use-publish-alert'
import { PatientCard } from '../components/PatientCard'
import { usePatients } from '../hooks/use-patients'

export const Patients = () => {
  const state = usePatients()
  usePublishAlert('patients-list', state.error, 'error')
  usePublishAlert('patients-therapists', state.therapistsError, 'error')
  return <DashbaordLayout pageTitle="Pacientes"><section className="vb-users vb-patients" aria-label="Pacientes">
    <div className="vb-users__heading"><div><h1>Pacientes</h1><p>Consulta y administra los pacientes de Vera Balance.</p></div>
      <Link to="/dashboard/patients/new"><Button type="primary" icon={<PlusOutlined />}>Agregar paciente</Button></Link>
    </div>
    <div className="vb-patients__filters" aria-label="Filtros de pacientes">
      <label>Buscar por nombre o teléfono<Input value={state.search} onChange={event => state.setSearch(event.target.value)} placeholder="Buscar paciente" prefix={<SearchOutlined />} allowClear /></label>
      <label>Género<Select aria-label="Género" value={state.gender} onChange={state.setGender} options={[{ value: '', label: 'Todos' }, { value: 'Femenino', label: 'Femenino' }, { value: 'Masculino', label: 'Masculino' }]} /></label>
      <label>Terapeuta<Select aria-label="Terapeuta" value={state.therapistId} onChange={state.setTherapistId} showSearch optionFilterProp="label" options={[{ value: '', label: 'Todos' }, ...state.therapists]} /></label>
    </div>
    {state.loading ? <div className="vb-users__state"><Spin size="large" tip="Cargando pacientes"><div className="vb-users__spinner" /></Spin></div> :
      state.error ? <div className="vb-users__state"><p>No fue posible cargar los pacientes.</p><Button icon={<ReloadOutlined />} onClick={state.reload}>Reintentar</Button></div> :
      state.filtered.length === 0 ? <Empty description={state.patients.length ? 'No hay pacientes que coincidan con los filtros' : 'No hay pacientes registrados'} /> :
      <div className="vb-users__grid">{state.filtered.map(patient => <PatientCard key={patient.id} patient={patient} />)}</div>}
  </section></DashbaordLayout>
}
