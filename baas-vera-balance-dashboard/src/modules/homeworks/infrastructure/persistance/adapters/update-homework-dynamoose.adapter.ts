import { Injectable } from '@nestjs/common'
import * as dynamoose from 'dynamoose'
import type { HomeworkEntity } from '../../../domain/entities/homework.entity'
import { HomeworkNotFoundError, HomeworkUpdateConflictError } from '../../../domain/errors/homework.error'
@Injectable()
export class UpdateHomeworkDynamooseAdapter {
  async update(homework: HomeworkEntity, description: string, updatedAt: string): Promise<HomeworkEntity> {
    const key = dynamoose.aws.converter().marshall({ pk: homework.pk, sk: 'HOME_WORK' })
    try {
      const result = await dynamoose.aws.ddb().updateItem({ TableName: process.env.DYNAMO_TABLE_NAME!, Key: key, UpdateExpression: 'SET #description = :description, #updated = :updated', ConditionExpression: 'attribute_exists(pk) AND #updated = :old', ExpressionAttributeNames: { '#description': 'description', '#updated': 'updated_at' }, ExpressionAttributeValues: dynamoose.aws.converter().marshall({ ':description': description, ':updated': updatedAt, ':old': homework.updated_at }), ReturnValues: 'ALL_NEW' })
      if (!result.Attributes) throw new Error('Homework update did not return attributes')
      return dynamoose.aws.converter().unmarshall(result.Attributes) as HomeworkEntity
    } catch (error) {
      if (error instanceof Error && error.name === 'ConditionalCheckFailedException') {
        const current = await dynamoose.aws.ddb().getItem({ TableName: process.env.DYNAMO_TABLE_NAME!, Key: key, ConsistentRead: true })
        if (!current.Item) throw new HomeworkNotFoundError()
        throw new HomeworkUpdateConflictError()
      }
      throw error
    }
  }
}
