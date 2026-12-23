import { Injectable } from '@nestjs/common'
import * as dynamoose from 'dynamoose'
import type { HomeworkEntity } from '../../../domain/entities/homework.entity'
@Injectable()
export class FindHomeworksByRecordDynamooseAdapter {
  async findByRecord(id: string): Promise<HomeworkEntity[]> {
    const homeworks: HomeworkEntity[] = []; let lastKey: any
    do {
      const result = await dynamoose.aws.ddb().query({ TableName: process.env.DYNAMO_TABLE_NAME!, IndexName: 'GSI2', KeyConditionExpression: 'gsi2pk = :pk AND begins_with(gsi2sk, :prefix)', ExpressionAttributeValues: dynamoose.aws.converter().marshall({ ':pk': `RECORD#${id}`, ':prefix': 'HOME_WORK#' }), ExclusiveStartKey: lastKey })
      homeworks.push(...(result.Items ?? []).map(item => dynamoose.aws.converter().unmarshall(item) as HomeworkEntity)); lastKey = result.LastEvaluatedKey
    } while (lastKey)
    return homeworks
  }
}
