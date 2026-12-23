import { CreateTherapeuticProcessUseCase } from '../../../application/use-cases/create-therapeutic-process.use-case'
import { ValidateTherapyParticipantsDomainService } from '../../../domain/services/validate-therapy-participants.domain-service'
import { InvalidProcessTherapistError, ProcessPatientNotFoundError } from '../../../domain/errors/therapeutic-process.error'
import type { GetUserByIdUseCase } from '../../../../users/application/use-cases/get-user-by-id.use-case'
import type { FindPatientsByIdsUseCase } from '../../../../patients/application/use-cases/find-patients-by-ids.use-case'
import type { GetTherapyTypesUseCase } from '../../../../therapy-types/application/use-cases/get-therapy-types.use-case'
describe('CreateTherapeuticProcessUseCase', () => {
  const dto = { therapy_type: 'individual', therapist: 't', patients: ['p'], is_first_time: true, consultation_reason: 'reason', goals: 'goals', status: 'active' as const }
  const users = { execute: jest.fn() }; const patients = { execute: jest.fn() }; const types = { execute: jest.fn() }; const create = jest.fn()
  const useCase = new CreateTherapeuticProcessUseCase({ create }, users as unknown as GetUserByIdUseCase, patients as unknown as FindPatientsByIdsUseCase, types as unknown as GetTherapyTypesUseCase, new ValidateTherapyParticipantsDomainService())
  beforeEach(() => { jest.resetAllMocks(); users.execute.mockResolvedValue({ id: 't', name: 'T', role: 'therapist', professional_license: '123' }); patients.execute.mockResolvedValue([{ id: 'p', name: 'P', birthday: '1990-01-01', guardian: null, phone_number: null }]); types.execute.mockResolvedValue([{ id: 'individual', name: 'Individual', icon: 'UserOutlined' }]); create.mockImplementation(async value => value) })
  it('validates participants and creates the process', async () => {
    const result = await useCase.execute(dto)
    expect(create).toHaveBeenCalledWith(expect.objectContaining({ sk: 'THERAPEUTIC_PROCESS', gsi3pk: 'THERAPIST#t', patients: ['p'] }))
    expect(result).toMatchObject({ therapist: { id: 't' }, patients: [{ id: 'p', name: 'P' }] })
  })
  it('rejects non-therapists and missing patients', async () => {
    users.execute.mockResolvedValueOnce({ role: 'admin' }); await expect(useCase.execute(dto)).rejects.toBeInstanceOf(InvalidProcessTherapistError)
    patients.execute.mockResolvedValueOnce([]); await expect(useCase.execute(dto)).rejects.toBeInstanceOf(ProcessPatientNotFoundError)
    expect(create).not.toHaveBeenCalled()
  })
})
