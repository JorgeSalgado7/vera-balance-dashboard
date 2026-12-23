import 'reflect-metadata'
import { HomeworkResponseDto } from '../../../application/dtos/homework-response.dto'
describe('HomeworkResponseDto', () => {
  it('documents all public fields', () => {
    const properties = Reflect.getMetadata('swagger/apiModelPropertiesArray', HomeworkResponseDto.prototype) as string[]
    expect(properties.map(value => value.replace(/^:/, '')).sort()).toEqual(['id', 'description', 'record', 'therapeutic_process', 'created_at', 'updated_at'].sort())
  })
})
