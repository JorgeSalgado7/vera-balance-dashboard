import type { TherapeuticProcess } from '../entities/process'
export interface ListProcessesRepository { execute(): Promise<TherapeuticProcess[]> }
