import { UpdatePatientController } from '../../../../presentation/http/controllers/update-patient.controller'
import type { UpdatePatientUseCase } from '../../../../application/use-cases/update-patient.use-case'
import { PatientUpdateConflictError } from '../../../../domain/errors/patient.error'
import { HttpException } from '@nestjs/common'
describe('UpdatePatientController', () => {
  const execute = jest.fn()
  const controller = new UpdatePatientController({ execute } as unknown as UpdatePatientUseCase)
  beforeEach(() => jest.resetAllMocks())
  it('delegates to the use case', async () => {
    const result = { id: 'result' }; execute.mockResolvedValue(result)
    await expect(controller.execute('p1', { name: 'Ana' })).resolves.toBe(result)
    expect(execute).toHaveBeenCalledWith('p1', { name: 'Ana' })
  })
  it('translates known domain errors', async () => {
    execute.mockRejectedValue(new PatientUpdateConflictError())
    await expect(controller.execute('p1', { name: 'Ana' })).rejects.toMatchObject({ status: 409 })
  })
  it('propagates unknown errors', async () => {
    const error = new Error('storage'); execute.mockRejectedValue(error)
    await expect(controller.execute('p1', { name: 'Ana' })).rejects.toBe(error)
  })
})
