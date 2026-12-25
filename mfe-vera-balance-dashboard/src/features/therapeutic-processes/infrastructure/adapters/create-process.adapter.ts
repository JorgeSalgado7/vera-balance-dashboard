import { api } from '../../../../infrastructure/http/api'
import type { TherapeuticProcess, CreateProcessInput } from '../../domain/entities/process'
import type { CreateProcessRepository } from '../../domain/repositories/create-process.repository'
export class CreateProcessAdapter implements CreateProcessRepository {
  async execute(input: CreateProcessInput): Promise<TherapeuticProcess> { return (await api.post<TherapeuticProcess>('/therapeutic-processes', input)).data }
}
