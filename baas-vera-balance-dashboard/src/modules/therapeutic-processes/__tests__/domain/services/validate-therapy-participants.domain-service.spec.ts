import { ValidateTherapyParticipantsDomainService } from '../../../domain/services/validate-therapy-participants.domain-service'
import { DuplicateProcessPatientsError, InvalidChildPatientError, InvalidPatientCountError, InvalidTherapyTypeError } from '../../../domain/errors/therapeutic-process.error'

describe('ValidateTherapyParticipantsDomainService', () => {
  const service = new ValidateTherapyParticipantsDomainService()
  const today = new Date('2026-12-22T12:00:00.000Z')
  const catalog = [{ id: 'individual' }, { id: 'couple' }, { id: 'family' }, { id: 'child' }]
  const adult = { id: '1', birthday: '1990-01-01', guardian: null, phone_number: '123' }
  const child = { id: '2', birthday: '2010-01-01', guardian: { name: 'Tutor', phone_number: '123', relationship: 'Madre' }, phone_number: null }
  it('rejects types outside the catalog and duplicate patients', () => {
    expect(() => service.execute('unknown', [adult], catalog, today)).toThrow(InvalidTherapyTypeError)
    expect(() => service.execute('couple', [adult, adult], catalog, today)).toThrow(DuplicateProcessPatientsError)
  })
  it.each([['individual', [adult]], ['couple', [adult, child]], ['family', [adult, child]], ['child', [child]]] as const)('accepts the documented participant count for %s', (type, patients) => {
    expect(() => service.execute(type, [...patients], catalog, today)).not.toThrow()
  })
  it.each([['individual', []], ['couple', [adult]], ['family', [adult]], ['child', [adult, child]]] as const)('rejects invalid participant counts for %s', (type, patients) => {
    expect(() => service.execute(type, [...patients], catalog, today)).toThrow(InvalidPatientCountError)
  })
  it.each([{ ...child, birthday: '2008-12-22' }, { ...child, birthday: 'invalid' }, { ...child, birthday: '2027-01-01' }, { ...child, guardian: null }, { ...child, phone_number: '123' }])('rejects an invalid child participant', patient => {
    expect(() => service.execute('child', [patient], catalog, today)).toThrow(InvalidChildPatientError)
  })
  it('accepts a participant until the eighteenth birthday', () => {
    expect(() => service.execute('child', [{ ...child, birthday: '2008-12-23' }], catalog, today)).not.toThrow()
  })
})
