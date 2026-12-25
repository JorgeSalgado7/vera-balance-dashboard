import { api } from '../../../../infrastructure/http/api'
import type { TherapeuticProcess } from '../../domain/entities/process'
import type { ListProcessesRepository } from '../../domain/repositories/list-processes.repository'
export class ListProcessesAdapter implements ListProcessesRepository {
  async execute(): Promise<TherapeuticProcess[]> { return (await api.get<TherapeuticProcess[]>('/therapeutic-processes')).data }
}
