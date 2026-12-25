import type { Patient } from '../entities/patient'
export interface GetPatientRepository { execute(id: string): Promise<Patient> }
