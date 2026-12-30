import { useState } from 'react'
import { Alert, Button, Form, Input, Select } from 'antd'
import { Modal } from '../../../ui/components/Modal'
import { RecordHomeworks } from '../../homeworks/components/RecordHomeworks'
import type { Attendance, SessionRecord, UpdateRecordInput } from '../domain/entities/record'
interface Values { session_date: string; attendance: Attendance; resume?: string; tools?: string }
const localDateTime = (date: string) => {
  const value = new Date(date)
  const adjusted = new Date(value.getTime() - value.getTimezoneOffset() * 60000)
  return adjusted.toISOString().slice(0, 16)
}
export const RecordForm = ({ open, record, pending, error, onClose, onSave }: { error: string; open: boolean; record: SessionRecord | null; pending: boolean; onClose: () => void; onSave: (input: UpdateRecordInput, id?: string) => Promise<SessionRecord | null> }) => {
  const [form] = Form.useForm<Values>()
  const [savedRecord, setSavedRecord] = useState<SessionRecord | null>(record)
  const [saved, setSaved] = useState(false)
  const save = async (values: Values) => {
    const date = new Date(values.session_date)
    if (!Number.isFinite(date.getTime())) { form.setFields([{ name: 'session_date', errors: ['Ingresa una fecha y hora válidas.'] }]); return }
    const result = await onSave({ session_date: date.toISOString(), attendance: values.attendance, resume: values.resume?.trim() || null, tools: values.tools?.trim() || null }, savedRecord?.id)
    if (result) { setSavedRecord(result); setSaved(true) }
  }
  return <Modal title={record ? 'Editar sesión' : 'Nueva sesión'} open={open} onCancel={() => { if (!pending) { form.resetFields(); onClose() } }} footer={null} destroyOnHidden>
    {error && <Alert type="error" showIcon message={error} />}
    <Form className="vb-modal__form" key={record?.id || 'new'} form={form} layout="vertical" onFinish={save} onValuesChange={() => setSaved(false)} disabled={pending} initialValues={record ? { session_date: localDateTime(record.session_date), attendance: record.attendance, resume: record.resume, tools: record.tools } : { attendance: 'attended' }}>
      <Form.Item name="session_date" label="Fecha y hora" rules={[{ required: true, message: 'Ingresa la fecha y hora.' }]}><Input type="datetime-local" /></Form.Item>
      <Form.Item name="attendance" label="Asistencia" rules={[{ required: true, message: 'Selecciona la asistencia.' }]}><Select options={[{ value: 'attended', label: 'Asistió' }, { value: 'cancelled', label: 'Cancelada' }, { value: 'late', label: 'Con retraso' }, { value: 'absent', label: 'No asistió' }]} /></Form.Item>
      <Form.Item className="vb-modal__wide" name="resume" label="Resumen"><Input.TextArea rows={3} /></Form.Item>
      <Form.Item className="vb-modal__wide" name="tools" label="Herramientas"><Input.TextArea rows={3} /></Form.Item>
      <Button type="primary" htmlType="submit" loading={pending}>Guardar sesión</Button>
    </Form>
    {saved && <Alert type="success" showIcon message="Sesión guardada. Puedes agregar o editar sus tareas aquí." />}
    {savedRecord ? <RecordHomeworks recordId={savedRecord.id} /> : <p>Guarda la sesión para agregar sus tareas.</p>}
  </Modal>
}
