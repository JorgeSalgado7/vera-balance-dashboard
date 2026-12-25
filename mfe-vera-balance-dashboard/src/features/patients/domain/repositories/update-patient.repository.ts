import type { Patient, PatientInput } from '../entities/patient'
export interface UpdatePatientRepository { execute(id: string, input: PatientInput): Promise<Patient> }
