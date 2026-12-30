import { Spin } from 'antd'
import { Link, useParams } from 'react-router-dom'
import { DashbaordLayout } from '../../../layouts/dashboard/DashbaordLayout'
import { usePublishAlert } from '../../../shared/hooks/use-publish-alert'
import { ProcessRecords } from '../../records/components/ProcessRecords'
import { ProcessInfoForm } from '../components/ProcessInfoForm'
import { useProcessDetail } from '../hooks/use-process-detail'

export const ProcessDetail = () => {
  const { processId = '' } = useParams()
  const state = useProcessDetail(processId)
  const { process } = state
  usePublishAlert('process-detail', state.error, 'error')
  return <DashbaordLayout pageTitle="Proceso terapéutico"><section className="vb-processes">
    <Link to="/dashboard/processes">← Volver a procesos</Link><h1>Proceso terapéutico</h1>
    {state.loading ? <Spin /> : !process ? <p>No fue posible cargar el proceso.</p> : <>
      <ProcessInfoForm key={process.id} process={process} pending={state.pending} error={state.saveError} clearError={state.clearSaveError} onSave={state.save} onSaveStatus={state.saveStatus} />
      <ProcessRecords processId={process.id} />
    </>}
  </section></DashbaordLayout>
}
