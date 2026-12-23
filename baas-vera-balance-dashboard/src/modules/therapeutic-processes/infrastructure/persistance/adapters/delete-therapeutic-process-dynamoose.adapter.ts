import { Injectable } from '@nestjs/common'
import * as dynamoose from 'dynamoose'
import type { DeleteTherapeuticProcessRepository } from '../../../domain/repositories/delete-therapeutic-process.repository'
import { TherapeuticProcessNotFoundError } from '../../../domain/errors/therapeutic-process.error'

@Injectable()
export class DeleteTherapeuticProcessDynamooseAdapter implements DeleteTherapeuticProcessRepository {
  async delete(id: string): Promise<void> {
    try {
      await dynamoose.aws.ddb().deleteItem({
        TableName: process.env.DYNAMO_TABLE_NAME!,
        Key: dynamoose.aws.converter().marshall({ pk: id, sk: 'THERAPEUTIC_PROCESS' }),
        ConditionExpression: 'attribute_exists(#pk)',
        ExpressionAttributeNames: { '#pk': 'pk' },
      })
    } catch (error) {
      if (error instanceof Error && error.name === 'ConditionalCheckFailedException') throw new TherapeuticProcessNotFoundError()
      throw error
    }
  }
}
