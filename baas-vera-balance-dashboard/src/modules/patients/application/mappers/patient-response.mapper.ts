import type { Patient } from '../../domain/entities/patient.entity'
import type { PatientResponseDto } from '../dtos/patient.dto'
export class PatientResponseMapper {
  static toResponse(patient: Patient): PatientResponseDto {
    return { id: patient.pk, name: patient.name, birthday: patient.birthday, guardian: patient.guardian ?? null, phone_number: patient.phone_number ?? null, gender: patient.gender, educational_level: patient.educational_level, occupation: patient.occupation, marital_status: patient.marital_status, partner_data: patient.partner_data ?? null, religion: patient.religion, address: patient.address, created_at: patient.created_at, updated_at: patient.updated_at }
  }
}
