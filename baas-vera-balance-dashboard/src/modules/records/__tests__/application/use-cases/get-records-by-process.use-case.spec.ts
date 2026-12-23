import { GetRecordsByProcessUseCase } from '../../../application/use-cases/get-records-by-process.use-case'
import type { GetTherapeuticProcessByIdUseCase } from '../../../../therapeutic-processes/application/use-cases/get-therapeutic-process-by-id.use-case'
describe('GetRecordsByProcessUseCase', () => {
  it('validates the process before querying its records', async () => {
    const process = { execute: jest.fn().mockResolvedValue({}) }; const findByProcess = jest.fn().mockResolvedValue([{ pk: 'r', therapeutic_process: 'p', attendance: 'attended' }])
    expect(await new GetRecordsByProcessUseCase({ findByProcess }, process as unknown as GetTherapeuticProcessByIdUseCase).execute('p')).toEqual([expect.objectContaining({ id: 'r', therapeutic_process: 'p' })])
    expect(process.execute).toHaveBeenCalledWith('p'); expect(findByProcess).toHaveBeenCalledWith('p')
  })
})
