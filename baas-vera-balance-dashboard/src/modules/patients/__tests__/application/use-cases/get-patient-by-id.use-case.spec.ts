import { GetPatientByIdUseCase } from '../../../application/use-cases/get-patient-by-id.use-case'
import { PatientNotFoundError } from '../../../domain/errors/patient.error'
import type { PatientRepository } from '../../../domain/repositories/patient.repository'
import { patient } from '../../fixtures/patient.fixture'
describe('GetPatientByIdUseCase', () => {
  it('returns the public representation for an existing patient', async () => {
    const findById = jest.fn().mockResolvedValue(patient)
    expect(await new GetPatientByIdUseCase({ findById } as unknown as PatientRepository).execute('patient-1')).toMatchObject({ id: 'patient-1', name: 'Ana' })
    expect(findById).toHaveBeenCalledWith('patient-1')
  })
  it('raises not found when the patient does not exist', async () => {
    await expect(new GetPatientByIdUseCase({ findById: jest.fn().mockResolvedValue(null) } as unknown as PatientRepository).execute('missing')).rejects.toBeInstanceOf(PatientNotFoundError)
  })
})
