import { UnsupportedTherapyTypeError, InvalidTherapyPatientCountError, InvalidChildTherapyPatientError, MissingTherapyPatientGuardianError, InvalidChildTherapyContactError } from '../errors/therapeutic-process.error'

export class ValidateTherapyPatientsDomainService {
  execute(kind: string, patients: Array<{ birthday: string, guardian: { name: string, phone_number: string, relationship: string } | null, phone_number: string | null }>, now: string): void {
    if (!['individual', 'couple', 'family', 'child'].includes(kind)) throw new UnsupportedTherapyTypeError()
    if ((kind === 'individual' || kind === 'child') && patients.length !== 1) throw new InvalidTherapyPatientCountError(kind, 'exactamente un paciente')
    if (kind === 'couple' && patients.length !== 2) throw new InvalidTherapyPatientCountError(kind, 'exactamente dos pacientes')
    if (kind === 'family' && patients.length < 2) throw new InvalidTherapyPatientCountError(kind, 'al menos dos pacientes')
    const today = now.slice(0, 10)
    for (const patient of patients) {
      const age = Number(today.slice(0, 4)) - Number(patient.birthday.slice(0, 4)) - (today.slice(5) < patient.birthday.slice(5) ? 1 : 0)
      if (kind === 'child' && age >= 18) throw new InvalidChildTherapyPatientError()
      if (age < 18 && ['individual', 'family', 'child'].includes(kind) && !patient.guardian) throw new MissingTherapyPatientGuardianError()
      if (kind === 'child' && patient.phone_number !== null) throw new InvalidChildTherapyContactError()
    }
  }
}
