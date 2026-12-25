import type { Homework } from '../entities/homework'
export interface CreateHomeworkRepository { execute(record: string, description: string): Promise<Homework> }
