# Full-Stack Task Manager

A modern, full-stack task management application built with React.js frontend and Node.js/Express backend, featuring JWT authentication and complete CRUD operations.

## 🚀 Features

### Authentication
- User registration and login
- JWT-based authentication
- Secure password hashing with bcrypt
- Protected routes and API endpoints
- Rate limiting for security

### Task Management
- Create, read, update, and delete tasks
- Task status management (Pending, In Progress, Done)
- Filter tasks by status
- Real-time task updates
- Responsive design

### Security Features
- JWT token authentication
- Password hashing with bcrypt
- CORS protection
- Helmet security middleware
- Rate limiting
- Input validation and sanitization

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **SQLite** - Database (in-memory for development)
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security middleware
- **express-rate-limit** - Rate limiting
- **express-validator** - Input validation

### Frontend
- **React.js** - UI framework
- **TypeScript** - Type safety
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling

## 📁 Project Structure

```
project/
├── backend/
│   ├── server.js              # Main server file
│   ├── routes/
│   │   ├── auth.js            # Authentication routes
│   │   └── tasks.js           # Task management routes
│   ├── models/
│   │   ├── User.js            # User model
│   │   └── Task.js            # Task model
│   ├── utils/
│   │   └── auth.js            # JWT utilities
│   ├── package.json
│   └── .env                   # Environment variables
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskList.tsx   # Task list component
│   │   │   ├── TaskForm.tsx   # Task form component
│   │   │   └── PrivateRoute.tsx # Protected route component
│   │   ├── pages/
│   │   │   ├── Login.tsx      # Login page
│   │   │   ├── Register.tsx   # Registration page
│   │   │   └── Tasks.tsx      # Tasks page
│   │   ├── services/
│   │   │   └── api.ts         # API service layer
│   │   ├── App.tsx            # Main app component
│   │   └── index.tsx          # Entry point
│   ├── package.json
│   └── public/
└── README.md
```

## 🚦 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd project
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd backend
   npm start
   ```
   The backend will run on `http://localhost:12000`

2. **Start the frontend development server**
   ```bash
   cd frontend
   npm start
   ```
   The frontend will run on `http://localhost:3000`

### Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=12000
JWT_SECRET=your-super-secret-jwt-key-here
NODE_ENV=development
```

## 📚 API Documentation

### Authentication Endpoints

#### Register User
- **POST** `/api/auth/register`
- **Body**: `{ "username": "string", "email": "string", "password": "string" }`
- **Response**: `{ "message": "string", "token": "string", "user": {...} }`

#### Login User
- **POST** `/api/auth/login`
- **Body**: `{ "email": "string", "password": "string" }`
- **Response**: `{ "message": "string", "token": "string", "user": {...} }`

### Task Endpoints (Protected)

#### Get All Tasks
- **GET** `/api/tasks`
- **Headers**: `Authorization: Bearer <token>`
- **Response**: `[{ "id": 1, "title": "string", "description": "string", "status": "pending|in-progress|done", "createdAt": "date", "updatedAt": "date" }]`

#### Create Task
- **POST** `/api/tasks`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: `{ "title": "string", "description": "string", "status": "pending|in-progress|done" }`

#### Get Task by ID
- **GET** `/api/tasks/:id`
- **Headers**: `Authorization: Bearer <token>`

#### Update Task
- **PUT** `/api/tasks/:id`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: `{ "title": "string", "description": "string", "status": "pending|in-progress|done" }`

#### Delete Task
- **DELETE** `/api/tasks/:id`
- **Headers**: `Authorization: Bearer <token>`

## 🎯 Usage

1. **Register** a new account or **login** with existing credentials
2. **Create tasks** using the "Create New Task" button
3. **Filter tasks** by status using the dropdown filter
4. **Update task status** by clicking the status dropdown on each task
5. **Edit tasks** using the edit button (✏️)
6. **Delete tasks** using the delete button (🗑️)
7. **Logout** when finished

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: Passwords are hashed using bcrypt
- **Rate Limiting**: API endpoints are rate-limited to prevent abuse
- **CORS Protection**: Configured for secure cross-origin requests
- **Input Validation**: All inputs are validated and sanitized
- **Helmet Middleware**: Additional security headers

## 🧪 Testing

The application has been thoroughly tested including:
- User registration and authentication flow
- Task CRUD operations
- Status filtering and updates
- Frontend-backend integration
- Security middleware functionality

## 🚀 Deployment

### Backend Deployment
1. Set environment variables in production
2. Use a production database (PostgreSQL, MySQL, etc.)
3. Configure CORS for production domain
4. Use HTTPS in production

### Frontend Deployment
1. Build the production bundle: `npm run build`
2. Deploy the `build` folder to your hosting service
3. Configure API base URL for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

Built with ❤️ using modern web technologies.

---

**Note**: This application uses an in-memory SQLite database for development. For production use, configure a persistent database solution.