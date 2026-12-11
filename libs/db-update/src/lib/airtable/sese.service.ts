import { ConsoleLogger, Inject, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Sese } from '@dua-upd/db';
import { AirtableClient } from '@dua-upd/external-data';
import { Retry } from '@dua-upd/utils-common';
import { type Model } from 'mongoose';

@Injectable()
export class SeseService {
  constructor(
    @Inject(AirtableClient.name) private airtableClient: AirtableClient,
    private logger: ConsoleLogger,
    @InjectModel(Sese.name, 'defaultConnection')
    private seseModel: Model<Sese>,
  ) {}

  @Retry(4, 1000)
  async updateSese(): Promise<void> {
    this.logger.log('Updating SESE records...');

    const records = await this.airtableClient.getSESE();
    if (!records.length) {
      this.logger.warn(
        'No SESE records returned from Airtable; skipping update.',
      );
      return;
    }

    const updateOps = records.map((record) => ({
      updateOne: {
        filter: { airtable_id: record.airtable_id },
        update: { $set: record },
        upsert: true,
      },
    }));

    const result = await this.seseModel.bulkWrite(updateOps);
    const updatedCount = result.modifiedCount + result.upsertedCount;

    if (updatedCount === 0) {
      this.logger.log('SESE data already up-to-date.');
      return;
    }

    this.logger.log(`Successfully updated SESE records.`);
  }
}
