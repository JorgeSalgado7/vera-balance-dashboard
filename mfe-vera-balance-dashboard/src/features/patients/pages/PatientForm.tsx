import { Button, Form, Spin } from 'antd'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { DashbaordLayout } from '../../../layouts/dashboard/DashbaordLayout'
import { usePublishAlert } from '../../../shared/hooks/use-publish-alert'
import { mapPatientForm, type PatientFormValues } from '../application/mappers/patient-form.mapper'
import { PatientFields } from '../components/PatientFields'
import { usePatientForm } from '../hooks/use-patient-form'

export const PatientForm = () => {
  const { patientId } = useParams()
  const navigate = useNavigate()
  const state = usePatientForm(patientId)
  const title = patientId ? 'Editar paciente' : 'Agregar paciente'
  usePublishAlert('patient-form', state.error || state.loadError, 'error')
  const save = async (values: PatientFormValues) => {
    if (await state.submit(mapPatientForm(values))) navigate('/dashboard/patients')
  }
  return <DashbaordLayout pageTitle={title}><section className="vb-user-form vb-patient-form">
    <Link to="/dashboard/patients">← Volver a pacientes</Link><h1>{title}</h1>
    {state.loading ? <Spin tip="Cargando paciente"><div className="vb-users__spinner" /></Spin> : state.loadError ?
      <p>No fue posible cargar el paciente.</p> : <Form layout="vertical" onFinish={save} disabled={state.pending}
        initialValues={state.patient ? { ...state.patient, hasGuardian: Boolean(state.patient.guardian), hasPartner: Boolean(state.patient.partnerData) } : { hasGuardian: false, hasPartner: false }}>
        <PatientFields patient={state.patient} />
        <div className="vb-user-form__actions"><Button htmlType="submit" type="primary" loading={state.pending}>Guardar</Button><Link to="/dashboard/patients"><Button disabled={state.pending}>Cancelar</Button></Link></div>
      </Form>}
  </section></DashbaordLayout>
}
