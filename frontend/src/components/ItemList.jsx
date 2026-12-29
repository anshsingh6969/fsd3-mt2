import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

function ItemList({ items, onDelete }) {
  const formatDate = (dateValue) => {
    if (!dateValue) return 'N/A';
    return new Date(dateValue).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (!items || items.length === 0) {
    return (
      <div className="card empty-state">
        <h3>No item reports found</h3>
        <p>
          Try adjusting your search or filters, or submit a new lost/found item
          report.
        </p>
        <Link to="/report" className="btn btn-primary">
          Report an Item
        </Link>
      </div>
    );
  }

  return (
    <div className="item-grid">
      {items.map((item) => (
        <article key={item._id} className="card item-card">
          <div className="item-card-header">
            <span
              className={`type-pill ${
                item.reportType === 'Lost' ? 'type-lost' : 'type-found'
              }`}
            >
              {item.reportType}
            </span>
            <StatusBadge status={item.status} />
          </div>

          <h3 className="item-card-title">{item.itemName}</h3>
          <p className="item-card-description">{item.description}</p>

          <dl className="item-meta">
            <div>
              <dt>Category</dt>
              <dd>{item.category}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{item.location}</dd>
            </div>
            <div>
              <dt>Date</dt>
              <dd>{formatDate(item.reportDate)}</dd>
            </div>
          </dl>

          <div className="item-card-actions">
            <Link to={`/items/${item._id}`} className="btn btn-secondary">
              View Details
            </Link>
            <button
              type="button"
              className="btn btn-danger-outline"
              onClick={() => onDelete(item._id, item.itemName)}
            >
              Delete
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default ItemList;
