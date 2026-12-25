import { useState } from 'react'
import { Alert, Button, Empty, Spin } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { RecordHomeworks } from '../../homeworks/components/RecordHomeworks'
import type { SessionRecord } from '../domain/entities/record'
import { useRecords } from '../hooks/use-records'
import { RecordForm } from './RecordForm'
const labels = { attended: 'Asistió', cancelled: 'Cancelada', late: 'Con retraso', absent: 'No asistió' }
export const ProcessRecords = ({ processId }: { processId: string }) => {
  const state = useRecords(processId); const [open, setOpen] = useState(false); const [editing, setEditing] = useState<SessionRecord | null>(null)
  return <section className="vb-processes__records"><div className="vb-processes__section-heading"><h2>Sesiones</h2><Button type="primary" icon={<PlusOutlined />} onClick={() => { setEditing(null); setOpen(true) }}>Nueva sesión</Button></div>
    {state.error && <Alert type="error" showIcon message={state.error} />}
    {state.loading ? <Spin /> : state.items.length === 0 && !state.error ? <Empty description="Este proceso aún no tiene sesiones" /> : state.items.map(record => <article className="vb-processes__record" key={record.id}>
      <div className="vb-processes__section-heading"><h3>{new Date(record.session_date).toLocaleString('es-MX')}</h3><Button onClick={() => { setEditing(record); setOpen(true) }}>Editar sesión</Button></div>
      <p><strong>Asistencia:</strong> {labels[record.attendance]}</p><p><strong>Resumen:</strong> {record.resume || 'Sin resumen'}</p><p><strong>Herramientas:</strong> {record.tools || 'Sin herramientas'}</p>
      <RecordHomeworks recordId={record.id} />
    </article>)}
    <RecordForm key={editing?.id || 'new'} open={open} record={editing} pending={state.pending} error={state.error} onClose={() => setOpen(false)} onSave={state.save} />
  </section>
}
