import type { TherapeuticProcessEntity } from '../entities/therapeutic-process.entity'
export interface FindTherapeuticProcessesByPatientRepository { findByPatient(id: string): Promise<TherapeuticProcessEntity[]> }
