import type { HomeworkEntity } from '../entities/homework.entity'
export interface HomeworkRepository {
  create(homework: HomeworkEntity): Promise<HomeworkEntity>
  findById(id: string): Promise<HomeworkEntity | null>
  findByRecord(id: string): Promise<HomeworkEntity[]>
  update(homework: HomeworkEntity, description: string, updatedAt: string): Promise<HomeworkEntity>
}
