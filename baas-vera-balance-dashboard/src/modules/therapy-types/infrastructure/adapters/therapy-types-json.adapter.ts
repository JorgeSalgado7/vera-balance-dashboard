import { Injectable } from '@nestjs/common'
import type { TherapyTypesRepository } from '../../domain/repositories/therapy-types.repository'
import type { TherapyType } from '../../domain/entities/therapy-type.entity'
import catalog from '../config/therapy-types.json'

@Injectable()
export class TherapyTypesJsonAdapter implements TherapyTypesRepository {
  async findAll(): Promise<TherapyType[]> {
    return catalog.map(({ id, name, icon }) => ({ id, name, icon }))
  }
}
