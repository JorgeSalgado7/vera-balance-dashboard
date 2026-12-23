import { ResolveTherapeuticProcessService } from '../../../application/services/resolve-therapeutic-process.service'
import { GetTherapeuticProcessByIdUseCase } from '../../../application/use-cases/get-therapeutic-process-by-id.use-case'
import { TherapeuticProcessNotFoundError, TherapeuticProcessRelatedDataError } from '../../../domain/errors/therapeutic-process.error'
import type { GetUserByIdUseCase } from '../../../../users/application/use-cases/get-user-by-id.use-case'
import type { FindPatientsByIdsUseCase } from '../../../../patients/application/use-cases/find-patients-by-ids.use-case'
import type { GetTherapyTypesUseCase } from '../../../../therapy-types/application/use-cases/get-therapy-types.use-case'
describe('GetTherapeuticProcessByIdUseCase', () => {
  const process = { pk: 'process', therapy_type: 'individual', therapist: 't', patients: ['a', 'b'], is_first_time: true, consultation_reason: 'r', goals: 'g', status: 'active', created_at: 'c', updated_at: 'u' }
  const findById = jest.fn(); const user = { execute: jest.fn() }; const patients = { execute: jest.fn() }; const types = { execute: jest.fn() }
  const useCase = new GetTherapeuticProcessByIdUseCase({ findById }, new ResolveTherapeuticProcessService(user as unknown as GetUserByIdUseCase, patients as unknown as FindPatientsByIdsUseCase, types as unknown as GetTherapyTypesUseCase))
  beforeEach(() => { jest.resetAllMocks(); findById.mockResolvedValue(process); user.execute.mockResolvedValue({ id: 't', name: 'T', professional_license: '123' }); patients.execute.mockResolvedValue([{ id: 'b', name: 'B' }, { id: 'a', name: 'A' }]); types.execute.mockResolvedValue([{ id: 'individual', name: 'Individual', icon: 'UserOutlined' }]) })
  it('maps related data in the order stored in the process', async () => {
    const result = await useCase.execute('process')
    expect(result.patients).toEqual([{ id: 'a', name: 'A' }, { id: 'b', name: 'B' }])
    expect(result.therapist).toEqual({ id: 't', name: 'T', professional_license: '123' })
    expect(result).not.toHaveProperty('pk')
  })
  it('rejects missing processes', async () => { findById.mockResolvedValue(null); await expect(useCase.execute('none')).rejects.toBeInstanceOf(TherapeuticProcessNotFoundError); expect(user.execute).not.toHaveBeenCalled() })
  it('rejects missing related patients', async () => { patients.execute.mockResolvedValue([]); await expect(useCase.execute('process')).rejects.toBeInstanceOf(TherapeuticProcessRelatedDataError) })
})
