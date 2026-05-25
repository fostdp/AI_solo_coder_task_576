import mongoose, { Document, Schema } from 'mongoose';

export interface ISession extends Document {
  taskId: mongoose.Types.ObjectId;
  taskName: string;
  startTime: Date;
  endTime: Date;
  duration: number;
  interruptions: number;
  completed: boolean;
  createdAt: Date;
}

const sessionSchema: Schema = new Schema({
  taskId: {
    type: Schema.Types.ObjectId,
    ref: 'Task',
    required: true
  },
  taskName: {
    type: String,
    required: true,
    trim: true
  },
  startTime: {
    type: Date,
    required: true
  },
  endTime: {
    type: Date,
    required: true
  },
  duration: {
    type: Number,
    required: true
  },
  interruptions: {
    type: Number,
    default: 0
  },
  completed: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

export default mongoose.model<ISession>('Session', sessionSchema);
