import { DuplicateProcessPatientsError, InvalidChildPatientError, InvalidPatientCountError, InvalidTherapyTypeError } from '../errors/therapeutic-process.error'

interface TherapyType { id: string }
interface Participant {
  id: string
  birthday: string
  guardian: { name: string; phone_number: string; relationship: string } | null
  phone_number: string | null
}

export class ValidateTherapyParticipantsDomainService {
  execute(therapyType: string, patients: Participant[], catalog: TherapyType[], today: Date = new Date()): void {
    if (!catalog.some(type => type.id === therapyType)) throw new InvalidTherapyTypeError()
    if (new Set(patients.map(patient => patient.id)).size !== patients.length) throw new DuplicateProcessPatientsError()

    const count = patients.length
    if ((therapyType === 'individual' || therapyType === 'child') && count !== 1 ||
        therapyType === 'couple' && count !== 2 || therapyType === 'family' && count < 2) {
      throw new InvalidPatientCountError()
    }

    if (therapyType === 'child') {
      const patient = patients[0]
      const birthday = new Date(`${patient.birthday}T00:00:00.000Z`)
      const age = today.getUTCFullYear() - birthday.getUTCFullYear() -
        (today.getUTCMonth() < birthday.getUTCMonth() ||
         today.getUTCMonth() === birthday.getUTCMonth() && today.getUTCDate() < birthday.getUTCDate() ? 1 : 0)
      if (!Number.isFinite(birthday.getTime()) || birthday.getTime() > today.getTime() || age >= 18 ||
          !patient.guardian?.name?.trim() || !patient.guardian.phone_number?.trim() || !patient.guardian.relationship?.trim() ||
          patient.phone_number !== null) {
        throw new InvalidChildPatientError()
      }
    }
  }
}
