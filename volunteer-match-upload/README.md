# Volunteer Match Board Tech Exercise

This is a partially running tech exercise prototype for the Volunteer Match Board project.

## Current Status

The application currently includes:

- React.js frontend
- Node/Express backend
- Hard-coded volunteer opportunity data
- Frontend fetching opportunity data from a backend API endpoint

## Future Integrations

The full project stack is planned to include:

- PostgreSQL for persistent data storage
- Google Maps API for location-based opportunity discovery

## How to Run

### Start the backend

```bash
cd server
npm install
npm start

The backend runs at:

http://localhost:5000

API endpoint:

http://localhost:5000/api/opportunities
Start the frontend
cd client
npm install
npm run dev

The frontend usually runs at:

http://localhost:5173
