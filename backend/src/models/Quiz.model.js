import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema(
  {
    questionText: {
      type: String,
      required: [true, 'კითხვის ტექსტი აუცილებელია'],
      trim: true,
    },
    options: {
      type: [String],
      required: [true, 'სავარაუდო პასუხები აუცილებელია'],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length === 4,
        message: 'თითოეულ კითხვას უნდა ჰქონდეს ზუსტად 4 სავარაუდო პასუხი',
      },
    },
    correctAnswer: {
      type: Number,
      required: [true, 'სწორი პასუხის ინდექსი აუცილებელია'],
      min: [0, 'სწორი პასუხის ინდექსი უნდა იყოს 0-დან 3-მდე'],
      max: [3, 'სწორი პასუხის ინდექსი უნდა იყოს 0-დან 3-მდე'],
    },
    explanation: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { _id: false }
);

const quizSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'ქვიზის სათაური აუცილებელია'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'აღწერა აუცილებელია'],
      trim: true,
    },
    questions: {
      type: [questionSchema],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length >= 1,
        message: 'ქვიზი უნდა შეიცავდეს მინიმუმ 1 კითხვას',
      },
    },
    difficulty: {
      type: String,
      enum: {
        values: ['დამწყები', 'საშუალო', 'რთული'],
        message: 'სირთულე უნდა იყოს: დამწყები, საშუალო ან რთული',
      },
      default: 'დამწყები',
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'ავტორი აუცილებელია'],
    },
  },
  {
    timestamps: true,
  }
);

export const Quiz = mongoose.model('Quiz', quizSchema);
