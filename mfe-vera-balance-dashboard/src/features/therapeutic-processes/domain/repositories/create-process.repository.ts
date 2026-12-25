import type { TherapeuticProcess, CreateProcessInput } from '../entities/process'
export interface CreateProcessRepository { execute(input: CreateProcessInput): Promise<TherapeuticProcess> }
