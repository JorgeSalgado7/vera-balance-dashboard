import { RecordResponseMapper } from '../../../application/mappers/record-response.mapper'
import type { RecordEntity } from '../../../domain/entities/record.entity'
describe('RecordResponseMapper', () => {
  it('returns the public record fields and omits indexes', () => {
    const entity = { pk: '1', sk: 'RECORD', gsi1pk: 'RECORD', gsi1sk: 'RECORD#1', gsi2pk: 'THERAPEUTIC_PROCESS#p', gsi2sk: 'RECORD#1', session_date: 'date', attendance: 'attended', therapeutic_process: 'p', created_at: 'created', updated_at: 'updated' } as RecordEntity
    const result = RecordResponseMapper.toResponse(entity)
    expect(result).toEqual({ id: '1', session_date: 'date', attendance: 'attended', resume: null, tools: null, therapeutic_process: 'p', created_at: 'created', updated_at: 'updated' })
    expect(result).not.toHaveProperty('pk')
  })
})
