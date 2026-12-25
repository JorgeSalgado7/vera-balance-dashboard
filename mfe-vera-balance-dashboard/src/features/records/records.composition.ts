import { ListRecordsUseCase } from './application/use-cases/list-records.use-case'
import { ListRecordsAdapter } from './infrastructure/adapters/list-records.adapter'
import { CreateRecordUseCase } from './application/use-cases/create-record.use-case'
import { CreateRecordAdapter } from './infrastructure/adapters/create-record.adapter'
import { UpdateRecordUseCase } from './application/use-cases/update-record.use-case'
import { UpdateRecordAdapter } from './infrastructure/adapters/update-record.adapter'

export const listRecords = new ListRecordsUseCase(new ListRecordsAdapter())
export const createRecord = new CreateRecordUseCase(new CreateRecordAdapter())
export const updateRecord = new UpdateRecordUseCase(new UpdateRecordAdapter())
