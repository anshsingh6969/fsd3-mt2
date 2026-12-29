const mongoose = require('mongoose');

const VALID_REPORT_TYPES = ['Lost', 'Found'];
const VALID_CATEGORIES = [
  'Electronics',
  'ID Card',
  'Books',
  'Bags',
  'Accessories',
  'Other',
];
const VALID_STATUSES = ['Open', 'Claimed', 'Returned'];

const itemSchema = new mongoose.Schema(
  {
    itemName: {
      type: String,
      required: [true, 'Item name is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
    },
    reportType: {
      type: String,
      required: [true, 'Report type is required'],
      enum: {
        values: VALID_REPORT_TYPES,
        message: 'Report type must be either Lost or Found',
      },
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: VALID_CATEGORIES,
        message:
          'Category must be Electronics, ID Card, Books, Bags, Accessories, or Other',
      },
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    reportDate: {
      type: Date,
      required: [true, 'Report date is required'],
    },
    studentName: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
    },
    rollNumber: {
      type: String,
      required: [true, 'Roll number is required'],
      trim: true,
    },
    contactEmail: {
      type: String,
      required: [true, 'Contact email is required'],
      trim: true,
      lowercase: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        'Please provide a valid contact email address',
      ],
    },
    status: {
      type: String,
      enum: {
        values: VALID_STATUSES,
        message: 'Status must be Open, Claimed, or Returned',
      },
      default: 'Open',
    },
  },
  {
    timestamps: true,
    collection: 'items',
  }
);

module.exports = mongoose.model('Item', itemSchema);
