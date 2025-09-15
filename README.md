# REST6API - Node.js REST API with MongoDB

A simple REST API built with Node.js, Express, and MongoDB Atlas for user management.

## Features

- ✅ CRUD operations for users
- ✅ MongoDB Atlas integration
- ✅ Environment variable configuration
- ✅ Input validation
- ✅ Error handling
- ✅ JSON responses

## API Endpoints

| Method | Endpoint         | Description         |
| ------ | ---------------- | ------------------- |
| GET    | `/api/users`     | Get all users       |
| POST   | `/api/users`     | Create a new user   |
| PUT    | `/api/users/:id` | Update a user by ID |
| DELETE | `/api/users/:id` | Delete a user by ID |

## Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd REST6API
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment Configuration

1. Copy the example environment file:

   ```bash
   cp config/.env.example config/.env
   ```

2. Edit `config/.env` and replace:
   - `YOUR_PASSWORD_HERE` with your actual MongoDB Atlas password
   - `YOUR_DATABASE_NAME` with your preferred database name

### 4. MongoDB Atlas Setup

1. Create a MongoDB Atlas account at [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create a new cluster
3. Create a database user with read/write permissions
4. Whitelist your IP address in Network Access
5. Get your connection string and update the `.env` file

### 5. Run the server

```bash
node server.js
```

The server will start on `http://localhost:3000`

## Testing with Postman

### Create a User (POST)

- **URL**: `http://localhost:3000/api/users`
- **Method**: POST
- **Body** (JSON):

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 30
}
```

### Get All Users (GET)

- **URL**: `http://localhost:3000/api/users`
- **Method**: GET

### Update a User (PUT)

- **URL**: `http://localhost:3000/api/users/USER_ID`
- **Method**: PUT
- **Body** (JSON):

```json
{
  "name": "Updated Name",
  "email": "updated@example.com",
  "age": 35
}
```

### Delete a User (DELETE)

- **URL**: `http://localhost:3000/api/users/USER_ID`
- **Method**: DELETE

## Project Structure

```
REST6API/
├── config/
│   ├── .env                 # Environment variables (not in git)
│   └── .env.example         # Environment template
├── models/
│   └── User.js             # User mongoose model
├── server.js               # Main server file
├── package.json            # Dependencies
├── .gitignore             # Git ignore file
└── README.md              # This file
```

## Security Notes

- The `.env` file is excluded from git to protect sensitive information
- Always use environment variables for sensitive data
- Never commit passwords or API keys to version control

## Deployment

For production deployment:

1. Set up environment variables on your hosting platform
2. Ensure your MongoDB Atlas cluster allows connections from your server's IP
3. Consider using a process manager like PM2 for production

## Dependencies

- **express**: Web framework
- **mongoose**: MongoDB object modeling
- **dotenv**: Environment variable loader
