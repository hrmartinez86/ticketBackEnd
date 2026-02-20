# Ticket Management Backend

This is a backend project for managing tickets using Express and Sequelize with a MySQL database. The application allows users to create, manage, and comment on tickets.

## Table of Contents

- [Installation](#installation)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Models](#models)
- [Middleware](#middleware)
- [Environment Variables](#environment-variables)
- [Contributing](#contributing)
- [License](#license)

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd ticket-management-backend
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Set up the database:
   - Create a MySQL database for the project.
   - Update the `.env` file with your database credentials.

## Usage

To start the server, run:
```
npm start
```

The server will listen on the specified port (default is 3000).

## API Endpoints

- **Tickets**
  - `POST /tickets` - Create a new ticket
  - `GET /tickets` - Retrieve all tickets
  - `GET /tickets/:id` - Retrieve a specific ticket
  - `PUT /tickets/:id` - Update a specific ticket
  - `DELETE /tickets/:id` - Delete a specific ticket

- **Users**
  - `POST /users/register` - Register a new user
  - `POST /users/login` - User login
  - `GET /users/profile` - Retrieve user profile

- **Comments**
  - `POST /tickets/:ticketId/comments` - Add a comment to a ticket
  - `GET /tickets/:ticketId/comments` - Retrieve comments for a ticket
  - `DELETE /comments/:id` - Delete a specific comment

## Models

- **Ticket**: Represents a ticket with properties like title, description, and status.
- **User**: Represents a user with properties like username, email, and password.
- **Comment**: Represents a comment with properties like content, ticketId, and userId.

## Middleware

- **Auth**: Middleware for authenticating users.
- **Error Handler**: Middleware for handling errors.
- **Validation**: Middleware for validating request data.

## Environment Variables

The project requires the following environment variables (see `.env.example` for a template):

- `DB_HOST`
- `DB_USER`
- `DB_PASSWORD`
- `DB_NAME`
- `JWT_SECRET`

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.

## License

This project is licensed under the MIT License.