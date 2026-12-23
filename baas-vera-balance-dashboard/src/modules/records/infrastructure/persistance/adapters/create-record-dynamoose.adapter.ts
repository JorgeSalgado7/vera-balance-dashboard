import { Injectable } from '@nestjs/common'
import * as dynamoose from 'dynamoose'
import { TherapeuticProcessNotFoundError } from '../../../../therapeutic-processes/domain/errors/therapeutic-process.error'
import type { RecordEntity } from '../../../domain/entities/record.entity'
import type { CreateRecordRepository } from '../../../domain/repositories/create-record.repository'
@Injectable()
export class CreateRecordDynamooseAdapter implements CreateRecordRepository {
  async create(record: RecordEntity): Promise<RecordEntity> {
    const converter = dynamoose.aws.converter(); const table = process.env.DYNAMO_TABLE_NAME!
    try {
      await dynamoose.aws.ddb().transactWriteItems({ TransactItems: [
        { ConditionCheck: { TableName: table, Key: converter.marshall({ pk: record.therapeutic_process, sk: 'THERAPEUTIC_PROCESS' }), ConditionExpression: 'attribute_exists(pk)' } },
        { Put: { TableName: table, Item: converter.marshall(record), ConditionExpression: 'attribute_not_exists(pk)' } },
      ] })
    } catch (error) {
      if (error instanceof Error && error.name === 'TransactionCanceledException') {
        const current = await dynamoose.aws.ddb().getItem({ TableName: table, Key: converter.marshall({ pk: record.therapeutic_process, sk: 'THERAPEUTIC_PROCESS' }), ConsistentRead: true })
        if (!current.Item) throw new TherapeuticProcessNotFoundError()
      }
      throw error
    }
    return record
  }
}
