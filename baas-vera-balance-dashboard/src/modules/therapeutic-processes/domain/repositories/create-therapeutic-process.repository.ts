import type { TherapeuticProcessEntity } from '../entities/therapeutic-process.entity'
export interface CreateTherapeuticProcessRepository { create(process: TherapeuticProcessEntity): Promise<TherapeuticProcessEntity> }
