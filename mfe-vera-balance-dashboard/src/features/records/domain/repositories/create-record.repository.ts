import type { SessionRecord, CreateRecordInput } from '../entities/record'
export interface CreateRecordRepository { execute(input: CreateRecordInput): Promise<SessionRecord> }
