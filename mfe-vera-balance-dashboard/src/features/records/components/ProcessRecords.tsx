import { useState } from 'react'
import { Alert, Button, Empty, Spin, Table } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'
import type { SessionRecord } from '../domain/entities/record'
import { useRecords } from '../hooks/use-records'
import { RecordForm } from './RecordForm'
import { SessionMetrics } from './SessionMetrics'
const labels = { attended: 'Asistió', cancelled: 'Cancelada', late: 'Con retraso', absent: 'No asistió' }
export const ProcessRecords = ({ processId }: { processId: string }) => {
  const state = useRecords(processId); const [open, setOpen] = useState(false); const [editing, setEditing] = useState<SessionRecord | null>(null)
  const columns: ColumnsType<SessionRecord> = [
    { title: 'Fecha y hora', key: 'date', sorter: (a, b) => new Date(a.session_date).getTime() - new Date(b.session_date).getTime(), render: (_: unknown, record) => new Date(record.session_date).toLocaleString('es-MX') },
    { title: 'Asistencia', key: 'attendance', filters: Object.entries(labels).map(([value, text]) => ({ value, text })), onFilter: (value, record) => record.attendance === value, render: (_: unknown, record) => labels[record.attendance] },
    { title: 'Resumen', key: 'resume', render: (_: unknown, record) => record.resume || 'Sin resumen' },
    { title: 'Herramientas', key: 'tools', render: (_: unknown, record) => record.tools || 'Sin herramientas' },
    { title: 'Acciones', key: 'actions', render: (_: unknown, record) => <Button onClick={() => { setEditing(record); setOpen(true) }}>Editar sesión</Button> },
  ]
  return <section className="vb-processes__records"><div className="vb-processes__section-heading"><h2>Sesiones</h2><Button type="primary" icon={<PlusOutlined />} onClick={() => { setEditing(null); setOpen(true) }}>Nueva sesión</Button></div>
    <SessionMetrics records={state.items} loading={state.loading} unavailable={Boolean(state.loadError)} />
    {(state.loadError || state.error) && <Alert type="error" showIcon message={state.loadError || state.error} />}
    {state.loading ? <Spin /> : !state.loadError && <div className="vb-processes__table-card"><Table<SessionRecord> rowKey="id" columns={columns} dataSource={state.items} scroll={{ x: 800 }} locale={{ emptyText: <Empty description="Este proceso aún no tiene sesiones" /> }} pagination={{ pageSize: 10, showSizeChanger: false, hideOnSinglePage: false }} /></div>}
    {open && <RecordForm key={editing?.id || 'new'} open={open} record={editing} pending={state.pending} error={state.error} onClose={() => setOpen(false)} onSave={state.save} />}
  </section>
}
