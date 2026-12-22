import { CreatePatientUseCase } from '../../../application/use-cases/create-patient.use-case'
import type { PatientRepository } from '../../../domain/repositories/patient.repository'
import { patient } from '../../fixtures/patient.fixture'
describe('CreatePatientUseCase', () => {
  it('creates keys, timestamps and nullable defaults without exposing internal keys', async () => {
    const create = jest.fn().mockImplementation(async input => input)
    const useCase = new CreatePatientUseCase({ create } as unknown as PatientRepository)
    const { pk, sk, gsi1pk, gsi1sk, guardian, phone_number, partner_data, created_at, updated_at, ...dto } = patient
    const result = await useCase.execute(dto)
    expect(create).toHaveBeenCalledWith(expect.objectContaining({ sk: 'PATIENT', gsi1pk: 'PATIENT', guardian: null, phone_number: null, partner_data: null }))
    expect(result.id).toMatch(/^[0-9a-f-]{36}$/); expect(result).not.toHaveProperty('pk')
    expect(result.created_at).toBe(result.updated_at)
  })
  it('propagates persistence failures', async () => {
    const error = new Error('storage')
    const useCase = new CreatePatientUseCase({ create: jest.fn().mockRejectedValue(error) } as unknown as PatientRepository)
    await expect(useCase.execute(patient)).rejects.toBe(error)
  })
})
