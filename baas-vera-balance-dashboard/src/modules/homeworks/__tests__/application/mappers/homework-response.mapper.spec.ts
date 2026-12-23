import { HomeworkResponseMapper } from '../../../application/mappers/homework-response.mapper'
import type { HomeworkEntity } from '../../../domain/entities/homework.entity'
describe('HomeworkResponseMapper', () => {
  it('includes the resolved therapeutic process and excludes storage keys', () => {
    const homework = { pk: '1', sk: 'HOME_WORK', description: 'Tarea', record: 'r', created_at: 'created', updated_at: 'updated', gsi1pk: 'HOME_WORK', gsi1sk: 'HOME_WORK#1', gsi2pk: 'RECORD#r', gsi2sk: 'HOME_WORK#1' } as HomeworkEntity
    expect(HomeworkResponseMapper.toResponse(homework, 'process')).toEqual({ id: '1', description: 'Tarea', record: 'r', therapeutic_process: 'process', created_at: 'created', updated_at: 'updated' })
  })
})
