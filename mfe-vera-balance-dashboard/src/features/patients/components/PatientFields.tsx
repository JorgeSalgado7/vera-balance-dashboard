import { Checkbox, Form, Input, Select } from 'antd'
import type { Patient } from '../domain/entities/patient'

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
  const hasGuardian = Form.useWatch('hasGuardian', form) ?? Boolean(patient?.guardian)
  const hasPartner = Form.useWatch('hasPartner', form) ?? Boolean(patient?.partnerData)
  return <>
    <Form.Item name="name" label="Nombre completo" rules={required}><Input autoComplete="name" /></Form.Item>
    <Form.Item name="birthday" label="Fecha de nacimiento" rules={dateRule}><Input type="date" /></Form.Item>
    {!requireGuardian && <Form.Item name="phoneNumber" label="Teléfono"><Input autoComplete="tel" /></Form.Item>}
    <Form.Item name="gender" label="Género" rules={[{ required: true, message: 'Selecciona una opción.' }]}><Select options={options(['Masculino', 'Femenino'])} /></Form.Item>
    <Form.Item name="educationalLevel" label="Escolaridad" rules={[{ required: true, message: 'Selecciona una opción.' }]}><Select options={options(['Kinder', 'Primaria', 'Secundaria', 'Preparatoria', 'Universidad', 'Maestría', 'Sin estudios'])} /></Form.Item>
    <Form.Item name="occupation" label="Ocupación" rules={required}><Input /></Form.Item>
    <Form.Item name="maritalStatus" label="Estado civil" rules={[{ required: true, message: 'Selecciona una opción.' }]}><Select options={options(['Soltero', 'Casado', 'En una relación', 'Viudo'])} /></Form.Item>
    <Form.Item name="religion" label="Religión" rules={required}><Input /></Form.Item>
    <Form.Item name="address" label="Dirección" rules={required}><Input /></Form.Item>
    {!requireGuardian && <Form.Item name="hasGuardian" valuePropName="checked"><Checkbox>Agregar datos del tutor</Checkbox></Form.Item>}
    {(requireGuardian || hasGuardian) && <fieldset className="vb-patient-form__section"><legend>Datos del tutor</legend>
      <Form.Item name={['guardian', 'name']} label="Nombre del tutor" rules={required}><Input /></Form.Item>
      <Form.Item name={['guardian', 'phoneNumber']} label="Teléfono del tutor" rules={required}><Input /></Form.Item>
      <Form.Item name={['guardian', 'relationship']} label="Parentesco" rules={required}><Input /></Form.Item>
    </fieldset>}
    {!hidePartner && <Form.Item name="hasPartner" valuePropName="checked"><Checkbox>Agregar datos de la pareja</Checkbox></Form.Item>}
    {!hidePartner && hasPartner && <fieldset className="vb-patient-form__section"><legend>Datos de la pareja</legend>
      <Form.Item name={['partnerData', 'name']} label="Nombre de la pareja" rules={required}><Input /></Form.Item>
      <Form.Item name={['partnerData', 'relationshipTime']} label="Tiempo de relación" rules={required}><Input /></Form.Item>
      <Form.Item name={['partnerData', 'occupation']} label="Ocupación de la pareja" rules={required}><Input /></Form.Item>
    </fieldset>}
  </>
}
