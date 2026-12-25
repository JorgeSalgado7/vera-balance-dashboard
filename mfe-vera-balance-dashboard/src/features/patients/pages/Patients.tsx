import { useState } from 'react'
import { Alert, Button, Input, Select, Spin } from 'antd'
import { ReloadOutlined, SearchOutlined } from '@ant-design/icons'
import { DashbaordLayout } from '../../../layouts/dashboard/DashbaordLayout'
import { usePublishAlert } from '../../../shared/hooks/use-publish-alert'
import { useAppSelector } from '../../../store/hooks'
import { PatientsTable } from '../components/PatientsTable'
import { PatientsSummary } from '../components/PatientsSummary'
import { usePatientTherapists } from '../hooks/use-patient-therapists'
import { usePatients } from '../hooks/use-patients'

export const Patients = () => {
  const state = usePatients()
  const isAdmin = useAppSelector(store => store.session.user?.role === 'admin')
  const therapistRelations = usePatientTherapists(isAdmin)
  const [page, setPage] = useState(1)
  usePublishAlert('patients-list', state.error, 'error')
  usePublishAlert('patients-therapists', state.therapistsError, 'error')
  return <DashbaordLayout pageTitle="Pacientes"><section className="vb-users vb-patients" aria-label="Pacientes">
    <div className="vb-users__heading"><div><h1>Pacientes</h1><p>Consulta y administra los pacientes de Vera Balance.</p></div></div>
    <PatientsSummary patients={state.patients} therapistSelected={Boolean(state.therapistId)} loading={state.loading} error={Boolean(state.error)} />
    <div className="vb-patients__card">
      <div className="vb-patients__filters" aria-label="Filtros de pacientes">
        <label>Buscar por nombre<Input value={state.search} onChange={event => { state.setSearch(event.target.value); setPage(1) }} placeholder="Buscar paciente" prefix={<SearchOutlined />} allowClear /></label>
        <label>Terapeuta<Select aria-label="Terapeuta" value={state.therapistId} onChange={value => { state.setTherapistId(value); setPage(1) }} showSearch optionFilterProp="label" options={[{ value: '', label: 'Todos' }, ...state.therapists]} /></label>
      </div>
      {isAdmin && therapistRelations.error && <Alert type="warning" showIcon message="No fue posible cargar los terapeutas de los pacientes." action={<Button size="small" onClick={therapistRelations.reload}>Reintentar</Button>} />}
      {state.loading ? <div className="vb-users__state"><Spin size="large" tip="Cargando pacientes"><div className="vb-users__spinner" /></Spin></div> :
        state.error ? <div className="vb-users__state"><p>No fue posible cargar los pacientes.</p><Button icon={<ReloadOutlined />} onClick={state.reload}>Reintentar</Button></div> :
        <PatientsTable patients={state.filtered} isAdmin={isAdmin} therapistNames={therapistRelations.names} therapistsLoading={therapistRelations.loading} therapistsError={therapistRelations.error} currentPage={page} onPageChange={setPage} emptyMessage={state.patients.length ? 'No hay pacientes que coincidan con los filtros' : 'No hay pacientes registrados'} />}
    </div>
  </section></DashbaordLayout>
}
