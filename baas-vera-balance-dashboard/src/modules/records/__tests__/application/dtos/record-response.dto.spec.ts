import 'reflect-metadata'
import { RecordResponseDto } from '../../../application/dtos/record-response.dto'
describe('RecordResponseDto', () => {
  it('documents all required public fields', () => {
    const properties = Reflect.getMetadata('swagger/apiModelPropertiesArray', RecordResponseDto.prototype) as string[]
    expect(properties.map(value => value.replace(/^:/, '')).sort()).toEqual(['id', 'session_date', 'attendance', 'resume', 'tools', 'therapeutic_process', 'created_at', 'updated_at'].sort())
  })
})
