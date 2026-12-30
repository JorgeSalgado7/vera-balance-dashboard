import type { TherapeuticProcess, UpdateProcessInput } from '../entities/process'
export interface UpdateProcessRepository { execute(id: string, input: UpdateProcessInput): Promise<TherapeuticProcess> }
