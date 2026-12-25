import type { Patient } from '../entities/patient'
export interface ListPatientsRepository { execute(): Promise<Patient[]> }
