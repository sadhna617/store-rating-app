import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import SortableTable from '../../components/SortableTable';
import './Admin.css';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ name: '', email: '', address: '', role: '' });
  const [applied, setApplied] = useState({});
  const [sort, setSort] = useState({ field: 'name', order: 'asc' });

  const fetchUsers = (f = applied, s = sort) => {
    setLoading(true);
    const params = { ...f, sort: s.field, order: s.order };
    api.get('/admin/users', { params })
      .then(res => setUsers(res.data))
      .catch(() => setUsers([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleSort = (field, order) => {
    const newSort = { field, order };
    setSort(newSort);
    fetchUsers(applied, newSort);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setApplied(filters);
    fetchUsers(filters, sort);
  };

  const handleClear = () => {
    const empty = { name: '', email: '', address: '', role: '' };
    setFilters(empty);
    setApplied(empty);
    fetchUsers(empty, sort);
  };

  const columns = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'address', label: 'Address', sortable: true },
    {
      key: 'role', label: 'Role', sortable: true,
      render: (val) => (
        <span className={`badge badge-${val === 'store_owner' ? 'owner' : val}`}>
          {val === 'store_owner' ? 'Store Owner' : val}
        </span>
      ),
    },
    {
      key: 'id', label: 'Actions',
      render: (_, row) => (
        <Link to={`/admin/users/${row.id}`} style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.8rem' }}>
          View
        </Link>
      ),
    },
  ];

  return (
    <div className="admin-page">
      <div className="page-header">
        <div>
          <h1 className="page-title-h">Users</h1>
          <p className="page-subtitle">Manage all registered users</p>
        </div>
        <Link to="/admin/users/add" className="btn-primary">➕ Add User</Link>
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
        <select
          value={filters.role}
          onChange={e => setFilters(p => ({ ...p, role: e.target.value }))}
        >
          <option value="">All Roles</option>
          <option value="user">User</option>
          <option value="store_owner">Store Owner</option>
          <option value="admin">Admin</option>
        </select>
        <button type="submit" className="filter-btn">🔍 Search</button>
        <button type="button" className="clear-btn" onClick={handleClear}>Clear</button>
      </form>

      <div className="table-section">
        <div className="table-header">
          <h3>All Users</h3>
          <span className="record-count">{users.length} record{users.length !== 1 ? 's' : ''}</span>
        </div>
        {loading ? (
          <div className="admin-loading">Loading…</div>
        ) : (
          <SortableTable
            columns={columns}
            data={users}
            sortField={sort.field}
            sortOrder={sort.order}
            onSort={handleSort}
            emptyMessage="No users found matching your filters."
          />
        )}
      </div>
    </div>
  );
};

export default AdminUsers;
