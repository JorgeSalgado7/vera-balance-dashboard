import type { ProcessStatus, TherapeuticProcess } from '../entities/process'
export interface UpdateProcessStatusRepository { execute(id: string, status: ProcessStatus): Promise<TherapeuticProcess> }
