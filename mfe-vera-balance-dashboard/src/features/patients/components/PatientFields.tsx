import { Form, Input, Select } from 'antd'
import type { Patient } from '../domain/entities/patient'
import { isMinor } from '../domain/is-minor'

const required = [{ required: true, whitespace: true, message: 'Este campo es obligatorio.' }]
const dateRule = [{ required: true, message: 'Ingresa una fecha válida.' }, {
  validator: (_: unknown, value: string) => {
    if (!value) return Promise.resolve()
    const date = new Date(`${value}T00:00:00Z`)
    return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
      ? Promise.resolve() : Promise.reject(new Error('Ingresa una fecha válida.'))
  },
}]
const options = (values: string[]) => values.map(value => ({ value, label: value }))

export const PatientFields = ({ patient, requireGuardian = false, hidePartner = false }: { patient: Patient | null; requireGuardian?: boolean; hidePartner?: boolean }) => {
  const form = Form.useFormInstance()
  const birthday = Form.useWatch('birthday', form) ?? patient?.birthday ?? ''
  const maritalStatus = Form.useWatch('maritalStatus', form) ?? patient?.maritalStatus
  const partner = Form.useWatch('partnerData', form) as Partial<NonNullable<Patient['partnerData']>> | undefined
  const hasPartnerData = Boolean(partner && [partner.name, partner.relationshipTime, partner.occupation].some(value => value?.trim()))
  const showGuardian = isMinor(birthday)
  const showPartner = !hidePartner && (maritalStatus === 'Casado' || maritalStatus === 'En una relación')
  return <>
    <Form.Item className="vb-patient-form__wide" name="name" label="Nombre completo" rules={required}><Input autoComplete="name" /></Form.Item>
    <Form.Item name="birthday" label="Fecha de nacimiento" rules={dateRule}><Input type="date" /></Form.Item>
    {showGuardian && <fieldset className="vb-patient-form__section"><legend>Datos del tutor</legend>
      <Form.Item name={['guardian', 'name']} label="Nombre del tutor" rules={required}><Input /></Form.Item>
      <Form.Item name={['guardian', 'phoneNumber']} label="Teléfono del tutor" rules={required}><Input /></Form.Item>
      <Form.Item name={['guardian', 'relationship']} label="Parentesco" rules={required}><Input /></Form.Item>
    </fieldset>}
    {!requireGuardian && <Form.Item name="phoneNumber" label="Teléfono"><Input autoComplete="tel" /></Form.Item>}
    <Form.Item name="gender" label="Género" rules={[{ required: true, message: 'Selecciona una opción.' }]}><Select options={options(['Masculino', 'Femenino'])} /></Form.Item>
    <Form.Item name="educationalLevel" label="Escolaridad" rules={[{ required: true, message: 'Selecciona una opción.' }]}><Select options={options(['Kinder', 'Primaria', 'Secundaria', 'Preparatoria', 'Universidad', 'Maestría', 'Sin estudios'])} /></Form.Item>
    <Form.Item name="occupation" label="Ocupación" rules={required}><Input /></Form.Item>
    <Form.Item name="maritalStatus" label="Estado civil" rules={[{ required: true, message: 'Selecciona una opción.' }]}><Select options={options(['Soltero', 'Casado', 'En una relación', 'Viudo'])} /></Form.Item>
    {showPartner && <fieldset className="vb-patient-form__section"><legend>Datos de la pareja (opcionales)</legend>
      <Form.Item name={['partnerData', 'name']} label="Nombre de la pareja" rules={hasPartnerData ? required : []}><Input /></Form.Item>
      <Form.Item name={['partnerData', 'relationshipTime']} label="Tiempo de relación" rules={hasPartnerData ? required : []}><Input /></Form.Item>
      <Form.Item name={['partnerData', 'occupation']} label="Ocupación de la pareja" rules={hasPartnerData ? required : []}><Input /></Form.Item>
    </fieldset>}
    <Form.Item name="religion" label="Religión" rules={required}><Input /></Form.Item>
    <Form.Item className="vb-patient-form__wide" name="address" label="Dirección" rules={required}><Input /></Form.Item>
  </>
}
