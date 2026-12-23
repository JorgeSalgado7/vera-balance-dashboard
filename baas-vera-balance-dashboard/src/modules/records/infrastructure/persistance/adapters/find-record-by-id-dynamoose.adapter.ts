import { Injectable } from '@nestjs/common'
import * as dynamoose from 'dynamoose'
import type { RecordEntity } from '../../../domain/entities/record.entity'
import type { FindRecordByIdRepository } from '../../../domain/repositories/find-record-by-id.repository'
@Injectable()
export class FindRecordByIdDynamooseAdapter implements FindRecordByIdRepository {
  async findById(id: string): Promise<RecordEntity | null> {
    const result = await dynamoose.aws.ddb().getItem({ TableName: process.env.DYNAMO_TABLE_NAME!, Key: dynamoose.aws.converter().marshall({ pk: id, sk: 'RECORD' }) })
    return result.Item ? dynamoose.aws.converter().unmarshall(result.Item) as RecordEntity : null
  }
}
