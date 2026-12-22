import { INestApplication, ValidationPipe } from '@nestjs/common'
import { Test } from '@nestjs/testing'
import request from 'supertest'
import { SwaggerModule } from '@nestjs/swagger'
import { PatientsModule } from '../patients.module'
import { GetUserByIdUseCase } from '../../users/application/use-cases/get-user-by-id.use-case'
import { CreatePatientDynamooseAdapter } from '../infrastructure/persistance/adapters/create-patient-dynamoose.adapter'
import { FindAllPatientsDynamooseAdapter } from '../infrastructure/persistance/adapters/find-all-patients-dynamoose.adapter'
import { FindPatientByIdDynamooseAdapter } from '../infrastructure/persistance/adapters/find-patient-by-id-dynamoose.adapter'
import { UpdatePatientDynamooseAdapter } from '../infrastructure/persistance/adapters/update-patient-dynamoose.adapter'
import { FindPatientIdsByTherapistDynamooseAdapter } from '../infrastructure/persistance/adapters/find-patient-ids-by-therapist-dynamoose.adapter'
import { FindPatientsByIdsDynamooseAdapter } from '../infrastructure/persistance/adapters/find-patients-by-ids-dynamoose.adapter'
import { HttpProblemFilter } from '../../../shared/http-problem/http-problem.filter'

jest.mock('../../users/infrastructure/persistance/models/user.model', () => ({ UserModel: {} }))
describe('patients HTTP', () => {
  let app: INestApplication
  const create = jest.fn(); const findAll = jest.fn(); const findById = jest.fn(); const update = jest.fn(); const findIdsByTherapist = jest.fn(); const findByIds = jest.fn(); const therapist = jest.fn()
  const dto = { name: 'Ana', birthday: '2000-01-01', gender: 'Femenino', educational_level: 'Universidad', occupation: 'Docente', marital_status: 'Soltero', religion: 'Ninguna', address: 'Direccion' }
  const patient = { ...dto, pk: 'patient-1', sk: 'PATIENT', gsi1pk: 'PATIENT', gsi1sk: 'PATIENT#patient-1', guardian: null, partner_data: null, phone_number: null, created_at: '2026-01-01T00:00:00Z', updated_at: '2026-01-01T00:00:00Z' }
  beforeAll(async () => {
    const module = await Test.createTestingModule({ imports: [PatientsModule] })
      .overrideProvider(CreatePatientDynamooseAdapter).useValue({ create })
      .overrideProvider(FindAllPatientsDynamooseAdapter).useValue({ findAll })
      .overrideProvider(FindPatientByIdDynamooseAdapter).useValue({ findById })
      .overrideProvider(UpdatePatientDynamooseAdapter).useValue({ update })
      .overrideProvider(FindPatientIdsByTherapistDynamooseAdapter).useValue({ findIdsByTherapist })
      .overrideProvider(FindPatientsByIdsDynamooseAdapter).useValue({ findByIds })
      .overrideProvider(GetUserByIdUseCase).useValue({ execute: therapist }).compile()
    app = module.createNestApplication(); app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true })); app.useGlobalFilters(new HttpProblemFilter()); await app.init()
  })
  beforeEach(() => { jest.resetAllMocks(); create.mockImplementation(async value => value); findAll.mockResolvedValue([patient]); findById.mockResolvedValue(patient); update.mockImplementation(async (existing, changes) => ({ ...existing, ...changes })); therapist.mockResolvedValue({ role: 'therapist' }); findIdsByTherapist.mockResolvedValue(['patient-1', 'patient-1']); findByIds.mockResolvedValue([patient]) })
  afterAll(async () => { await app.close() })
  it('documents the five patient operations and the response fields', () => {
    const document = SwaggerModule.createDocument(app, { info: { title: 'Patients', version: '1' } })
    expect(document.paths['/patients'].post).toBeDefined()
    expect(document.paths['/patients'].get).toBeDefined()
    expect(document.paths['/patients/{patientId}'].get).toBeDefined()
    expect(document.paths['/patients/{patientId}'].patch).toBeDefined()
    expect(document.paths['/patients/therapists/{therapistId}'].get).toBeDefined()
    const schema = document.components?.schemas?.PatientResponseDto as { required: string[] }
    expect(schema.required).toEqual(expect.arrayContaining(['id', 'guardian', 'phone_number', 'partner_data', 'created_at', 'updated_at']))
  })
  it('creates a patient without persistence keys in response', async () => {
    const response = await request(app.getHttpServer()).post('/patients').send(dto).expect(201)
    expect(response.body).toMatchObject({ ...dto, guardian: null, phone_number: null, partner_data: null })
    expect(response.body.id).toBeDefined(); expect(response.body.pk).toBeUndefined()
    expect(create).toHaveBeenCalledWith(expect.objectContaining({ sk: 'PATIENT', gsi1pk: 'PATIENT' }))
  })
  it('lists and retrieves patients and handles missing ids', async () => {
    await request(app.getHttpServer()).get('/patients').expect(200).expect(res => expect(res.body[0]).toMatchObject({ id: 'patient-1', name: 'Ana' }))
    await request(app.getHttpServer()).get('/patients/patient-1').expect(200)
    findById.mockResolvedValue(null); await request(app.getHttpServer()).get('/patients/missing').expect(404)
  })
  it('updates fields and rejects empty or forbidden input', async () => {
    await request(app.getHttpServer()).patch('/patients/patient-1').send({ name: 'Nueva', guardian: null }).expect(200).expect(res => expect(res.body.name).toBe('Nueva'))
    await request(app.getHttpServer()).patch('/patients/patient-1').send({}).expect(400)
    await request(app.getHttpServer()).patch('/patients/patient-1').send({ pk: 'forged' }).expect(400)
    await request(app.getHttpServer()).patch('/patients/patient-1').send({ name: null }).expect(400)
  })
  it('retrieves deduplicated patients of a therapist', async () => {
    await request(app.getHttpServer()).get('/patients/therapists/user-1').expect(200).expect(res => expect(res.body).toHaveLength(1))
    expect(findByIds).toHaveBeenCalledWith(['patient-1'])
    therapist.mockResolvedValue({ role: 'admin' }); await request(app.getHttpServer()).get('/patients/therapists/admin').expect(404)
  })
  it('validates required and nested fields', async () => {
    await request(app.getHttpServer()).post('/patients').send({ ...dto, gender: 'invalid' }).expect(400)
    await request(app.getHttpServer()).post('/patients').send({ ...dto, guardian: { name: 'Tutor' } }).expect(400)
    await request(app.getHttpServer()).post('/patients').send({ ...dto, birthday: 'not-date' }).expect(400)
  })
})
