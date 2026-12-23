import { Injectable } from '@nestjs/common'
import * as dynamoose from 'dynamoose'
import type { RecordEntity } from '../../../domain/entities/record.entity'
import type { FindRecordsByProcessRepository } from '../../../domain/repositories/find-records-by-process.repository'
@Injectable()
export class FindRecordsByProcessDynamooseAdapter implements FindRecordsByProcessRepository {
  async findByProcess(id: string): Promise<RecordEntity[]> {
    const records: RecordEntity[] = []; let lastKey: any
    do {
      const result = await dynamoose.aws.ddb().query({ TableName: process.env.DYNAMO_TABLE_NAME!, IndexName: 'GSI2', KeyConditionExpression: 'gsi2pk = :pk AND begins_with(gsi2sk, :prefix)', ExpressionAttributeValues: dynamoose.aws.converter().marshall({ ':pk': `THERAPEUTIC_PROCESS#${id}`, ':prefix': 'RECORD#' }), ExclusiveStartKey: lastKey })
      records.push(...(result.Items ?? []).map(item => dynamoose.aws.converter().unmarshall(item) as RecordEntity)); lastKey = result.LastEvaluatedKey
    } while (lastKey)
    return records
  }
}
