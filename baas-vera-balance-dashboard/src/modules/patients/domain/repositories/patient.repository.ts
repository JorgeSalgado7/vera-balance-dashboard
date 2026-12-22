import type { Patient } from '../entities/patient.entity'
export type PatientChanges = Partial<Pick<Patient, 'name' | 'birthday' | 'guardian' | 'phone_number' | 'gender' | 'educational_level' | 'occupation' | 'marital_status' | 'partner_data' | 'religion' | 'address'>>
export interface PatientRepository {
  create(patient: Patient): Promise<Patient>
  findAll(): Promise<Patient[]>
  findById(id: string): Promise<Patient | null>
  update(patient: Patient, changes: PatientChanges, updatedAt: string): Promise<Patient>
  findIdsByTherapist(id: string): Promise<string[]>
  findByIds(ids: string[]): Promise<Patient[]>
}
