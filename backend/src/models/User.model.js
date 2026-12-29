import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'სახელი აუცილებელია'],
      trim: true,
      minlength: [2, 'სახელი უნდა შეიცავდეს მინიმუმ 2 სიმბოლოს'],
      maxlength: [100, 'სახელი არ უნდა აღემატებოდეს 100 სიმბოლოს'],
    },
    email: {
      type: String,
      required: [true, 'ელ-ფოსტა აუცილებელია'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'გთხოვთ შეიყვანოთ სწორი ელ-ფოსტა'],
    },
    password: {
      type: String,
      required: [true, 'პაროლი აუცილებელია'],
      minlength: [6, 'პაროლი უნდა შეიცავდეს მინიმუმ 6 სიმბოლოს'],
      select: false,
    },
    role: {
      type: String,
      enum: ['student', 'teacher', 'admin'],
      default: 'student',
    },
    level: {
      type: String,
      default: 'დამწყები',
      trim: true,
    },
    points: {
      type: Number,
      default: 0,
      min: 0,
    },
    streakDays: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

export const User = mongoose.model('User', userSchema);
