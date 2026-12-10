import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { PipelineStage, QueryFilter, Types, type Document } from 'mongoose';
import type { IPortalPageMetrics } from '@dua-upd/types-common';
import type { PortalPages } from './portal-pages.schema';
import { ModelWithStatics } from '@dua-upd/utils-common';

export type PortalPageMetricsDocument = PortalPageMetrics & Document;

@Schema({ collection: 'portal_pages_metrics' })
export class PortalPageMetrics implements IPortalPageMetrics {
  @Prop({ type: Types.ObjectId, required: true })
  _id: Types.ObjectId = new Types.ObjectId();

  @Prop({ required: true, type: Date, index: true })
  date = new Date(0);

  @Prop({ required: true, type: String })
  language: 'en' | 'fr' = 'en';

  @Prop({ type: Types.ObjectId, ref: 'PortalPages', index: true })
  page?: Types.ObjectId | PortalPages;

  @Prop({ type: Number })
  visits = 0;

  @Prop({ type: Number })
  visitors = 0;

  @Prop({ type: Number })
  views = 0;

  @Prop({ type: Number })
  average_time_spent = 0;

  @Prop({ type: Number })
  visits_geo_ab = 0;

  @Prop({ type: Number })
  visits_geo_bc = 0;

  @Prop({ type: Number })
  visits_geo_mb = 0;

  @Prop({ type: Number })
  visits_geo_nb = 0;

  @Prop({ type: Number })
  visits_geo_nl = 0;

  @Prop({ type: Number })
  visits_geo_ns = 0;

  @Prop({ type: Number })
  visits_geo_nt = 0;

  @Prop({ type: Number })
  visits_geo_nu = 0;

  @Prop({ type: Number })
  visits_geo_on = 0;

  @Prop({ type: Number })
  visits_geo_pe = 0;

  @Prop({ type: Number })
  visits_geo_qc = 0;

  @Prop({ type: Number })
  visits_geo_sk = 0;

  @Prop({ type: Number })
  visits_geo_yt = 0;

  @Prop({ type: Number })
  visits_geo_outside_canada = 0;

  @Prop({ type: Number })
  visits_geo_us = 0;

  @Prop({ type: Number })
  visits_device_other = 0;

  @Prop({ type: Number })
  visits_device_desktop = 0;

  @Prop({ type: Number })
  visits_device_mobile = 0;

  @Prop({ type: Number })
  visits_device_tablet = 0;
}

export type PortalMetricsConfig<T> = {
  [key in '$sum' | '$avg']?: keyof Partial<T>;
};

export async function getAggregatedPortalPageMetrics<T>(
  this: PortalPageMetricsModel,
  dateRange: string,
  selectedMetrics: (keyof T | PortalMetricsConfig<T>)[],
  pageFilter?: QueryFilter<PortalPageMetrics>,
): Promise<T[]> {
  const [startDate, endDate] = dateRange.split('/').map((date) => new Date(date));

  const projections: Record<string, number> = {};
  const aggregations: Record<
    string,
    { $sum?: string; $avg?: string }
  > = {};

  for (const metric of selectedMetrics) {
    const metricName =
      typeof metric === 'string' ? metric : Object.values(metric)[0];
    const operator =
      typeof metric === 'string' ? '$sum' : Object.keys(metric)[0];

    projections[metricName as string] = 1;
    aggregations[metricName as string] = {
      [operator]: `$${metricName}`,
    };
  }

  return this.aggregate<T>()
    .match({
      date: { $gte: startDate, $lte: endDate },
      page: { $exists: true },
      ...(pageFilter || {}),
    } as PipelineStage.Match['$match'])
    .project({
      page: 1,
      ...projections,
    })
    .group({
      _id: '$page',
      ...aggregations,
    })
    .lookup({
      from: 'portal_pages',
      localField: '_id',
      foreignField: '_id',
      as: 'page',
    })
    .project({
      ...projections,
      url: { $first: '$page.url' },
      title: { $first: '$page.title' },
    })
    .exec();
}

const statics = {
  getAggregatedPortalPageMetrics,
};

export const PortalPageMetricsSchema =
  SchemaFactory.createForClass(PortalPageMetrics);

PortalPageMetricsSchema.statics = statics;

export type PortalPageMetricsModel = ModelWithStatics<
  PortalPageMetrics,
  typeof statics
>;

PortalPageMetricsSchema.index(
  { date: 1, page: 1, language: 1 },
  { unique: true, partialFilterExpression: { page: { $exists: true } } },
);
