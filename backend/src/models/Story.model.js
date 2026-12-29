import mongoose from 'mongoose';

const storySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'სათაური აუცილებელია'],
      trim: true,
      minlength: [2, 'სათაური უნდა შეიცავდეს მინიმუმ 2 სიმბოლოს'],
      maxlength: [200, 'სათაური არ უნდა აღემატებოდეს 200 სიმბოლოს'],
    },
    content: {
      type: String,
      required: [true, 'ტექსტი აუცილებელია'],
      minlength: [10, 'ტექსტი უნდა შეიცავდეს მინიმუმ 10 სიმბოლოს'],
    },
    topic: {
      type: String,
      required: [true, 'თემა აუცილებელია'],
      trim: true,
    },
    difficulty: {
      type: String,
      enum: {
        values: ['დამწყები', 'საშუალო', 'რთული'],
        message: 'სირთულე უნდა იყოს: დამწყები, საშუალო ან რთული',
      },
      default: 'დამწყები',
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    authorName: {
      type: String,
      trim: true,
      default: '',
    },
    publicationInfo: {
      type: String,
      trim: true,
      default: '',
    },
    sourceUrl: {
      type: String,
      trim: true,
      default: '',
    },
    isPublicDomain: {
      type: Boolean,
      default: false,
    },
    isCatalog: {
      type: Boolean,
      default: false,
    },
    isPublic: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Story = mongoose.model('Story', storySchema);
