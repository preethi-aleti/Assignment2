import mongoose from 'mongoose';

const borrowerSchema = new mongoose.Schema({
  name: String,
  lastDayToReturn: Date,
  totalFine: { type: Number, default: 0 }
});

const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  genre: [String],
  totalCopies: Number,
  availableCopies: Number,
  borrowedBy: [borrowerSchema],
  lastUpdatedDate: Date
});

export default mongoose.model('Book', bookSchema);
