import { useState } from 'react'
import { Button, Input, Select, Spin } from 'antd'
import { PlusOutlined, ReloadOutlined, SearchOutlined } from '@ant-design/icons'
import { Link } from 'react-router-dom'
import { DashbaordLayout } from '../../../layouts/dashboard/DashbaordLayout'
import { usePublishAlert } from '../../../shared/hooks/use-publish-alert'
import { ProcessesTable } from '../components/ProcessesTable'
import { useProcessList } from '../hooks/use-process-list'

export const Processes = () => {
  const state = useProcessList()
  const [search, setSearch] = useState('')
  const [therapist, setTherapist] = useState('')
  const [therapyType, setTherapyType] = useState('')
  const [page, setPage] = useState(1)
  usePublishAlert('process-list', state.error, 'error')

  const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es')
  const query = normalize(search.trim())
  const filtered = state.items.filter(item => (!query || item.patients.some(patient => normalize(patient.name).includes(query))) && (!therapist || item.therapist.id === therapist) && (!therapyType || item.therapy_type.id === therapyType))
  const therapists = [...new Map(state.items.map(item => [item.therapist.id, { value: item.therapist.id, label: item.therapist.name }])).values()]
  const therapyTypes = [...new Map(state.items.map(item => [item.therapy_type.id, { value: item.therapy_type.id, label: item.therapy_type.name }])).values()]
  const now = new Date()
  const newThisMonth = state.items.filter(item => { const date = new Date(item.created_at); return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth() && date <= now }).length
  const metrics = [{ label: 'Total de procesos', value: state.items.length }, { label: 'Procesos activos', value: state.items.filter(item => item.status === 'active').length }, { label: 'Procesos nuevos este mes', value: newThisMonth }]

  return <DashbaordLayout pageTitle="Procesos terapéuticos"><section className="vb-users vb-processes">
    <div className="vb-users__heading"><div><h1>Procesos terapéuticos</h1><p>Consulta el seguimiento de cada proceso.</p></div><Link to="/dashboard/processes/new"><Button type="primary" icon={<PlusOutlined />}>Crear proceso</Button></Link></div>
    <section className="vb-processes__summary" aria-label="Métricas de procesos" aria-busy={state.loading}>
      <dl className="vb-processes__metrics">{metrics.map(metric => <div className="vb-processes__metric" key={metric.label}><dt>{metric.label}</dt><dd>{state.loading || state.error ? '—' : metric.value}</dd></div>)}</dl>
    </section>
    <div className="vb-processes__table-card">
      <div className="vb-processes__filters" aria-label="Filtros de procesos">
        <label>Buscar por paciente<Input value={search} onChange={event => { setSearch(event.target.value); setPage(1) }} placeholder="Buscar paciente" prefix={<SearchOutlined />} allowClear /></label>
        <label>Terapeuta<Select aria-label="Terapeuta" value={therapist} onChange={value => { setTherapist(value); setPage(1) }} showSearch optionFilterProp="label" options={[{ value: '', label: 'Todos' }, ...therapists]} /></label>
        <label>Tipo de terapia<Select aria-label="Tipo de terapia" value={therapyType} onChange={value => { setTherapyType(value); setPage(1) }} options={[{ value: '', label: 'Todos' }, ...therapyTypes]} /></label>
      </div>
      {state.loading ? <div className="vb-users__state"><Spin size="large" tip="Cargando procesos"><div className="vb-users__spinner" /></Spin></div> : state.error ? <div className="vb-users__state"><p>No fue posible cargar los procesos.</p><Button icon={<ReloadOutlined />} onClick={state.reload}>Reintentar</Button></div> : <ProcessesTable processes={filtered} currentPage={page} onPageChange={setPage} emptyMessage={state.items.length ? 'No hay procesos que coincidan con los filtros' : 'Aún no hay procesos terapéuticos'} />}
    </div>
  </section></DashbaordLayout>
}
