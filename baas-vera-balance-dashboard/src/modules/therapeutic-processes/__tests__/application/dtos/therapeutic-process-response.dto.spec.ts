import 'reflect-metadata'
import { TherapeuticProcessResponseDto } from '../../../application/dtos/therapeutic-process-response.dto'
describe('TherapeuticProcessResponseDto', () => {
  it('documents the public process fields', () => {
    const properties = Reflect.getMetadata('swagger/apiModelPropertiesArray', TherapeuticProcessResponseDto.prototype) as string[]
    expect(properties.map(value => value.replace(/^:/, '')).sort()).toEqual(['id', 'therapy_type', 'therapist', 'patients', 'is_first_time', 'consultation_reason', 'goals', 'status', 'created_at', 'updated_at'].sort())
  })
})
