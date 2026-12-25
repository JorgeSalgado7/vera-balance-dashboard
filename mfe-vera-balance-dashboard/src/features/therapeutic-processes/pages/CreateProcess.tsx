import { useState } from 'react'
import { Button, Checkbox, Form, Input, Select, Spin } from 'antd'
import { Link, useNavigate } from 'react-router-dom'
import { DashbaordLayout } from '../../../layouts/dashboard/DashbaordLayout'
import { usePublishAlert } from '../../../shared/hooks/use-publish-alert'
import { NewPatientModal } from '../components/NewPatientModal'
import type { CreateProcessInput } from '../domain/entities/process'
import { useCreateProcess } from '../hooks/use-create-process'

export const CreateProcess = () => {
  const [form] = Form.useForm<CreateProcessInput>(); const type = Form.useWatch('therapy_type', form) || ''
  const [open, setOpen] = useState(false); const navigate = useNavigate(); const state = useCreateProcess()
  usePublishAlert('create-process', state.error || state.loadError, 'error')
  const save = async (values: CreateProcessInput) => {
    const result = await state.submit({ ...values, consultation_reason: values.consultation_reason.trim(), goals: values.goals.trim() })
    if (result) navigate(`/dashboard/processes/${encodeURIComponent(result.id)}`, { replace: true })
  }
  return <DashbaordLayout pageTitle="Nuevo proceso terapéutico"><section className="vb-user-form vb-process-form">
    <Link to="/dashboard/processes">← Volver a procesos</Link><h1>Nuevo proceso terapéutico</h1>
    {state.loading ? <Spin /> : state.loadError ? <p>No fue posible cargar los datos necesarios.</p> : <Form form={form} layout="vertical" onFinish={save} disabled={state.pending} initialValues={{ is_first_time: false, status: 'active', patients: [] }}>
      <Form.Item name="therapy_type" label="Tipo de terapia" rules={[{ required: true, message: 'Selecciona un tipo de terapia.' }]}><Select options={state.types.map(item => ({ value: item.id, label: item.name }))} /></Form.Item>
      <Form.Item name="therapist" label="Terapeuta" rules={[{ required: true, message: 'Selecciona un terapeuta.' }]}><Select showSearch optionFilterProp="label" options={state.therapists} /></Form.Item>
      <Form.Item name="patients" label="Pacientes" rules={[{ required: true, type: 'array', min: 1, message: 'Selecciona pacientes.' }]}><Select mode="multiple" showSearch optionFilterProp="label" options={state.patients.map(p => ({ value: p.id, label: p.name }))} placeholder="Selecciona pacientes registrados" /></Form.Item>
      <p className="vb-process-form__hint">Individual e infantil: una persona; pareja: dos personas; familiar: dos o más.</p>
      <Button onClick={() => setOpen(true)} disabled={!type}>Agregar paciente nuevo</Button>
      <Form.Item name="is_first_time" valuePropName="checked"><Checkbox>Es primera vez</Checkbox></Form.Item>
      <Form.Item name="consultation_reason" label="Motivo de consulta" rules={[{ required: true, whitespace: true, message: 'Ingresa el motivo de consulta.' }]}><Input.TextArea rows={3} /></Form.Item>
      <Form.Item name="goals" label="Objetivos" rules={[{ required: true, whitespace: true, message: 'Ingresa los objetivos.' }]}><Input.TextArea rows={3} /></Form.Item>
      <Form.Item name="status" label="Estado" rules={[{ required: true }]}><Select options={[{ value: 'active', label: 'Activo' }, { value: 'discharged', label: 'Alta' }, { value: 'interrupted', label: 'Interrumpido' }, { value: 'cancelled', label: 'Cancelado' }]} /></Form.Item>
      <div className="vb-user-form__actions"><Button type="primary" htmlType="submit" loading={state.pending}>Crear proceso</Button><Link to="/dashboard/processes"><Button disabled={state.pending}>Cancelar</Button></Link></div>
    </Form>}
    <NewPatientModal open={open} type={type} onClose={() => setOpen(false)} onCreated={patient => { state.setPatients(existing => [...existing, patient]); form.setFieldValue('patients', [...(form.getFieldValue('patients') || []), patient.id]) }} />
  </section></DashbaordLayout>
}
