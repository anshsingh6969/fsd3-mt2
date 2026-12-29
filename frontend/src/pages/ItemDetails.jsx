import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import { deleteItem, getItemById, updateItem } from '../services/item.service';

const STATUS_OPTIONS = ['Open', 'Claimed', 'Returned'];

function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('Open');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const loadItem = async () => {
      try {
        setLoading(true);
        setError('');
        const data = await getItemById(id);
        setItem(data);
        setSelectedStatus(data.status || 'Open');
      } catch (err) {
        setError(err.message || 'Unable to load item details.');
      } finally {
        setLoading(false);
      }
    };

    loadItem();
  }, [id]);

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      setError('');
      setSuccessMessage('');
      const response = await updateItem(id, { status: selectedStatus });
      setItem(response.item);
      setSuccessMessage(`Item status updated to "${selectedStatus}".`);
    } catch (err) {
      setError(err.message || 'Failed to update item status.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!item) return;
    const confirmed = window.confirm(
      `Are you sure you want to delete "${item.itemName}"?`
    );
    if (!confirmed) return;

    try {
      setError('');
      await deleteItem(id);
      navigate('/browse');
    } catch (err) {
      setError(err.message || 'Failed to delete item report.');
    }
  };

  const formatDate = (dateValue) => {
    if (!dateValue) return 'N/A';
    return new Date(dateValue).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <section className="page">
        <div className="card loading-state">Loading item details...</div>
      </section>
    );
  }

  if (error && !item) {
    return (
      <section className="page">
        <div className="card error-state">
          <h2>Item Unavailable</h2>
          <p>{error}</p>
          <Link to="/browse" className="btn btn-primary">
            Back to Browse Items
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <Link to="/browse" className="text-link">
            &larr; Back to Browse Items
          </Link>
          <h1 className="details-heading">{item.itemName}</h1>
        </div>
        <div className="details-badges">
          <span
            className={`type-pill ${
              item.reportType === 'Lost' ? 'type-lost' : 'type-found'
            }`}
          >
            {item.reportType}
          </span>
          <StatusBadge status={item.status} />
        </div>
      </div>

      {successMessage && (
        <div className="alert alert-success">{successMessage}</div>
      )}
      {error && <div className="alert alert-error">{error}</div>}

      <div className="details-layout">
        <div className="card details-card">
          <h2>Item &amp; Reporter Information</h2>
          <p className="details-description">{item.description}</p>

          <dl className="details-grid">
            <div>
              <dt>Category</dt>
              <dd>{item.category}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{item.location}</dd>
            </div>
            <div>
              <dt>Report Date</dt>
              <dd>{formatDate(item.reportDate)}</dd>
            </div>
            <div>
              <dt>Current Status</dt>
              <dd>
                <StatusBadge status={item.status} />
              </dd>
            </div>
            <div>
              <dt>Student Name</dt>
              <dd>{item.studentName}</dd>
            </div>
            <div>
              <dt>Roll Number</dt>
              <dd>{item.rollNumber}</dd>
            </div>
            <div>
              <dt>Contact Email</dt>
              <dd>
                <a href={`mailto:${item.contactEmail}`} className="text-link">
                  {item.contactEmail}
                </a>
              </dd>
            </div>
            <div>
              <dt>Submitted On</dt>
              <dd>{formatDate(item.createdAt)}</dd>
            </div>
          </dl>
        </div>

        <div className="card status-panel">
          <h2>Manage Report Status</h2>
          <p className="muted-text">
            Update the status when the item is claimed or returned to its owner.
          </p>

          <form onSubmit={handleStatusUpdate} className="status-form">
            <div className="form-group">
              <label htmlFor="status-select">Status</label>
              <select
                id="status-select"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                {STATUS_OPTIONS.map((statusOption) => (
                  <option key={statusOption} value={statusOption}>
                    {statusOption}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-full"
              disabled={saving}
            >
              {saving ? 'Updating Status...' : 'Update Status'}
            </button>
          </form>

          <hr className="divider" />

          <button
            type="button"
            className="btn btn-danger btn-full"
            onClick={handleDelete}
          >
            Delete Report
          </button>
        </div>
      </div>
    </section>
  );
}

export default ItemDetails;
