import { Inject, Injectable } from '@nestjs/common'
import type { DeleteTherapeuticProcessRepository } from '../../domain/repositories/delete-therapeutic-process.repository'

@Injectable()
export class DeleteTherapeuticProcessUseCase {
  constructor(@Inject('DeleteTherapeuticProcessRepository') private readonly repository: DeleteTherapeuticProcessRepository) {}

  async execute(id: string): Promise<void> {
    await this.repository.delete(id)
  }
}
