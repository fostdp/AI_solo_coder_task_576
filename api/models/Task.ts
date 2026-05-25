import mongoose, { Document, Schema } from 'mongoose';

export interface ITask extends Document {
  name: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const taskSchema: Schema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  completed: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

export default mongoose.model<ITask>('Task', taskSchema);
