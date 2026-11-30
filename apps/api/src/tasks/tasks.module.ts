import { Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';
import { DbModule } from '@dua-upd/db';
import { hours } from '@dua-upd/utils-common';
import { FeedbackModule } from '@dua-upd/api/feedback';
import { ExternalDataModule } from '@dua-upd/external-data';

@Module({
  imports: [
    CacheModule.register({ ttl: hours(4) }),
    DbModule,
    FeedbackModule,
    ExternalDataModule,
  ],
  controllers: [TasksController],
  providers: [TasksService],
})
export class TasksModule {}
