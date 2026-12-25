import type { Patient, PatientInput } from '../entities/patient'
export interface CreatePatientRepository { execute(input: PatientInput): Promise<Patient> }
