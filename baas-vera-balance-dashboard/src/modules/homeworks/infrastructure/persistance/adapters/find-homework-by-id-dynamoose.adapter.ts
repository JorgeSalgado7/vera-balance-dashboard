import { Injectable } from '@nestjs/common'
import * as dynamoose from 'dynamoose'
import type { HomeworkEntity } from '../../../domain/entities/homework.entity'
@Injectable()
export class FindHomeworkByIdDynamooseAdapter {
  async findById(id: string): Promise<HomeworkEntity | null> {
    const result = await dynamoose.aws.ddb().getItem({ TableName: process.env.DYNAMO_TABLE_NAME!, Key: dynamoose.aws.converter().marshall({ pk: id, sk: 'HOME_WORK' }) })
    return result.Item ? dynamoose.aws.converter().unmarshall(result.Item) as HomeworkEntity : null
  }
}
