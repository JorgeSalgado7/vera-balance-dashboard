import { Test } from '@nestjs/testing'
import { SwaggerModule } from '@nestjs/swagger'
import { GetTherapyTypesController } from '../../../presentation/http/controllers/get-therapy-types.controller'
import { GetTherapyTypesUseCase } from '../../../application/use-cases/get-therapy-types.use-case'
describe('TherapyTypeResponseDto', () => {
  it('documents the documented identifiers and required response fields', async () => {
    const module = await Test.createTestingModule({ controllers: [GetTherapyTypesController], providers: [{ provide: GetTherapyTypesUseCase, useValue: { execute: jest.fn() } }] }).compile()
    const app = module.createNestApplication()
    try {
      const document = SwaggerModule.createDocument(app, { info: { title: 'Types', version: '1' } })
      const schema = document.components?.schemas?.TherapyTypeResponseDto as { properties: Record<string, unknown>; required: string[] }
      expect(Object.keys(schema.properties).sort()).toEqual(['icon', 'id', 'name'])
      expect(schema.required.sort()).toEqual(['icon', 'id', 'name'])
      expect(schema.properties.id).toMatchObject({ enum: ['individual', 'couple', 'family', 'child'] })
    } finally { await app.close() }
  })
})
