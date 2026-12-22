import { Injectable } from '@nestjs/common'
import * as dynamoose from 'dynamoose'
import type { Patient } from '../../../domain/entities/patient.entity'
@Injectable()
export class FindPatientsByIdsDynamooseAdapter {
  async findByIds(ids: string[]): Promise<Patient[]> {
    const patients: Patient[] = []; const table = process.env.DYNAMO_TABLE_NAME!
    const unique = [...new Set(ids)]
    for (let offset = 0; offset < unique.length; offset += 100) {
      let keys = unique.slice(offset, offset + 100).map(pk => dynamoose.aws.converter().marshall({ pk, sk: 'PATIENT' }))
      let attempts = 0
      while (keys.length) {
        if (++attempts > 6) throw new Error('Unable to retrieve all patients')
        const result = await dynamoose.aws.ddb().batchGetItem({ RequestItems: { [table]: { Keys: keys } } })
        patients.push(...(result.Responses?.[table] ?? []).map(item => dynamoose.aws.converter().unmarshall(item) as Patient))
        keys = result.UnprocessedKeys?.[table]?.Keys ?? []
      }
    }
    return patients
  }
}
