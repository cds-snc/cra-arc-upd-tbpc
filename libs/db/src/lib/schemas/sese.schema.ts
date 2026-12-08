import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Schema as MSchema, Types } from 'mongoose';

@Schema({ collection: 'sese' })
export class Sese {
  @Prop({ type: MSchema.Types.ObjectId, default: () => new Types.ObjectId() })
  _id: Types.ObjectId;

  @Prop({ type: String, required: true, unique: true, index: true })
  airtable_id: string;

  @Prop({ type: Number })
  id?: number;

  @Prop({ type: Number })
  sub_product_id?: number;

  @Prop({ type: String })
  error_number?: string;

  @Prop({ type: String })
  product_name?: string;

  @Prop({ type: String })
  sub_product_name?: string;

  @Prop({ type: [String] })
  status?: string[];
}

export const SeseSchema = SchemaFactory.createForClass(Sese);
