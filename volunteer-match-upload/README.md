# Volunteer Match Board Tech Exercise

This is a functioning React and Node/Express prototype for the Volunteer Match Board project. The app allows users to view, add, edit, and delete volunteer opportunities. Opportunity data is stored in a SQLite database through the backend API.

## Current Status

The application currently includes:

* React.js frontend
* Node/Express backend
* SQLite database for persistent data storage
* API routes for reading, creating, updating, and deleting volunteer opportunity data
* Frontend form for adding new opportunities
* Edit and delete functionality for existing opportunities

## Features

Users can:

* View available volunteer opportunities
* Add a new volunteer opportunity
* Edit an existing volunteer opportunity
* Delete an existing volunteer opportunity
* Refresh the page and keep saved changes because the data is stored in a database

## Database

The backend uses SQLite for data storage.

The database file is created automatically when the backend server starts:

```text
server/volunteer.db
```

If the database is empty, the server seeds it with starter volunteer opportunity data.

## API Endpoints

```text
GET    /api/opportunities
GET    /api/opportunities/:id
POST   /api/opportunities
PUT    /api/opportunities/:id
DELETE /api/opportunities/:id
```

## How to Run

### Start the backend

From the project root:

```bash
cd server
npm install
npm start
```

The backend runs at:

```text
http://localhost:5000
```

The main API endpoint is:

```text
http://localhost:5000/api/opportunities
```

### Start the frontend

Open a second terminal from the project root:

```bash
cd client
npm install
npm run dev
```

The frontend usually runs at:

```text
http://localhost:5173
```

## Tech Stack

* React.js
* Vite
* Node.js
* Express
* SQLite

## Notes

This version was built for Tech Exercise Part 3. The main goal was to create an application capable of reading and modifying data stored in a database.
