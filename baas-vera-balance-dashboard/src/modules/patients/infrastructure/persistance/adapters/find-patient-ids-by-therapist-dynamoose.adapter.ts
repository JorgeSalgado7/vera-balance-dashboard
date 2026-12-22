import { Injectable } from '@nestjs/common'
import * as dynamoose from 'dynamoose'
@Injectable()
export class FindPatientIdsByTherapistDynamooseAdapter {
  async findIdsByTherapist(id: string): Promise<string[]> {
    const ids: string[] = []; let lastKey: any
    do {
      const result = await dynamoose.aws.ddb().query({ TableName: process.env.DYNAMO_TABLE_NAME!, IndexName: 'GSI3', KeyConditionExpression: 'gsi3pk = :pk', ExpressionAttributeValues: dynamoose.aws.converter().marshall({ ':pk': `THERAPIST#${id}` }), ProjectionExpression: 'patients', ExclusiveStartKey: lastKey })
      for (const item of result.Items ?? []) {
        const data = dynamoose.aws.converter().unmarshall(item)
        if (Array.isArray(data.patients)) ids.push(...data.patients.filter((value: unknown): value is string => typeof value === 'string'))
      }
      lastKey = result.LastEvaluatedKey
    } while (lastKey)
    return ids
  }
}
