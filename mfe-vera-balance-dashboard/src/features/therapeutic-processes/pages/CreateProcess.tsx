import { useEffect, useRef, useState } from 'react'
import { Button, Checkbox, Form, Input, Select, Spin } from 'antd'
import { Link, useNavigate } from 'react-router-dom'
import { DashbaordLayout } from '../../../layouts/dashboard/DashbaordLayout'
import { usePublishAlert } from '../../../shared/hooks/use-publish-alert'
import { NewPatientModal } from '../components/NewPatientModal'
import type { CreateProcessInput } from '../domain/entities/process'
import { validateParticipants } from '../domain/validate-participants'
import { useCreateProcess } from '../hooks/use-create-process'

export const CreateProcess = () => {
  const [form] = Form.useForm<Omit<CreateProcessInput, 'status'>>()
  const type = Form.useWatch('therapy_type', form) || ''
  const therapist = Form.useWatch('therapist', form) || ''
  const patientIds = Form.useWatch('patients', form) || []
  const [open, setOpen] = useState(false); const navigate = useNavigate(); const state = useCreateProcess()
  const showTherapist = state.types.some(item => item.id === type)
  const showPatients = showTherapist && state.therapists.some(item => item.value === therapist)
  const participantError = showPatients ? validateParticipants(type, patientIds, state.patients) : ''
  const showDetails = showPatients && patientIds.length > 0 && !participantError
  const patientsStepWasVisible = useRef(false)
  useEffect(() => {
    if (showPatients && !patientsStepWasVisible.current && (form.getFieldValue('patients') || []).length === 0) setOpen(true)
    patientsStepWasVisible.current = showPatients
  }, [showPatients, form])
  usePublishAlert('create-process', state.error || state.loadError, 'error')
  const save = async (values: Omit<CreateProcessInput, 'status'>) => {
    if (!showDetails) return
    const result = await state.submit({ ...values, status: 'active', consultation_reason: values.consultation_reason.trim(), goals: values.goals.trim() })
    if (result) navigate(`/dashboard/processes/${encodeURIComponent(result.id)}`, { replace: true })
  }
  return <DashbaordLayout pageTitle="Nuevo proceso terapéutico"><section className="vb-user-form vb-process-form">
    <Link to="/dashboard/processes">← Volver a procesos</Link><h1>Nuevo proceso terapéutico</h1>
    {state.loading ? <Spin /> : state.loadError ? <p>No fue posible cargar los datos necesarios.</p> : <Form form={form} layout="vertical" onFinish={save} disabled={state.pending} initialValues={{ is_first_time: false, patients: [] }}>
      <ol className="vb-process-form__timeline">
        <li className="vb-process-form__step">
          <span className="vb-process-form__step-number" aria-hidden="true">1</span>
          <div className="vb-process-form__step-content">
            <h2>Selecciona el tipo de proceso terapéutico</h2>
            <Form.Item name="therapy_type" label="Tipo de terapia" rules={[{ required: true, message: 'Selecciona un tipo de terapia.' }]}><Select onChange={(nextType: string) => { const selected = form.getFieldValue('patients') || []; if (nextType === 'individual' || nextType === 'child') form.setFieldValue('patients', selected.slice(-1)); else if (nextType === 'couple') form.setFieldValue('patients', selected.slice(0, 2)) }} options={state.types.map(item => ({ value: item.id, label: item.name }))} /></Form.Item>
          </div>
        </li>
        {showTherapist && <li className="vb-process-form__step">
          <span className="vb-process-form__step-number" aria-hidden="true">2</span>
          <div className="vb-process-form__step-content">
            <h2>Selecciona al terapeuta</h2>
            <Form.Item name="therapist" label="Terapeuta" rules={[{ required: true, message: 'Selecciona un terapeuta.' }]}><Select showSearch optionFilterProp="label" options={state.therapists} /></Form.Item>
          </div>
        </li>}
        {showPatients && <li className="vb-process-form__step">
          <span className="vb-process-form__step-number" aria-hidden="true">3</span>
          <div className="vb-process-form__step-content">
            <h2>Agrega a los pacientes</h2>
            <Form.Item name="patients" label="Pacientes" getValueFromEvent={(selected: string[]) => type === 'individual' || type === 'child' ? selected.slice(-1) : selected} rules={[{ required: true, type: 'array', min: 1, message: 'Selecciona pacientes.' }]}><Select mode="multiple" maxCount={type === 'couple' ? 2 : undefined} showSearch optionFilterProp="label" options={state.patients.map(p => ({ value: p.id, label: p.name }))} placeholder="Selecciona pacientes registrados" /></Form.Item>
            <p className="vb-process-form__hint">Individual e infantil: una persona; pareja: dos personas; familiar: dos o más.</p>
            {patientIds.length > 0 && participantError && <p className="vb-process-form__validation" role="status">{participantError}</p>}
            <Button onClick={() => setOpen(true)} disabled={!type || (type === 'couple' && patientIds.length >= 2)}>Abrir formulario de paciente nuevo</Button>
          </div>
        </li>}
        {showDetails && <li className="vb-process-form__step">
          <span className="vb-process-form__step-number" aria-hidden="true">4</span>
          <div className="vb-process-form__step-content">
            <h2>Completa los datos del proceso</h2>
            <div className="vb-process-form__details">
              <Form.Item className="vb-process-form__first-time" name="is_first_time" valuePropName="checked"><Checkbox>Es primera vez</Checkbox></Form.Item>
              <Form.Item name="consultation_reason" label="Motivo de consulta" rules={[{ required: true, whitespace: true, message: 'Ingresa el motivo de consulta.' }]}><Input.TextArea rows={3} /></Form.Item>
              <Form.Item name="goals" label="Objetivos" rules={[{ required: true, whitespace: true, message: 'Ingresa los objetivos.' }]}><Input.TextArea rows={3} /></Form.Item>
            </div>
          </div>
        </li>}
      </ol>
      <div className="vb-user-form__actions">{showDetails && <Button type="primary" htmlType="submit" loading={state.pending}>Crear proceso</Button>}<Link to="/dashboard/processes"><Button disabled={state.pending}>Cancelar</Button></Link></div>
    </Form>}
    <NewPatientModal open={open} type={type} onClose={() => setOpen(false)} onCreated={patient => { state.setPatients(existing => [...existing, patient]); const selected = [...(form.getFieldValue('patients') || []), patient.id]; form.setFieldValue('patients', type === 'individual' || type === 'child' ? selected.slice(-1) : selected) }} />
  </section></DashbaordLayout>
}
