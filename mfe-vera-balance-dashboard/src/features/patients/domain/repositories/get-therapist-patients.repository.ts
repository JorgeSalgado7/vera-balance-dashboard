import type { Patient } from '../entities/patient'
export interface GetTherapistPatientsRepository { execute(therapistId: string): Promise<Patient[]> }
