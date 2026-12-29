import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ItemList from '../components/ItemList';
import { deleteItem, getAllItems } from '../services/item.service';

const CATEGORIES = [
  'All',
  'Electronics',
  'ID Card',
  'Books',
  'Bags',
  'Accessories',
  'Other',
];

function BrowseItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [reportType, setReportType] = useState('All');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const fetchItems = async (filters = { search, reportType, category }) => {
    try {
      setLoading(true);
      setError('');
      const data = await getAllItems(filters);
      setItems(data);
    } catch (err) {
      setError(err.message || 'Failed to load item reports.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchItems({ search, reportType, category });
    }, 200);
    return () => clearTimeout(timer);
  }, [search, reportType, category]);

  const handleDelete = async (id, itemName) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the report for "${itemName}"?`
    );
    if (!confirmed) return;

    try {
      setError('');
      await deleteItem(id);
      setFeedback(`Deleted "${itemName}" successfully.`);
      setItems((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message || 'Failed to delete item report.');
    }
  };

  const handleResetFilters = () => {
    setSearch('');
    setReportType('All');
    setCategory('All');
  };

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Browse Item Reports</h1>
          <p className="page-subtitle">
            Search and filter lost or found items reported by campus students.
          </p>
        </div>
        <Link to="/report" className="btn btn-primary">
          + Report Item
        </Link>
      </div>

      <div className="card filter-bar">
        <div className="filter-group filter-search">
          <label htmlFor="search-input">Search by Item Name</label>
          <input
            id="search-input"
            type="text"
            placeholder="Search e.g. Calculator, ID Card, Bottle..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="type-filter">Report Type</label>
          <select
            id="type-filter"
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
          >
            <option value="All">All Types</option>
            <option value="Lost">Lost</option>
            <option value="Found">Found</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="category-filter">Category</label>
          <select
            id="category-filter"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'All' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-reset">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleResetFilters}
          >
            Reset
          </button>
        </div>
      </div>

      {feedback && <div className="alert alert-success">{feedback}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div className="card loading-state">Loading item reports...</div>
      ) : (
        <ItemList items={items} onDelete={handleDelete} />
      )}
    </section>
  );
}

export default BrowseItems;
