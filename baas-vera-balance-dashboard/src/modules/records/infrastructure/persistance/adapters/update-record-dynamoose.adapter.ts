import { Injectable } from '@nestjs/common'
import * as dynamoose from 'dynamoose'
import type { RecordEntity } from '../../../domain/entities/record.entity'
import type { RecordChanges } from '../../../domain/repositories/update-record.repository'
import type { UpdateRecordRepository } from '../../../domain/repositories/update-record.repository'
import { RecordNotFoundError, RecordUpdateConflictError } from '../../../domain/errors/record.error'
@Injectable()
export class UpdateRecordDynamooseAdapter implements UpdateRecordRepository {
  async update(record: RecordEntity, changes: RecordChanges, updatedAt: string): Promise<RecordEntity> {
    const names: Record<string, string> = { '#pk': 'pk', '#version': 'updated_at' }
    const values: Record<string, unknown> = { ':old': record.updated_at }
    const sets = Object.entries({ ...changes, updated_at: updatedAt }).map(([key, value], i) => { names[`#f${i}`] = key; values[`:v${i}`] = value; return `#f${i} = :v${i}` })
    const key = dynamoose.aws.converter().marshall({ pk: record.pk, sk: 'RECORD' })
    try {
      const result = await dynamoose.aws.ddb().updateItem({ TableName: process.env.DYNAMO_TABLE_NAME!, Key: key, UpdateExpression: `SET ${sets.join(', ')}`, ConditionExpression: 'attribute_exists(#pk) AND #version = :old', ExpressionAttributeNames: names, ExpressionAttributeValues: dynamoose.aws.converter().marshall(values), ReturnValues: 'ALL_NEW' })
      if (!result.Attributes) throw new Error('Record update did not return attributes')
      return dynamoose.aws.converter().unmarshall(result.Attributes) as RecordEntity
    } catch (error) {
      if (error instanceof Error && error.name === 'ConditionalCheckFailedException') {
        const current = await dynamoose.aws.ddb().getItem({ TableName: process.env.DYNAMO_TABLE_NAME!, Key: key, ConsistentRead: true })
        if (!current.Item) throw new RecordNotFoundError()
        throw new RecordUpdateConflictError()
      }
      throw error
    }
  }
}
