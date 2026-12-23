import type { TherapeuticProcessEntity } from '../entities/therapeutic-process.entity'
export interface FindTherapeuticProcessByIdRepository {
  findById(id: string): Promise<TherapeuticProcessEntity | null>
}
