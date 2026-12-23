import { CreateRecordUseCase } from '../../../application/use-cases/create-record.use-case'
import type { GetTherapeuticProcessByIdUseCase } from '../../../../therapeutic-processes/application/use-cases/get-therapeutic-process-by-id.use-case'
describe('CreateRecordUseCase', () => {
  it('checks the process and creates a record with the documented keys', async () => {
    const process = { execute: jest.fn().mockResolvedValue({ id: 'p' }) }; const create = jest.fn().mockImplementation(async value => value)
    const result = await new CreateRecordUseCase({ create }, process as unknown as GetTherapeuticProcessByIdUseCase).execute({ session_date: '2026-01-01T00:00:00Z', attendance: 'attended', therapeutic_process: 'p' })
    expect(process.execute).toHaveBeenCalledWith('p'); expect(create).toHaveBeenCalledWith(expect.objectContaining({ sk: 'RECORD', gsi2pk: 'THERAPEUTIC_PROCESS#p', resume: null, tools: null })); expect(result.therapeutic_process).toBe('p')
  })
})
