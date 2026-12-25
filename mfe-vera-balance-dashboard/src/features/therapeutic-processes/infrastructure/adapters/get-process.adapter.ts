import { api } from '../../../../infrastructure/http/api'
import type { TherapeuticProcess } from '../../domain/entities/process'
import type { GetProcessRepository } from '../../domain/repositories/get-process.repository'
export class GetProcessAdapter implements GetProcessRepository {
  async execute(id: string): Promise<TherapeuticProcess> { return (await api.get<TherapeuticProcess>(`/therapeutic-processes/${encodeURIComponent(id)}`)).data }
}
