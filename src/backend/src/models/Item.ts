import mongoose, { Schema, Document } from 'mongoose';

export interface IItem extends Document {
  id: number;
  title: string;
  description: string;
  category: string;
  tags: string[];
  createdAt: number;
}

const ItemSchema: Schema = new Schema({
  id: { type: Number, required: true, unique: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  tags: { type: [String], required: true },
  createdAt: { type: Number, required: true }
});

export const ItemModel = mongoose.model<IItem>('Item', ItemSchema);
