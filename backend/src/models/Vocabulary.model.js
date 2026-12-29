import mongoose from 'mongoose';

const vocabularySchema = new mongoose.Schema(
  {
    word: {
      type: String,
      required: [true, 'სიტყვა აუცილებელია'],
      trim: true,
    },
    category: {
      type: String,
      enum: [
        'ბუნება',
        'ლიტერატურა',
        'ემოციები',
        'საზოგადოება',
        'განათლება',
        'ყოველდღიური ცხოვრება',
      ],
      default: 'ყოველდღიური ცხოვრება',
    },
    definition: {
      type: String,
      required: [true, 'განმარტება აუცილებელია'],
      trim: true,
    },
    synonyms: {
      type: [String],
      default: [],
    },
    exampleSentence: {
      type: String,
      trim: true,
      default: '',
    },
    isCatalog: {
      type: Boolean,
      default: false,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'მომხმარებელი აუცილებელია'],
    },
  },
  {
    timestamps: true,
  }
);

vocabularySchema.index({ user: 1, word: 1 }, { unique: true });

export const Vocabulary = mongoose.model('Vocabulary', vocabularySchema);
