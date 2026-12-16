# KnowledgeHub — Q&A Platform API

A RESTful Question and Answer Platform API that allows users to ask questions, share answers, interact through comments and votes, and organize discussions using tags.

Built with **Node.js, Express.js, PostgreSQL, and Prisma ORM**, KnowledgeHub provides secure authentication, role-based access control, input validation, and structured API documentation.

---

## Project Information

| Detail | Description |
|---|---|
| Project Name | KnowledgeHub |
| Project Type | RESTful API |
| Backend | Node.js and Express.js |
| Database | PostgreSQL |
| ORM | Prisma |
| Authentication | JWT and bcrypt |
| Validation | Zod |
| API Documentation | Swagger |
| Language | JavaScript (ES Modules) |

---

## Team Members & Task Distribution

The project responsibilities were divided between two students.

### Student A — Orniya

**Assigned Responsibilities:**
- User Authentication
- JWT Authentication
- Password Hashing with bcrypt
- User Management
- User Profiles
- Question Management (CRUD)
- Tag Management
- Zod Input Validation
- Authentication and Authorization Middleware

**Individual Repository:**  
[Student A's Repository](https://github.com/Orniya/Nexus-Final-Project-Knowledge-Hub)

### Student B — Befikir

**Assigned Responsibilities:**
- Answer Management
- Comment Management
- Voting System
- Accepted Answers
- Reputation System
- Nodemailer Integration
- Admin Functionality
- Search
- Pagination

**Individual Repository:**  
[Student B's Repository](PASTE_STUDENT_B_REPOSITORY_LINK_HERE)

### Shared Responsibilities


- Database Design and Prisma Integration
- Error Handling
- Application Security
- Swagger API Documentation
- Git and GitHub Collaboration
- Deployment

---

## Features

### 1. Authentication & Authorization
- User registration and login
- Secure password hashing using bcrypt
- JWT-based authentication
- Role-based access control
- Protected routes

### 2. User Management
- Public user profiles
- View user questions
- View user answers

### 3. Question Management
- Create questions
- Retrieve all questions
- Retrieve a question by ID
- Update and delete questions
- Search questions
- Pagination and sorting

### 4. Answer Management
- Post answers to questions
- Retrieve answers
- Update and delete answers
- Accept an answer as the question owner

### 5. Comments
- Add comments
- Retrieve comments
- Update and delete comments

### 6. Voting System
- Upvote and downvote questions and answers
- Change or remove votes
- Track vote counts

### 7. Tags
- Create and retrieve tags
- Attach tags to questions
- Retrieve questions associated with tags

### 8. API Security & Validation
- Zod request validation
- Centralized error handling
- Helmet security headers
- CORS configuration
- Rate limiting
- JWT verification

---

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| PostgreSQL | Relational database |
| Prisma ORM | Database access and migrations |
| bcrypt | Password hashing |
| JSON Web Token | Authentication |
| Zod | Request validation |
| Helmet | HTTP security headers |
| express-rate-limit | Rate limiting |
| Swagger | API documentation |

---

## Project Structure

```text
knowledgehub/
│
├── prisma/
│   ├── migrations/
│   └── schema.prisma
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   └── validators/
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## API Endpoints

All endpoints use the base URL:

```text
http://localhost:5000/api
```

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Log in |

### Questions

| Method | Endpoint | Description |
|---|---|---|
| POST | `/questions` | Create a question |
| GET | `/questions` | Retrieve all questions |
| GET | `/questions/:id` | Retrieve a question |
| PATCH | `/questions/:id` | Update a question |
| DELETE | `/questions/:id` | Delete a question |
| POST | `/questions/:questionId/tags` | Attach tags |

### Answers

| Method | Endpoint | Description |
|---|---|---|
| POST | `/questions/:questionId/answers` | Create an answer |
| GET | `/questions/:questionId/answers` | Retrieve answers |
| PATCH | `/questions/:questionId/answers/:answerId` | Update an answer |
| DELETE | `/questions/:questionId/answers/:answerId` | Delete an answer |
| PATCH | `/questions/:questionId/answers/:answerId/accept` | Accept an answer |

### Comments

| Method | Endpoint | Description |
|---|---|---|
| POST | `/questions/:questionId/comments` | Comment on a question |
| GET | `/questions/:questionId/comments` | Retrieve question comments |
| POST | `/answers/:answerId/comments` | Comment on an answer |
| GET | `/answers/:answerId/comments` | Retrieve answer comments |
| PATCH | `/comments/:commentId` | Update a comment |
| DELETE | `/comments/:commentId` | Delete a comment |

### Voting

| Method | Endpoint | Description |
|---|---|---|
| POST | `/questions/:questionId/vote` | Vote on a question |
| GET | `/questions/:questionId/votes` | Get question vote counts |
| POST | `/answers/:answerId/vote` | Vote on an answer |
| GET | `/answers/:answerId/votes` | Get answer vote counts |

### Tags

| Method | Endpoint | Description |
|---|---|---|
| POST | `/tags` | Create a tag (ADMIN only) |
| GET | `/tags` | Retrieve all tags |
| GET | `/tags/:tagId/questions` | Retrieve questions by tag |

### Users

| Method | Endpoint | Description |
|---|---|---|
| GET | `/users/:userId` | Retrieve user profile |
| GET | `/users/:userId/questions` | Retrieve user's questions |
| GET | `/users/:userId/answers` | Retrieve user's answers |


## Authentication

Protected endpoints require a JWT access token.

Include the token in the request header:

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
```

In Swagger UI, click **Authorize** and provide your access token.

## Error Handling

The API uses consistent JSON responses.

Example:

```json
{
  "success": false,
  "message": "Question not found."
}
```

---

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- PostgreSQL
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Orniya/Nexus-Final-Team-Project.git
```

### 2. Navigate to the Project

```bash
cd Nexus-Final-Team-Project
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root:

```env
PORT=5000
DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your_secret_key"
CLIENT_URL="http://localhost:3000"
```

Replace the example values with your actual configuration.

### 5. Run Database Migrations

```bash
npx prisma migrate deploy
```

For local development, if you are creating a new migration:

```bash
npx prisma migrate dev
```

### 6. Start the Development Server

```bash
npm run dev
```

The API will be available at:

```text
http://localhost:5000
```

---

## API Documentation

Swagger documentation provides an interactive interface for exploring and testing the API endpoints.

**Swagger UI:**

[KnowledgeHub API Documentation](https://knowledgehub-api-8wb7.onrender.com/api-docs)

---

## Live Deployment

**Base API URL:**

[KnowledgeHub Live API](https://knowledgehub-api-8wb7.onrender.com)

---

## GitHub Repositories

**Team Repository:**  
[KnowledgeHub — Team Project](https://github.com/Orniya/Nexus-Final-Team-Project)

**Individual Repositories:**

- Student A: [Orniya's Repository](https://github.com/Orniya/Nexus-Final-Project-Knowledge-Hub)
- Student B: [Teammate's Repository](PASTE_STUDENT_B_REPOSITORY_LINK_HERE)

---

## Future Improvements

Potential improvements for the platform include:

- Cloudinary integration for image uploads
- Email notifications using Nodemailer
- User reputation and scoring system
- Refresh token management
- Additional administrative features

---
