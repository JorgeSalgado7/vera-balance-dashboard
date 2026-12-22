import { UpdatePatientUseCase } from '../../../application/use-cases/update-patient.use-case'
import { EmptyPatientUpdateError, PatientNotFoundError } from '../../../domain/errors/patient.error'
import type { PatientRepository } from '../../../domain/repositories/patient.repository'
import { patient } from '../../fixtures/patient.fixture'
describe('UpdatePatientUseCase', () => {
  it('updates only supplied fields and preserves explicit null', async () => {
    const findById = jest.fn().mockResolvedValue(patient)
    const update = jest.fn().mockImplementation(async (value, changes) => ({ ...value, ...changes }))
    const result = await new UpdatePatientUseCase({ findById, update } as unknown as PatientRepository).execute('patient-1', { name: 'Nueva', guardian: null, phone_number: undefined })
    expect(update).toHaveBeenCalledWith(patient, { name: 'Nueva', guardian: null }, expect.any(String))
    expect(result.name).toBe('Nueva')
  })
  it('rejects an empty update before accessing storage', async () => {
    const findById = jest.fn()
    await expect(new UpdatePatientUseCase({ findById } as unknown as PatientRepository).execute('1', {})).rejects.toBeInstanceOf(EmptyPatientUpdateError)
    expect(findById).not.toHaveBeenCalled()
  })
  it('rejects unknown patients', async () => {
    await expect(new UpdatePatientUseCase({ findById: jest.fn().mockResolvedValue(null) } as unknown as PatientRepository).execute('1', { name: 'Ana' })).rejects.toBeInstanceOf(PatientNotFoundError)
  })
})
