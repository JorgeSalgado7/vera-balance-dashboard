import { DeleteTherapeuticProcessUseCase } from '../../../application/use-cases/delete-therapeutic-process.use-case'

describe('DeleteTherapeuticProcessUseCase', () => {
  it('deletes the specified process', async () => {
    const remove = jest.fn().mockResolvedValue(undefined)
    await new DeleteTherapeuticProcessUseCase({ delete: remove }).execute('p')
    expect(remove).toHaveBeenCalledTimes(1)
    expect(remove).toHaveBeenCalledWith('p')
  })

  it('propagates repository errors', async () => {
    const error = new Error('storage error')
    const remove = jest.fn().mockRejectedValue(error)
    await expect(new DeleteTherapeuticProcessUseCase({ delete: remove }).execute('p')).rejects.toBe(error)
  })
})
