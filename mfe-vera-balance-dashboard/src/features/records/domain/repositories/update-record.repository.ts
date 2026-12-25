import type { SessionRecord, UpdateRecordInput } from '../entities/record'
export interface UpdateRecordRepository { execute(id: string, input: UpdateRecordInput): Promise<SessionRecord> }
