import { GetTherapistPatientsController } from '../../../../presentation/http/controllers/get-therapist-patients.controller'
import type { GetTherapistPatientsUseCase } from '../../../../application/use-cases/get-therapist-patients.use-case'
import { TherapistNotFoundError } from '../../../../domain/errors/patient.error'
import { HttpException } from '@nestjs/common'
describe('GetTherapistPatientsController', () => {
  const execute = jest.fn()
  const controller = new GetTherapistPatientsController({ execute } as unknown as GetTherapistPatientsUseCase)
  beforeEach(() => jest.resetAllMocks())
  it('delegates to the use case', async () => {
    const result = { id: 'result' }; execute.mockResolvedValue(result)
    await expect(controller.execute('t1')).resolves.toBe(result)
    expect(execute).toHaveBeenCalledWith('t1')
  })
  it('translates known domain errors', async () => {
    execute.mockRejectedValue(new TherapistNotFoundError())
    await expect(controller.execute('t1')).rejects.toMatchObject({ status: 404 })
  })
  it('propagates unknown errors', async () => {
    const error = new Error('storage'); execute.mockRejectedValue(error)
    await expect(controller.execute('t1')).rejects.toBe(error)
  })
})
