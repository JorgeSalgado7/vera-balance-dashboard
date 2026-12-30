import { api } from '../../../../infrastructure/http/api'
import type { ProcessStatus, TherapeuticProcess } from '../../domain/entities/process'
import type { UpdateProcessStatusRepository } from '../../domain/repositories/update-process-status.repository'
export class UpdateProcessStatusAdapter implements UpdateProcessStatusRepository {
  async execute(id: string, status: ProcessStatus): Promise<TherapeuticProcess> { return (await api.patch<TherapeuticProcess>(`/therapeutic-processes/${encodeURIComponent(id)}/status`, { status })).data }
}
