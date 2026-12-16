# KnowledgeHub — Q&A Platform API

KnowledgeHub is a RESTful Question and Answer Platform API inspired by platforms such as Stack Overflow. It allows users to ask questions, share answers, comment, vote, and interact with other users through a structured API.

The platform includes authentication, role-based access control, resource ownership, data validation, and API documentation.

## To explore the Deployed Version: [https://knowledgehub-api-8wb7.onrender.com/](https://knowledgehub-api-8wb7.onrender.com/)

## Features

### 1. Authentication and Authorization
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Role-based access control (USER and ADMIN).
- Protected API endpoints.

### 2. Question Management
- Create, retrieve, update, and delete questions.
- Retrieve questions by ID.
- Search questions by title or content.
- Pagination and sorting.
- Filter unanswered questions.
- Attach tags to questions.

### 3. Answer Management
- Create, retrieve, update, and delete answers.
- Accept an answer as the solution to a question.
- Only question owners can accept answers.
- Users can modify or delete their own answers.

### 4. Comments
- Add comments to questions and answers.
- Retrieve comments.
- Update and delete personal comments.
- Ownership verification.

### 5. Voting System
- Upvote and downvote questions and answers.
- Change an existing vote.
- Remove a vote by voting again with the same type.
- Retrieve vote counts and scores.
- Prevent duplicate votes.

### 6. Tag Management
- Create tags (ADMIN only).
- Retrieve available tags.
- Attach tags to questions.
- Retrieve questions associated with a tag.

### 7. User Profiles
- Retrieve public user profiles.
- View questions created by a user.
- View answers submitted by a user.

### 8. Security and Validation
- Helmet security headers.
- CORS configuration.
- Request rate limiting.
- Authentication rate limiting.
- Zod request validation.
- Centralized error handling.
- Resource ownership checks.

### 9. API Documentation
Interactive API documentation is available through Swagger UI.

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| PostgreSQL | Relational database |
| Prisma ORM | Database access and management |
| JavaScript (ES Modules) | Programming language |
| JWT | Authentication |
| bcrypt | Password hashing |
| Zod | Request validation |
| Helmet | Security headers |
| CORS | Cross-origin resource sharing |
| Express Rate Limit | Request rate limiting |
| Swagger | API documentation |

## Project Structure

```text
knowledgehub/
│
├── src/
│   ├── config/
│   │   ├── prisma.js
│   │   └── swagger.js
│   │
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   └── validators/
│
├── prisma/
│   └── schema.prisma
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Orniya/Nexus-Final-Project-Knowledge-Hub.git
```

### 2. Navigate to the Project

```bash
cd Nexus-Final-Project-Knowledge-Hub
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory.

Add the following variables:

```env
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/knowledgehub?schema=public"

JWT_SECRET="your_secure_secret_key"

CLIENT_URL="http://localhost:3000"

PORT=5000
```

Replace the database username, password, and port with your local PostgreSQL configuration.

Generate a secure JWT secret. Never publish your actual `.env` file or commit it to GitHub.

### 5. Create the Database

Create a PostgreSQL database named:

```text
knowledgehub
```

### 6. Run Database Migrations

```bash
npx prisma migrate dev
```

### 7. Start the Development Server

```bash
npm run dev
```

The API will run at:

```text
http://localhost:5000
```

## API Documentation

Swagger UI provides interactive documentation for the available API endpoints.

After starting the server, visit:

```text
http://localhost:5000/api-docs
```

You can explore endpoints, provide JWT authentication tokens, submit requests, and inspect responses directly through Swagger.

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

Common HTTP status codes:

| Status Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid request or validation failure |
| 401 | Authentication required |
| 403 | Insufficient permissions |
| 404 | Resource not found |
| 409 | Resource conflict |
| 429 | Too many requests |
| 500 | Internal server error |

