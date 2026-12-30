import { useState } from 'react'
import { Alert, Button, Checkbox, Form, Input, Select } from 'antd'
import type { CreateProcessInput, ProcessStatus, TherapeuticProcess, UpdateProcessInput } from '../domain/entities/process'
import { validateParticipants } from '../domain/validate-participants'
import { useCreateProcess } from '../hooks/use-create-process'

type Values = CreateProcessInput
const valuesFromProcess = (process: TherapeuticProcess): Values => ({ therapy_type: process.therapy_type.id, therapist: process.therapist.id, patients: process.patients.map(patient => patient.id), is_first_time: process.is_first_time, consultation_reason: process.consultation_reason, goals: process.goals, status: process.status })

export const ProcessInfoForm = ({ process, pending, error, clearError, onSave, onSaveStatus }: { process: TherapeuticProcess; pending: boolean; error: string; clearError: () => void; onSave: (input: UpdateProcessInput) => Promise<boolean>; onSaveStatus: (status: ProcessStatus) => Promise<boolean> }) => {
  const [form] = Form.useForm<Values>()
  const [editing, setEditing] = useState(false)
  const [validation, setValidation] = useState('')
  const [partial, setPartial] = useState(false)
  const state = useCreateProcess()
  const type = Form.useWatch('therapy_type', form) || process.therapy_type.id
  const types = state.types.some(item => item.id === process.therapy_type.id) ? state.types : [...state.types, process.therapy_type]
  const therapists = state.therapists.some(item => item.value === process.therapist.id) ? state.therapists : [...state.therapists, { value: process.therapist.id, label: process.therapist.name }]
  const patients = [...state.patients.map(patient => ({ value: patient.id, label: patient.name })), ...process.patients.filter(patient => !state.patients.some(item => item.id === patient.id)).map(patient => ({ value: patient.id, label: patient.name }))]
  const cancel = () => { form.setFieldsValue(valuesFromProcess(process)); setValidation(''); setPartial(false); clearError(); setEditing(false) }
  const save = async (values: Values) => {
    const problem = validateParticipants(values.therapy_type, values.patients, state.patients)
    if (problem) { setValidation(problem); return }
    setValidation(''); setPartial(false)
    const { status, ...data } = values
    const current = valuesFromProcess(process)
    const detailsChanged = data.therapy_type !== current.therapy_type || data.therapist !== current.therapist || data.is_first_time !== current.is_first_time || data.consultation_reason.trim() !== current.consultation_reason || data.goals.trim() !== current.goals || data.patients.length !== current.patients.length || data.patients.some((id, index) => id !== current.patients[index])
    if (detailsChanged && !(await onSave({ ...data, consultation_reason: data.consultation_reason.trim(), goals: data.goals.trim() }))) return
    if (status !== current.status && !(await onSaveStatus(status))) { if (detailsChanged) setPartial(true); return }
    setEditing(false)
  }
  return <article className="vb-processes__card">
    <div className="vb-processes__section-heading"><h2>Información del proceso</h2>{!editing && <Button onClick={() => { form.setFieldsValue(valuesFromProcess(process)); setEditing(true) }} disabled={state.loading || Boolean(state.loadError)}>Editar</Button>}</div>
    {state.loadError && <Alert type="error" showIcon message="No fue posible cargar las opciones para editar el proceso." />}
    {(error || validation) && <Alert type="error" showIcon message={partial ? `Los datos del proceso se guardaron, pero no fue posible actualizar el estado. ${error}` : error || validation} />}
    {!editing && <dl className="vb-processes__info-view">
      <div><dt>Tipo de terapia</dt><dd>{process.therapy_type.name}</dd></div>
      <div><dt>Terapeuta</dt><dd>{process.therapist.name}</dd></div>
      <div><dt>Pacientes</dt><dd>{process.patients.map(patient => patient.name).join(', ')}</dd></div>
      <div><dt>Estado</dt><dd>{({ active: 'Activo', discharged: 'Alta', interrupted: 'Interrumpido', cancelled: 'Cancelado' })[process.status]}</dd></div>
      <div><dt>Primera vez</dt><dd>{process.is_first_time ? 'Sí' : 'No'}</dd></div>
      <div className="vb-processes__info-wide"><dt>Motivo de consulta</dt><dd>{process.consultation_reason}</dd></div>
      <div className="vb-processes__info-wide"><dt>Objetivos</dt><dd>{process.goals}</dd></div>
    </dl>}
    <div hidden={!editing}><Form className="vb-processes__info-form" form={form} layout="vertical" initialValues={valuesFromProcess(process)} onFinish={save} disabled={pending}>
      <Form.Item name="therapy_type" label="Tipo de terapia" rules={[{ required: true }]}><Select onChange={(nextType: string) => { const selected = form.getFieldValue('patients') || []; if (nextType === 'individual' || nextType === 'child') form.setFieldValue('patients', selected.slice(-1)); else if (nextType === 'couple') form.setFieldValue('patients', selected.slice(0, 2)) }} options={types.map(item => ({ value: item.id, label: item.name }))} /></Form.Item>
      <Form.Item name="therapist" label="Terapeuta" rules={[{ required: true }]}><Select showSearch optionFilterProp="label" options={therapists} /></Form.Item>
      <Form.Item name="patients" label="Pacientes" getValueFromEvent={(selected: string[]) => type === 'individual' || type === 'child' ? selected.slice(-1) : selected} rules={[{ required: true, type: 'array', min: 1, message: 'Selecciona pacientes.' }]}><Select mode="multiple" maxCount={type === 'couple' ? 2 : undefined} showSearch optionFilterProp="label" options={patients} /></Form.Item>
      <Form.Item name="status" label="Estado" rules={[{ required: true }]}><Select options={[{ value: 'active', label: 'Activo' }, { value: 'discharged', label: 'Alta' }, { value: 'interrupted', label: 'Interrumpido' }, { value: 'cancelled', label: 'Cancelado' }]} /></Form.Item>
      <Form.Item name="is_first_time" valuePropName="checked"><Checkbox>Es primera vez</Checkbox></Form.Item>
      <Form.Item className="vb-processes__info-wide" name="consultation_reason" label="Motivo de consulta" rules={[{ required: true, whitespace: true, message: 'Ingresa el motivo de consulta.' }]}><Input.TextArea rows={3} /></Form.Item>
      <Form.Item className="vb-processes__info-wide" name="goals" label="Objetivos" rules={[{ required: true, whitespace: true, message: 'Ingresa los objetivos.' }]}><Input.TextArea rows={3} /></Form.Item>
      {editing && <div className="vb-processes__info-actions"><Button type="primary" htmlType="submit" loading={pending}>Guardar cambios</Button><Button onClick={cancel} disabled={pending}>Cancelar</Button></div>}
    </Form></div>
  </article>
}
