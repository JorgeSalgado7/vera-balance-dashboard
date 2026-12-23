import { Module } from '@nestjs/common'
import { GetTherapyTypesController } from './presentation/http/controllers/get-therapy-types.controller'
import { GetTherapyTypesUseCase } from './application/use-cases/get-therapy-types.use-case'
import { TherapyTypesJsonAdapter } from './infrastructure/adapters/therapy-types-json.adapter'

@Module({
  controllers: [GetTherapyTypesController],
  providers: [GetTherapyTypesUseCase, TherapyTypesJsonAdapter, { provide: 'TherapyTypesRepository', useExisting: TherapyTypesJsonAdapter }],
  exports: [GetTherapyTypesUseCase],
})
export class TherapyTypesModule {}
