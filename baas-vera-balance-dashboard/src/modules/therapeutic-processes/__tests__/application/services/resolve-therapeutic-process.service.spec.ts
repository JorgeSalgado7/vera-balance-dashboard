import { ResolveTherapeuticProcessService } from '../../../application/services/resolve-therapeutic-process.service'
import { TherapeuticProcessRelatedDataError } from '../../../domain/errors/therapeutic-process.error'
describe('ResolveTherapeuticProcessService', () => {
  it('fails if a related therapy type is unavailable', async () => {
    const service = new ResolveTherapeuticProcessService({ execute: jest.fn().mockResolvedValue({}) } as never, { execute: jest.fn().mockResolvedValue([]) } as never, { execute: jest.fn().mockResolvedValue([]) } as never)
    await expect(service.execute({ therapist: 't', patients: [], therapy_type: 'missing' } as never)).rejects.toBeInstanceOf(TherapeuticProcessRelatedDataError)
  })
})
