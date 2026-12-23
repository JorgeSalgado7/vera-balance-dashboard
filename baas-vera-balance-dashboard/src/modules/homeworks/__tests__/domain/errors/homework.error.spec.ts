import { HomeworkNotFoundError, EmptyHomeworkUpdateError, HomeworkUpdateConflictError } from '../../../domain/errors/homework.error'
describe('homework errors', () => {
  it.each([HomeworkNotFoundError, EmptyHomeworkUpdateError, HomeworkUpdateConflictError])('creates an error with a message', ErrorType => { const error = new ErrorType(); expect(error).toBeInstanceOf(Error); expect(error.message).not.toBe('') })
})
