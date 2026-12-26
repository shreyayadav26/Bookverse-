import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Book title is required'],
      trim: true
    },
    author: {
      type: String,
      required: [true, 'Author name is required'],
      trim: true
    },
    price: {
      type: Number,
      required: [true, 'Price in Indian Rupees (₹) is required'],
      min: [0, 'Price cannot be negative']
    },
    discountPrice: {
      type: Number,
      default: null
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true
    },
    language: {
      type: String,
      enum: ['Hindi', 'English'],
      required: [true, 'Language must be specified (Hindi or English)']
    },
    description: {
      type: String,
      required: [true, 'Description is required']
    },
    coverImage: {
      type: String,
      default: '/images/books/default-cover.jpg'
    },
    stock: {
      type: Number,
      required: true,
      default: 10,
      min: [0, 'Stock cannot be negative']
    },
    rating: {
      type: Number,
      default: 4.8
    },
    numReviews: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

const Book = mongoose.model('Book', bookSchema);
export default Book;
