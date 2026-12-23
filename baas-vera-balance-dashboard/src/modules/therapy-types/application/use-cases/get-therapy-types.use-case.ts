import { Inject, Injectable } from '@nestjs/common'
import type { TherapyTypesRepository } from '../../domain/repositories/therapy-types.repository'
import type { TherapyTypeResponseDto } from '../dtos/therapy-type-response.dto'

@Injectable()
export class GetTherapyTypesUseCase {
  constructor(@Inject('TherapyTypesRepository') private readonly repository: TherapyTypesRepository) {}

  async execute(): Promise<TherapyTypeResponseDto[]> {
    return this.repository.findAll()
  }
}
