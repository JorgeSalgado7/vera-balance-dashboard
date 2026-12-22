import { GetTherapistPatientsUseCase } from '../../../application/use-cases/get-therapist-patients.use-case'
import { TherapistNotFoundError } from '../../../domain/errors/patient.error'
import { UserNotFoundError } from '../../../../users/domain/errors/user.error'
import type { GetUserByIdUseCase } from '../../../../users/application/use-cases/get-user-by-id.use-case'
import type { PatientRepository } from '../../../domain/repositories/patient.repository'
import { patient } from '../../fixtures/patient.fixture'
describe('GetTherapistPatientsUseCase', () => {
  const execute = jest.fn(); const findIdsByTherapist = jest.fn(); const findByIds = jest.fn()
  const useCase = new GetTherapistPatientsUseCase({ findIdsByTherapist, findByIds } as unknown as PatientRepository, { execute } as unknown as GetUserByIdUseCase)
  beforeEach(() => { jest.resetAllMocks(); execute.mockResolvedValue({ role: 'therapist' }); findIdsByTherapist.mockResolvedValue(['patient-1', 'patient-1']); findByIds.mockResolvedValue([patient]) })
  it('deduplicates related patient IDs', async () => {
    expect(await useCase.execute('t')).toEqual([expect.objectContaining({ id: 'patient-1' })])
    expect(findByIds).toHaveBeenCalledWith(['patient-1'])
  })
  it('avoids batch reads if there are no processes', async () => {
    findIdsByTherapist.mockResolvedValue([]); expect(await useCase.execute('t')).toEqual([]); expect(findByIds).not.toHaveBeenCalled()
  })
  it('rejects missing users and users without therapist role', async () => {
    execute.mockRejectedValueOnce(new UserNotFoundError()).mockResolvedValueOnce({ role: 'admin' })
    await expect(useCase.execute('t')).rejects.toBeInstanceOf(TherapistNotFoundError)
    await expect(useCase.execute('t')).rejects.toBeInstanceOf(TherapistNotFoundError)
    expect(findIdsByTherapist).not.toHaveBeenCalled()
  })
})
