# 🌟 Store Rating Web Application

A full-stack web application for rating and managing stores with role-based access control for Administrators, Store Owners, and Normal Users.

## 📋 Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Database Setup](#database-setup)
- [Running the Application](#running-the-application)
- [User Roles & Permissions](#user-roles--permissions)
- [API Endpoints](#api-endpoints)
- [Environment Variables](#environment-variables)
- [Form Validations](#form-validations)
- [Security Features](#security-features)
- [Contributing](#contributing)
- [License](#license)

---

## ✨ Features

### 🔐 Authentication & Authorization
- Single unified login system for all user roles
- JWT-based authentication
- Role-based route protection
- Secure password hashing with bcrypt

### 👥 User Roles

#### **System Administrator**
- View comprehensive dashboard with platform statistics
- Manage users (create, view, filter, sort)
- Manage stores (create, view, filter, sort)
- View detailed user profiles
- See store owner's average ratings
- Sortable and filterable data tables

#### **Normal User**
- Register via signup form
- Browse all registered stores
- View overall store ratings
- Submit and modify personal store ratings (1-5 stars)
- Search/filter stores by name and address
- Update password

#### **Store Owner**
- View personalized dashboard
- See list of all users who rated their store
- View store's average rating
- Monitor rating statistics
- Update password

### 🎨 Frontend Features
- Responsive design for mobile, tablet, and desktop
- Clean and modern UI with smooth animations
- Real-time form validation
- Toast notifications for user feedback
- Interactive star rating component
- Sortable data tables
- Search and filter capabilities

### 🔒 Security Features
- Input sanitization
- SQL injection prevention
- XSS protection
- CORS configuration
- Secure password requirements
- JWT token expiration
- Protected API routes

---

## 🛠 Technology Stack

### Frontend
- **Framework:** React.js 18+
- **Build Tool:** Vite
- **Routing:** React Router DOM v6
- **HTTP Client:** Axios
- **UI Notifications:** React Toastify
- **Styling:** CSS3 (Custom styles with CSS variables)

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcrypt
- **Validation:** express-validator
- **Environment Management:** dotenv

### Database
- **RDBMS:** MySQL
- **Driver:** mysql2 (with Promise support)

---

## 📁 Project Structure

```
store-rating-app/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js              # Database connection
│   │   │   └── schema.sql         # Database schema
│   │   ├── controllers/
│   │   │   ├── authController.js  # Authentication logic
│   │   │   ├── adminController.js # Admin operations
│   │   │   ├── storeController.js # Store operations
│   │   │   └── ownerController.js # Owner operations
│   │   ├── middleware/
│   │   │   ├── auth.js            # Authentication middleware
│   │   │   └── validate.js        # Validation middleware
│   │   ├── routes/
│   │   │   ├── authRoutes.js      # Auth endpoints
│   │   │   ├── adminRoutes.js     # Admin endpoints
│   │   │   ├── storeRoutes.js     # Store endpoints
│   │   │   └── ownerRoutes.js     # Owner endpoints
│   │   └── index.js               # Express app entry
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── SortableTable.jsx
│   │   │   ├── StarRating.jsx
│   │   │   ├── StatCard.jsx
│   │   │   └── FormInput.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   │   ├── LoginPage.jsx
│   │   │   │   └── RegisterPage.jsx
│   │   │   ├── admin/
│   │   │   │   ├── AdminDashboard.jsx
│   │   │   │   ├── AdminUsers.jsx
│   │   │   │   ├── AdminUserDetail.jsx
│   │   │   │   ├── AdminStores.jsx
│   │   │   │   ├── AdminAddUser.jsx
│   │   │   │   └── AdminAddStore.jsx
│   │   │   ├── user/
│   │   │   │   └── UserStores.jsx
│   │   │   ├── owner/
│   │   │   │   └── OwnerDashboard.jsx
│   │   │   ├── shared/
│   │   │   │   └── ChangePassword.jsx
│   │   │   └── NotFound.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   └── package.json
└── README.md
```

---

## 📦 Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MySQL** (v5.7 or higher)

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd store-rating-app
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

---

## 🗄 Database Setup

### 1. Create MySQL Database

```bash
mysql -u root -p
```

```sql
CREATE DATABASE store_rating_db;
```

### 2. Run Schema Script

```bash
mysql -u root -p store_rating_db < backend/src/config/schema.sql
```

**Or** manually execute the SQL commands from `backend/src/config/schema.sql`

The schema creates:
- **users** table (id, name, email, password, address, role)
- **stores** table (id, name, email, address, owner_id)
- **ratings** table (id, store_id, user_id, rating)

### 3. Default Admin Account

The schema automatically creates a default admin account:

- **Email:** `admin@storerating.com`
- **Password:** `Admin@123`

---

## 🚀 Running the Application

### Backend Server

1. Create `.env` file:

```bash
cd backend
cp .env.example .env
```

2. Update `.env` with your MySQL credentials:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=store_rating_db
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=7d
```

3. Start the server:

```bash
npm start
# or for development with auto-reload:
npm run dev
```

Server runs on: **http://localhost:5000**

### Frontend Application

1. Create `.env` file:

```bash
cd frontend
cp .env.example .env
```

2. Update `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

3. Start the development server:

```bash
npm run dev
```

Frontend runs on: **http://localhost:5173**

---

## 👤 User Roles & Permissions

### Administrator (`role: admin`)

**Access:** `/admin/*`

**Capabilities:**
- View dashboard with total users, stores, and ratings
- View all users with filtering and sorting
- View user detail pages
- Create new users with role assignment
- View all stores with filtering and sorting
- Create new stores
- Update own password

### Normal User (`role: user`)

**Access:** `/user/*`

**Capabilities:**
- Register via signup form
- Browse all stores
- Search/filter stores by name and address
- View store ratings and reviews
- Submit rating (1-5 stars) for any store
- Modify own submitted ratings
- Update own password

### Store Owner (`role: store_owner`)

**Access:** `/owner/*`

**Capabilities:**
- View dashboard showing owned store details
- See average rating for owned store
- View list of all users who rated the store
- View individual rating details
- Update own password

---

## 🌐 API Endpoints

### Authentication (`/api/auth`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/register` | Register new user | No |
| POST | `/login` | User login | No |
| PUT | `/change-password` | Change password | Yes |
| GET | `/me` | Get current user | Yes |

### Admin (`/api/admin`)

| Method | Endpoint | Description | Role |
|--------|----------|-------------|------|
| GET | `/dashboard` | Get dashboard stats | Admin |
| GET | `/users` | List all users | Admin |
| GET | `/users/:id` | Get user details | Admin |
| POST | `/users` | Create new user | Admin |
| GET | `/stores` | List all stores | Admin |
| POST | `/stores` | Create new store | Admin |

### Stores (`/api/stores`)

| Method | Endpoint | Description | Role |
|--------|----------|-------------|------|
| GET | `/` | List stores with user ratings | User |
| POST | `/:storeId/rate` | Submit/update rating | User |

### Owner (`/api/owner`)

| Method | Endpoint | Description | Role |
|--------|----------|-------------|------|
| GET | `/dashboard` | Get store dashboard | Store Owner |

---

## 🔧 Environment Variables

### Backend

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `DB_HOST` | MySQL host | `localhost` |
| `DB_PORT` | MySQL port | `3306` |
| `DB_USER` | Database user | `root` |
| `DB_PASSWORD` | Database password | `yourpassword` |
| `DB_NAME` | Database name | `store_rating_db` |
| `JWT_SECRET` | JWT signing secret | `your_secret_key` |
| `JWT_EXPIRES_IN` | Token expiration | `7d` |

### Frontend

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `http://localhost:5000/api` |

---

## ✅ Form Validations

### Name
- **Min:** 20 characters
- **Max:** 60 characters

### Email
- Must be valid email format
- Example: `user@example.com`

### Password
- **Length:** 8–16 characters
- Must contain at least **one uppercase letter** (A-Z)
- Must contain at least **one special character** (!@#$%^&*...)
- Example: `SecurePass@123`

### Address
- **Max:** 400 characters
- Optional in most forms

### Rating
- **Range:** 1–5 (integer)
- Submitted as interactive star rating

---

## 🔐 Security Features

### Password Security
- Hashed using `bcrypt` (10 salt rounds)
- Never stored in plain text
- Strong password requirements enforced

### Authentication
- JWT tokens with expiration
- Tokens stored in localStorage
- Automatic token validation on protected routes
- 401 handling with automatic redirect

### Authorization
- Role-based middleware protection
- Route-level access control
- API endpoint role verification

### Input Validation
- Server-side validation using `express-validator`
- Client-side validation before API calls
- SQL injection prevention via parameterized queries
- XSS protection via input sanitization

### CORS
- Configured for specific frontend origin
- Credentials support enabled

---

## 🧪 Testing the Application

### 1. Test Admin Features

Login with default admin:
- Email: `admin@storerating.com`
- Password: `Admin@123`

**Try:**
- Create a new store owner user
- Create a new normal user
- Create stores and assign them to owners
- View user details
- Filter and sort tables

### 2. Test User Features

Register a new user or login with created user:

**Try:**
- Browse stores
- Filter stores by name/address
- Rate a store (1-5 stars)
- Modify your rating
- Change password

### 3. Test Store Owner Features

Login with a store owner account:

**Try:**
- View store dashboard
- See average rating
- View customer ratings list
- Change password

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

Built with ❤️ for demonstrating full-stack development skills.

---

## 🐛 Known Issues & Future Enhancements

### Planned Features
- Email verification for new users
- Forgot password functionality
- User profile pictures
- Store categories and tags
- Advanced search with multiple filters
- Export data to CSV/PDF
- Rating analytics and charts
- Comment/review text alongside star ratings
- Store image uploads
- Multi-language support

### Current Limitations
- Single store per owner
- No email notifications
- No pagination (all records loaded at once)
- No image uploads

---

## 📞 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Contact the development team

---

## 🙏 Acknowledgments

- React team for the amazing framework
- Express.js community
- MySQL development team
- All open-source contributors

---

**Happy Rating! ⭐**
