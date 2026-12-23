import { plainToInstance } from 'class-transformer'
import { validate } from 'class-validator'
import { CreateRecordDto } from '../../../application/dtos/create-record.dto'

describe('CreateRecordDto', () => {
  const valid = { session_date: '2026-12-22T10:00:00.000Z', attendance: 'attended', therapeutic_process: 'process-id' }
  it('accepts required fields and optional nulls', async () => {
    expect(await validate(plainToInstance(CreateRecordDto, { ...valid, resume: null, tools: null }), { whitelist: true, forbidNonWhitelisted: true })).toEqual([])
  })
  it.each([{ attendance: 'invalid' }, { session_date: 'invalid' }, { therapeutic_process: '' }, { patient: 'forbidden' }])('rejects invalid input', async changes => {
    expect((await validate(plainToInstance(CreateRecordDto, { ...valid, ...changes }), { whitelist: true, forbidNonWhitelisted: true })).length).toBeGreaterThan(0)
  })
})
