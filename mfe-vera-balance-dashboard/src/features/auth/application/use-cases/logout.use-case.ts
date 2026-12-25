import type { LogoutRepository } from '../../domain/repositories/logout.repository'

export class LogoutUseCase {
  constructor(private readonly repository: LogoutRepository) {}

  execute(): Promise<void> {
    return this.repository.execute()
  }
}
