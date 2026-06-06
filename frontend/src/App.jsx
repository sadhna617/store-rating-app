import { Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Auth Pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminUserDetail from './pages/admin/AdminUserDetail';
import AdminStores from './pages/admin/AdminStores';
import AdminAddUser from './pages/admin/AdminAddUser';
import AdminAddStore from './pages/admin/AdminAddStore';
import AdminRatings from './pages/admin/AdminRatings';

// User Pages
import UserStores from './pages/user/UserStores';

// Owner Pages
import OwnerDashboard from './pages/owner/OwnerDashboard';

// Shared Pages
import ChangePassword from './pages/shared/ChangePassword';
import NotFound from './pages/NotFound';

function App() {
  return (
    <AuthProvider>
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        {/* Public */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Admin */}
        <Route path="/admin" element={<ProtectedRoute role="admin" />}>
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="users/add" element={<AdminAddUser />} />
          <Route path="users/:id" element={<AdminUserDetail />} />
          <Route path="stores" element={<AdminStores />} />
          <Route path="stores/add" element={<AdminAddStore />} />
          <Route path="ratings" element={<AdminRatings />} />
          <Route path="change-password" element={<ChangePassword />} />
        </Route>

        {/* Normal User */}
        <Route path="/user" element={<ProtectedRoute role="user" />}>
          <Route index element={<UserStores />} />
          <Route path="change-password" element={<ChangePassword />} />
        </Route>

        {/* Store Owner */}
        <Route path="/owner" element={<ProtectedRoute role="store_owner" />}>
          <Route index element={<OwnerDashboard />} />
          <Route path="change-password" element={<ChangePassword />} />
        </Route>

        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
