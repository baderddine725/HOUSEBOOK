# 🏠 Housebook

A modern full-stack web application for property rental management, booking, and user reviews.

##  Overview

Housebook is a comprehensive platform that connects property owners with tenants. It enables users to:
- Browse and filter available properties
- Manage bookings and reservations
- Leave and view property reviews
- Access personalized dashboards for owners and tenants
- Secure authentication and user management

##  Features

### User Management
- User registration and authentication
- Role-based access (Owner/Tenant)
- User profile management
- Secure password handling

### Property Management
- List properties with detailed information
- Property filtering and search
- Advanced filtering options
- Property images and descriptions

### Booking System
- Create and manage bookings
- Real-time booking status tracking
- Booking history and details
- Date availability checking

### Reviews & Ratings
- Leave reviews on properties
- Rate booking experiences
- View property reviews
- Rating aggregation

### Dashboards
- **Owner Dashboard**: Manage properties, view bookings, track reviews
- **Tenant Dashboard**: View bookings, manage reservations, leave reviews

##  Tech Stack

### Frontend
- **Framework**: React.js
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **HTTP Client**: Axios
- **Build Tool**: Create React App

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **File Upload**: Multer
- **Validation**: Express Validator
- **Password Hashing**: bcryptjs

##  Project Structure

```
housebook/
├── backend/                    # Node.js/Express API
│   ├── src/
│   │   ├── app.js             # Express app setup
│   │   ├── config/            # Configuration files
│   │   ├── controllers/       # Route controllers
│   │   ├── middleware/        # Custom middleware
│   │   ├── models/            # MongoDB models
│   │   └── routes/            # API routes
│   ├── server.js              # Server entry point
│   └── package.json
│
├── frontend/                   # React application
│   ├── src/
│   │   ├── components/        # Reusable React components
│   │   ├── pages/             # Page components
│   │   ├── services/          # API service calls
│   │   ├── context/           # React Context for state
│   │   ├── hooks/             # Custom React hooks
│   │   ├── utils/             # Utility functions
│   │   ├── App.js             # Main App component
│   │   └── index.js           # React entry point
│   ├── public/                # Static assets
│   └── package.json
│
└── README.md
```

##  Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/housebook
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

4. Start the backend server:
```bash
npm start
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory:
```env
REACT_APP_API_URL=http://localhost:5000
```

4. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/:id` - Get user by ID

### Properties
- `GET /api/properties` - Get all properties
- `GET /api/properties/:id` - Get property details
- `POST /api/properties` - Create new property
- `PUT /api/properties/:id` - Update property
- `DELETE /api/properties/:id` - Delete property

### Listings
- `GET /api/listings` - Get all listings
- `GET /api/listings/:id` - Get listing details
- `POST /api/listings` - Create listing
- `PUT /api/listings/:id` - Update listing

### Bookings
- `GET /api/bookings` - Get user bookings
- `GET /api/bookings/:id` - Get booking details
- `POST /api/bookings` - Create booking
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Cancel booking

### Reviews
- `GET /api/reviews` - Get all reviews
- `GET /api/reviews/:propertyId` - Get property reviews
- `POST /api/reviews` - Create review
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review

##  Authentication

The application uses JWT (JSON Web Tokens) for authentication. After login, the token is stored in localStorage and sent with each API request in the Authorization header:

```
Authorization: Bearer <token>
```

##  Usage

### For Owners
1. Register as a new user
2. Navigate to the Owner Dashboard
3. Create and list properties
4. Manage bookings from tenants
5. View reviews on your properties

### For Tenants
1. Register as a new user
2. Browse and filter properties
3. Book properties by selecting dates
4. View your bookings in the Tenant Dashboard
5. Leave reviews after your stay

##  Dependencies

### Backend
- express
- mongodb & mongoose
- jsonwebtoken
- bcryptjs
- multer
- express-validator
- cors
- dotenv

### Frontend
- react
- react-router-dom
- axios
- tailwindcss

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB service is running
- Check connection string in `.env`
- Verify MongoDB URI is correct

### CORS Issues
- Verify backend CORS configuration
- Ensure frontend URL matches allowed origins

### Port Already in Use
- Change the PORT in `.env`
- Kill process using the port: `lsof -ti:5000 | xargs kill -9` (Linux/Mac) or `netstat -ano | findstr :5000` (Windows)

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

##  Support

For support, please open an issue on GitHub or contact the development team.

##  Acknowledgments

- React.js for the frontend framework
- Express.js for the backend framework
- MongoDB for the database
- Tailwind CSS for styling

---

**Happy Housebook-ing! 🎉**
