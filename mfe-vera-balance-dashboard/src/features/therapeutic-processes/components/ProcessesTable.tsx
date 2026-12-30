import { Button, Empty, Table } from 'antd'
import { ArrowRightOutlined } from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'
import { Link } from 'react-router-dom'
import type { TherapeuticProcess } from '../domain/entities/process'
import { TherapyIcon } from './TherapyIcon'

interface ProcessesTableProps {
  processes: TherapeuticProcess[]
  currentPage: number
  onPageChange: (page: number) => void
  emptyMessage: string
}

export const ProcessesTable = ({ processes, currentPage, onPageChange, emptyMessage }: ProcessesTableProps) => {
  const columns: ColumnsType<TherapeuticProcess> = [
    { title: 'Pacientes', key: 'patients', render: (_: unknown, process) => process.patients.map(patient => patient.name).join(', ') },
    { title: 'Terapeuta', key: 'therapist', render: (_: unknown, process) => process.therapist.name },
    { title: 'Tipo de terapia', key: 'therapy', render: (_: unknown, process) => <><TherapyIcon icon={process.therapy_type.icon} /> {process.therapy_type.name}</> },
    { title: 'Estado', key: 'status', render: (_: unknown, process) => ({ active: 'Activo', discharged: 'Alta', interrupted: 'Interrumpido', cancelled: 'Cancelado' })[process.status] },
    { title: 'Acciones', key: 'actions', render: (_: unknown, process) => <Link to={`/dashboard/processes/${encodeURIComponent(process.id)}`}><Button icon={<ArrowRightOutlined />} aria-label={`Ver proceso de ${process.patients.map(patient => patient.name).join(', ')}`}>Ver proceso</Button></Link> },
  ]

  return <Table<TherapeuticProcess> rowKey="id" columns={columns} dataSource={processes} scroll={{ x: 800 }} locale={{ emptyText: <Empty description={emptyMessage} /> }} pagination={{ current: currentPage, pageSize: 10, onChange: onPageChange, showSizeChanger: false, hideOnSinglePage: false }} />
}
