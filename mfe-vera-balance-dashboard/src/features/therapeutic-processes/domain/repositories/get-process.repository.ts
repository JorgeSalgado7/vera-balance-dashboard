import type { TherapeuticProcess } from '../entities/process'
export interface GetProcessRepository { execute(id: string): Promise<TherapeuticProcess> }
