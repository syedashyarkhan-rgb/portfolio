# Full Stack Portfolio Website

A complete full-stack personal portfolio website built to showcase my skills, projects, education, experience, services, and professional information.

The website includes a React.js frontend and a Node.js/Express.js backend with MongoDB database integration and secure authentication.

## Features

- Responsive and modern portfolio design
- Home page
- About section
- Education section
- Experience section
- Services section
- Portfolio/Projects section
- Contact section
- User Registration
- User Login
- JWT Authentication
- Protected APIs
- Admin Authentication
- Admin-only APIs
- Password Hashing with bcrypt
- MongoDB Database
- Mongoose
- CRUD Operations
- GET APIs
- POST APIs
- PUT APIs
- DELETE APIs
- Dynamic data management
- Secure backend API structure
- Contact form
- Responsive design for different screen sizes

## Pages

- Home
- About
- Education
- Experience
- Services
- Portfolio
- Contact
- Login
- Register
- User Dashboard
- Admin Dashboard

## API Features

The backend provides REST APIs for managing portfolio data.

### HTTP Methods

- GET – Fetch data
- POST – Create new data
- PUT – Update existing data
- DELETE – Delete data

### Portfolio APIs

APIs are used for managing:

- About
- Education
- Experience
- Services
- Portfolio/Projects
- Contact information
- User accounts

## Authentication & Security

The project includes authentication and security features such as:

- User Registration
- User Login
- JWT Token Authentication
- Protected Routes
- Verify Token Middleware
- Admin Authorization
- Admin-only Protected APIs
- Password Hashing using bcrypt
- Environment Variables for sensitive information

JWT is used to authenticate users and protect private APIs.

Admin authorization ensures that only authorized administrators can access admin-specific operations.

## Technologies Used

### Frontend

- React.js
- JavaScript
- HTML5
- CSS3
- Bootstrap
- Axios
- React Router

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- dotenv
- CORS
- Express File Upload

## Database

MongoDB is used as the database with Mongoose for schema and data management.

The application stores and manages portfolio content and user account information through the backend APIs.

## Project Structure

```text
portfolio/
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── backend/
    ├── app.js
    ├── middleware/
    │   ├── verifyToken.js
    │   └── isAdmin.js
    ├── bin/
    ├── public/
    ├── package.json
    └── .env
