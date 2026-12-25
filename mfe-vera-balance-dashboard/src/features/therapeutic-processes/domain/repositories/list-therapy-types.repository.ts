import type { TherapyType } from '../entities/process'
export interface ListTherapyTypesRepository { execute(): Promise<TherapyType[]> }
