import type { SessionRecord } from '../entities/record'
export interface ListRecordsRepository { execute(id: string): Promise<SessionRecord[]> }
