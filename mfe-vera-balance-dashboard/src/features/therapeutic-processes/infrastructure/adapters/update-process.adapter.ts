import { api } from '../../../../infrastructure/http/api'
import type { TherapeuticProcess, UpdateProcessInput } from '../../domain/entities/process'
import type { UpdateProcessRepository } from '../../domain/repositories/update-process.repository'
export class UpdateProcessAdapter implements UpdateProcessRepository {
  async execute(id: string, input: UpdateProcessInput): Promise<TherapeuticProcess> { return (await api.patch<TherapeuticProcess>(`/therapeutic-processes/${encodeURIComponent(id)}`, input)).data }
}
