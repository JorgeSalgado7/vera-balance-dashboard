import { CreateTherapeuticProcessController } from '../../../../presentation/http/controllers/create-therapeutic-process.controller'
import type { CreateTherapeuticProcessUseCase } from '../../../../application/use-cases/create-therapeutic-process.use-case'
import { InvalidPatientCountError } from '../../../../domain/errors/therapeutic-process.error'
describe('CreateTherapeuticProcessController', () => {
  it('delegates creation', async () => {
    const execute = jest.fn().mockResolvedValue({ id: 'p' }); const controller = new CreateTherapeuticProcessController({ execute } as unknown as CreateTherapeuticProcessUseCase)
    await expect(controller.execute({} as never)).resolves.toEqual({ id: 'p' })
  })
  it('translates invalid participant counts', async () => {
    const execute = jest.fn().mockRejectedValue(new InvalidPatientCountError()); const controller = new CreateTherapeuticProcessController({ execute } as unknown as CreateTherapeuticProcessUseCase)
    await expect(controller.execute({} as never)).rejects.toMatchObject({ status: 400 })
  })
})
