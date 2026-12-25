import { Button, Empty, Spin, Table } from 'antd'
import { EditOutlined } from '@ant-design/icons'
import { Link } from 'react-router-dom'
import type { ColumnsType } from 'antd/es/table'
import type { Patient } from '../domain/entities/patient'

interface PatientsTableProps {
  patients: Patient[]
  isAdmin: boolean
  therapistNames: Record<string, string[]>
  therapistsLoading: boolean
  therapistsError: string
  currentPage: number
  onPageChange: (page: number) => void
  emptyMessage: string
}

export const PatientsTable = ({ patients, isAdmin, therapistNames, therapistsLoading, therapistsError, currentPage, onPageChange, emptyMessage }: PatientsTableProps) => {
  const columns: ColumnsType<Patient> = [
    { title: 'Paciente', dataIndex: 'name', key: 'name' },
    ...(isAdmin ? [{
      title: 'Terapeuta', key: 'therapist',
      render: (_: unknown, patient: Patient) => therapistsLoading ? <Spin size="small" /> :
        therapistsError ? 'No disponible' : therapistNames[patient.id]?.join(', ') || 'Sin terapeuta asignado',
    }] : []),
    {
      title: 'Acciones', key: 'actions',
      render: (_: unknown, patient: Patient) => <Link to={`/dashboard/patients/${encodeURIComponent(patient.id)}/edit`}><Button icon={<EditOutlined />} aria-label={`Editar a ${patient.name}`}>Editar</Button></Link>,
    },
  ]

  return <Table<Patient>
    rowKey="id"
    columns={columns}
    dataSource={patients}
    scroll={{ x: 600 }}
    locale={{ emptyText: <Empty description={emptyMessage} /> }}
    pagination={{ current: currentPage, pageSize: 10, onChange: onPageChange, showSizeChanger: false, hideOnSinglePage: false }}
  />
}
