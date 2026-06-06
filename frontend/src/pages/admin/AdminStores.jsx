import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import SortableTable from '../../components/SortableTable';
import StarRating from '../../components/StarRating';
import './Admin.css';

const AdminStores = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ name: '', email: '', address: '' });
  const [applied, setApplied] = useState({});
  const [sort, setSort] = useState({ field: 'name', order: 'asc' });

  const fetchStores = (f = applied, s = sort) => {
    setLoading(true);
    api.get('/admin/stores', { params: { ...f, sort: s.field, order: s.order } })
      .then(res => setStores(res.data))
      .catch(() => setStores([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchStores(); }, []);

  const handleSort = (field, order) => {
    const newSort = { field, order };
    setSort(newSort);
    fetchStores(applied, newSort);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setApplied(filters);
    fetchStores(filters, sort);
  };

  const handleClear = () => {
    const empty = { name: '', email: '', address: '' };
    setFilters(empty);
    setApplied(empty);
    fetchStores(empty, sort);
  };

  const columns = [
    { key: 'name', label: 'Store Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'address', label: 'Address', sortable: true },
    { key: 'owner_name', label: 'Owner' },
    {
      key: 'avg_rating', label: 'Rating', sortable: true,
      render: (val) => <StarRating value={parseFloat(val)} readOnly size="sm" />,
    },
    {
      key: 'total_ratings', label: 'Reviews',
      render: (val) => <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{val}</span>,
    },
  ];

  return (
    <div className="admin-page">
      <div className="page-header">
        <div>
          <h1 className="page-title-h">Stores</h1>
          <p className="page-subtitle">Manage all registered stores</p>
        </div>
        <Link to="/admin/stores/add" className="btn-primary">➕ Add Store</Link>
      </div>

      <form className="filter-bar" onSubmit={handleSearch}>
        <input
          placeholder="Filter by name…"
          value={filters.name}
          onChange={e => setFilters(p => ({ ...p, name: e.target.value }))}
        />
        <input
          placeholder="Filter by email…"
          value={filters.email}
          onChange={e => setFilters(p => ({ ...p, email: e.target.value }))}
        />
        <input
          placeholder="Filter by address…"
          value={filters.address}
          onChange={e => setFilters(p => ({ ...p, address: e.target.value }))}
        />
        <button type="submit" className="filter-btn">🔍 Search</button>
        <button type="button" className="clear-btn" onClick={handleClear}>Clear</button>
      </form>

      <div className="table-section">
        <div className="table-header">
          <h3>All Stores</h3>
          <span className="record-count">{stores.length} record{stores.length !== 1 ? 's' : ''}</span>
        </div>
        {loading ? (
          <div className="admin-loading">Loading…</div>
        ) : (
          <SortableTable
            columns={columns}
            data={stores}
            sortField={sort.field}
            sortOrder={sort.order}
            onSort={handleSort}
            emptyMessage="No stores found matching your filters."
          />
        )}
      </div>
    </div>
  );
};

export default AdminStores;
