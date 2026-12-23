import { Injectable } from '@nestjs/common'
import * as dynamoose from 'dynamoose'
import type { TherapeuticProcessEntity } from '../../../domain/entities/therapeutic-process.entity'
import type { FindTherapeuticProcessByIdRepository } from '../../../domain/repositories/find-therapeutic-process-by-id.repository'
@Injectable()
export class FindTherapeuticProcessByIdDynamooseAdapter implements FindTherapeuticProcessByIdRepository {
  async findById(id: string): Promise<TherapeuticProcessEntity | null> {
    const result = await dynamoose.aws.ddb().getItem({ TableName: process.env.DYNAMO_TABLE_NAME!, Key: dynamoose.aws.converter().marshall({ pk: id, sk: 'THERAPEUTIC_PROCESS' }) })
    return result.Item ? dynamoose.aws.converter().unmarshall(result.Item) as TherapeuticProcessEntity : null
  }
}
