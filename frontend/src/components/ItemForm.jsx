import { useState } from 'react';

const CATEGORIES = [
  'Electronics',
  'ID Card',
  'Books',
  'Bags',
  'Accessories',
  'Other',
];

const INITIAL_FORM = {
  itemName: '',
  description: '',
  reportType: 'Lost',
  category: 'Electronics',
  location: '',
  reportDate: new Date().toISOString().split('T')[0],
  studentName: '',
  rollNumber: '',
  contactEmail: '',
};

function ItemForm({ onSubmit, isSubmitting, serverError }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!formData.itemName.trim()) newErrors.itemName = 'Item name is required.';
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required.';
    }
    if (!['Lost', 'Found'].includes(formData.reportType)) {
      newErrors.reportType = 'Please select Lost or Found.';
    }
    if (!CATEGORIES.includes(formData.category)) {
      newErrors.category = 'Please select a valid category.';
    }
    if (!formData.location.trim()) newErrors.location = 'Location is required.';
    if (!formData.reportDate) {
      newErrors.reportDate = 'Report date is required.';
    }
    if (!formData.studentName.trim()) {
      newErrors.studentName = 'Student name is required.';
    }
    if (!formData.rollNumber.trim()) {
      newErrors.rollNumber = 'Roll number is required.';
    }
    if (!formData.contactEmail.trim()) {
      newErrors.contactEmail = 'Contact email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contactEmail.trim())) {
      newErrors.contactEmail = 'Please enter a valid email address.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...formData,
      itemName: formData.itemName.trim(),
      description: formData.description.trim(),
      location: formData.location.trim(),
      studentName: formData.studentName.trim(),
      rollNumber: formData.rollNumber.trim(),
      contactEmail: formData.contactEmail.trim(),
    });
  };

  return (
    <form className="card item-form" onSubmit={handleSubmit} noValidate>
      {serverError && <div className="alert alert-error">{serverError}</div>}

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="itemName">Item Name *</label>
          <input
            id="itemName"
            name="itemName"
            type="text"
            placeholder="e.g., Black Dell Laptop Charger"
            value={formData.itemName}
            onChange={handleChange}
          />
          {errors.itemName && <span className="field-error">{errors.itemName}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="reportType">Report Type *</label>
          <select
            id="reportType"
            name="reportType"
            value={formData.reportType}
            onChange={handleChange}
          >
            <option value="Lost">Lost</option>
            <option value="Found">Found</option>
          </select>
          {errors.reportType && (
            <span className="field-error">{errors.reportType}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="category">Category *</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.category && <span className="field-error">{errors.category}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="location">Location *</label>
          <input
            id="location"
            name="location"
            type="text"
            placeholder="e.g., Central Library, 2nd Floor"
            value={formData.location}
            onChange={handleChange}
          />
          {errors.location && <span className="field-error">{errors.location}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="reportDate">Report Date *</label>
          <input
            id="reportDate"
            name="reportDate"
            type="date"
            value={formData.reportDate}
            onChange={handleChange}
          />
          {errors.reportDate && (
            <span className="field-error">{errors.reportDate}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="studentName">Student Name *</label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            placeholder="Enter your full name"
            value={formData.studentName}
            onChange={handleChange}
          />
          {errors.studentName && (
            <span className="field-error">{errors.studentName}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="rollNumber">Roll Number *</label>
          <input
            id="rollNumber"
            name="rollNumber"
            type="text"
            placeholder="e.g., 23CSE104"
            value={formData.rollNumber}
            onChange={handleChange}
          />
          {errors.rollNumber && (
            <span className="field-error">{errors.rollNumber}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="contactEmail">Contact Email *</label>
          <input
            id="contactEmail"
            name="contactEmail"
            type="email"
            placeholder="student@college.edu"
            value={formData.contactEmail}
            onChange={handleChange}
          />
          {errors.contactEmail && (
            <span className="field-error">{errors.contactEmail}</span>
          )}
        </div>
      </div>

      <div className="form-group form-group-full">
        <label htmlFor="description">Description *</label>
        <textarea
          id="description"
          name="description"
          rows="4"
          placeholder="Describe distinguishing marks, color, brand, or where it was last seen..."
          value={formData.description}
          onChange={handleChange}
        />
        {errors.description && (
          <span className="field-error">{errors.description}</span>
        )}
      </div>

      <div className="form-actions">
        <p className="form-note">
          New reports are automatically created with status <strong>Open</strong>.
        </p>
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Submitting Report...' : 'Submit Item Report'}
        </button>
      </div>
    </form>
  );
}

export default ItemForm;
