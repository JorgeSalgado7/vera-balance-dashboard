import type { Homework } from '../entities/homework'
export interface UpdateHomeworkRepository { execute(id: string, description: string): Promise<Homework> }
