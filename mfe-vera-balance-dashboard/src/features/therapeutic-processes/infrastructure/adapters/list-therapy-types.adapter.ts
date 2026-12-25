import { api } from '../../../../infrastructure/http/api'
import type { TherapyType } from '../../domain/entities/process'
import type { ListTherapyTypesRepository } from '../../domain/repositories/list-therapy-types.repository'
export class ListTherapyTypesAdapter implements ListTherapyTypesRepository {
  async execute(): Promise<TherapyType[]> { return (await api.get<TherapyType[]>('/therapy-types')).data }
}
