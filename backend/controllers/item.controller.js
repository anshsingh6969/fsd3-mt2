const mongoose = require('mongoose');
const Item = require('../models/Item');

const createItem = async (req, res) => {
  try {
    const {
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate,
      studentName,
      rollNumber,
      contactEmail,
    } = req.body;

    const newItem = await Item.create({
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate,
      studentName,
      rollNumber,
      contactEmail,
      status: 'Open',
    });

    return res.status(201).json({
      message: 'Item report created successfully',
      item: newItem,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        message: messages[0] || 'Invalid item data',
        errors: messages,
      });
    }

    return res.status(500).json({
      message: 'Server error while creating item report',
      error: error.message,
    });
  }
};

const getAllItems = async (req, res) => {
  try {
    const { search, reportType, category, status } = req.query;
    const filter = {};

    if (search && search.trim()) {
      const escapedSearch = search
        .trim()
        .replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.itemName = { $regex: escapedSearch, $options: 'i' };
    }
    if (reportType && reportType !== 'All') {
      filter.reportType = reportType;
    }
    if (category && category !== 'All') {
      filter.category = category;
    }
    if (status && status !== 'All') {
      filter.status = status;
    }

    const items = await Item.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(items);
  } catch (error) {
    return res.status(500).json({
      message: 'Server error while fetching item reports',
      error: error.message,
    });
  }
};

const getItemById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid item ID format' });
    }

    const item = await Item.findById(id);

    if (!item) {
      return res.status(404).json({ message: 'Item report not found' });
    }

    return res.status(200).json(item);
  } catch (error) {
    return res.status(500).json({
      message: 'Server error while fetching item details',
      error: error.message,
    });
  }
};

const updateItem = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid item ID format' });
    }

    const allowedFields = [
      'itemName',
      'description',
      'reportType',
      'category',
      'location',
      'reportDate',
      'studentName',
      'rollNumber',
      'contactEmail',
      'status',
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: 'No valid fields provided for update' });
    }

    const updatedItem = await Item.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedItem) {
      return res.status(404).json({ message: 'Item report not found' });
    }

    return res.status(200).json({
      message: 'Item report updated successfully',
      item: updatedItem,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        message: messages[0] || 'Invalid update data',
        errors: messages,
      });
    }

    return res.status(500).json({
      message: 'Server error while updating item report',
      error: error.message,
    });
  }
};

const deleteItem = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid item ID format' });
    }

    const deletedItem = await Item.findByIdAndDelete(id);

    if (!deletedItem) {
      return res.status(404).json({ message: 'Item report not found' });
    }

    return res.status(200).json({
      message: 'Item report deleted successfully',
      id: deletedItem._id,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Server error while deleting item report',
      error: error.message,
    });
  }
};

module.exports = {
  createItem,
  getAllItems,
  getItemById,
  updateItem,
  deleteItem,
};
