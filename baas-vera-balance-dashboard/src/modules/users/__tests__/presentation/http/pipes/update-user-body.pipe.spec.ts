import { plainToInstance } from 'class-transformer'
import { HttpProblem } from '../../../../../../shared/http-problem/http-problem.util'
import { UpdateUserDto } from '../../../../application/dtos/update-user.dto'
import { UpdateUserBodyPipe } from '../../../../presentation/http/pipes/update-user-body.pipe'
describe('UpdateUserBodyPipe', () => {
  const pipe = new UpdateUserBodyPipe()
  it('accepts a transformed update with a permitted field', () => {
    const input = plainToInstance(UpdateUserDto, { email: 'ana@example.com' })
    expect(pipe.transform(input)).toBe(input)
  })
  it('rejects missing, empty and undefined-only bodies', () => {
    for (const input of [null, {}, { name: undefined }]) expect(() => pipe.transform(input as UpdateUserDto)).toThrow(HttpProblem)
  })
})
