import type { TherapeuticProcessEntity } from '../entities/therapeutic-process.entity'
export interface FindAllTherapeuticProcessesRepository { findAll(): Promise<TherapeuticProcessEntity[]> }
