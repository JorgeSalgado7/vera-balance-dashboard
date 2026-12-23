import type { TherapyType } from '../entities/therapy-type.entity'
export interface TherapyTypesRepository {
  findAll(): Promise<TherapyType[]>
}
