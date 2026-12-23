import { Injectable } from '@nestjs/common'
import * as dynamoose from 'dynamoose'
import { RecordNotFoundError } from '../../../../records/domain/errors/record.error'
import type { HomeworkEntity } from '../../../domain/entities/homework.entity'
@Injectable()
export class CreateHomeworkDynamooseAdapter {
  async create(homework: HomeworkEntity): Promise<HomeworkEntity> {
    const converter = dynamoose.aws.converter(); const table = process.env.DYNAMO_TABLE_NAME!
    try {
      await dynamoose.aws.ddb().transactWriteItems({ TransactItems: [
        { ConditionCheck: { TableName: table, Key: converter.marshall({ pk: homework.record, sk: 'RECORD' }), ConditionExpression: 'attribute_exists(pk) AND therapeutic_process = :process', ExpressionAttributeValues: converter.marshall({ ':process': homework.therapeutic_process }) } },
        { Put: { TableName: table, Item: converter.marshall(homework), ConditionExpression: 'attribute_not_exists(pk)' } },
      ] })
    } catch (error) {
      if (error instanceof Error && error.name === 'TransactionCanceledException') {
        const current = await dynamoose.aws.ddb().getItem({ TableName: table, Key: converter.marshall({ pk: homework.record, sk: 'RECORD' }), ConsistentRead: true })
        if (!current.Item) throw new RecordNotFoundError()
      }
      throw error
    }
    return homework
  }
}
