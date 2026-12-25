import type { Homework } from '../entities/homework'
export interface ListHomeworksRepository { execute(id: string): Promise<Homework[]> }
