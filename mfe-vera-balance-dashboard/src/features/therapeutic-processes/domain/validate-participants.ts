import type { Patient } from '../../patients/domain/entities/patient'
export const validateParticipants = (type: string, ids: string[], patients: Patient[]): string => {
  if ((type === 'individual' || type === 'child') && ids.length !== 1) return 'Selecciona exactamente un paciente.'
  if (type === 'couple' && ids.length !== 2) return 'Selecciona exactamente dos pacientes.'
  if (type === 'family' && ids.length < 2) return 'Selecciona al menos dos pacientes.'
  if (type === 'child') {
    const patient = patients.find(item => item.id === ids[0])
    if (!patient) return 'Selecciona un paciente válido.'
    const now = new Date(); const birth = new Date(`${patient.birthday}T00:00:00Z`)
    const age = now.getUTCFullYear() - birth.getUTCFullYear() - (now.getUTCMonth() < birth.getUTCMonth() || (now.getUTCMonth() === birth.getUTCMonth() && now.getUTCDate() < birth.getUTCDate()) ? 1 : 0)
    if (!Number.isFinite(birth.getTime()) || birth > now || age >= 18 || !patient.guardian?.name.trim() || !patient.guardian.phoneNumber.trim() || !patient.guardian.relationship.trim() || patient.phoneNumber !== null) return 'La terapia infantil requiere un menor de edad con tutor y sin teléfono propio.'
  }
  return ''
}
