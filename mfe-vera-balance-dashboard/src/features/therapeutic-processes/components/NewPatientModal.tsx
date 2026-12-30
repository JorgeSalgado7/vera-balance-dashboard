import { useState } from 'react'
import { Alert, Button, Form } from 'antd'
import { Modal } from '../../../ui/components/Modal'
import { locales } from '../../../locales'
import { PatientFields } from '../../patients/components/PatientFields'
import { mapPatientForm, type PatientFormValues } from '../../patients/application/mappers/patient-form.mapper'
import type { Patient } from '../../patients/domain/entities/patient'
import { createPatient } from '../../patients/patients.composition'
import { validateParticipants } from '../domain/validate-participants'

export const NewPatientModal = ({ open, onClose, onCreated, type }: { open: boolean; onClose: () => void; onCreated: (patient: Patient) => void; type: string }) => {
  const [form] = Form.useForm<PatientFormValues>()
  const [pending, setPending] = useState(false); const [error, setError] = useState('')
  const save = async (values: PatientFormValues) => {
    if (pending) return
    const input = mapPatientForm(values, { requireGuardian: type === 'child', hidePartner: type === 'child' || type === 'couple' })
    if (type === 'child') {
      const problem = validateParticipants('child', ['new'], [{ ...input, id: 'new', createdAt: '', updatedAt: '' }])
      if (problem) { setError(problem); return }
    }
    setPending(true); setError('')
    try { const patient = await createPatient.execute(input); form.resetFields(); onCreated(patient); onClose() }
    catch (failure) { setError(failure instanceof Error ? failure.message : locales.api.requestError) }
    finally { setPending(false) }
  }
  return <Modal className="vb-new-patient-modal" title="Agregar paciente" open={open} onCancel={() => { if (!pending) { setError(''); form.resetFields(); onClose() } }} footer={null} destroyOnHidden>
    <p>Completa los datos del paciente o cierra esta ventana para seleccionar uno ya registrado.</p>
    {error && <Alert type="error" showIcon message={error} />}
    <Form className="vb-new-patient-modal__form" form={form} layout="vertical" onFinish={save} disabled={pending}>
      <PatientFields patient={null} requireGuardian={type === 'child'} hidePartner={type === 'child' || type === 'couple'} />
      <Button className="vb-new-patient-modal__submit" type="primary" htmlType="submit" loading={pending}>Guardar paciente</Button>
    </Form>
  </Modal>
}
