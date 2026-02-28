# Backend Server for Datayaan Website

This is the backend server built with Express.js, Node.js, and MongoDB for the Datayaan company website.

## Prerequisites

1. Node.js installed
2. MongoDB installed and running locally

## Installation

1. Navigate to the backend directory:
   
```bash
   cd backend
   
```

2. Install dependencies:
   
```
bash
   npm install
   
```

## Running the Server

1. Make sure MongoDB is running locally:
   
```
bash
   mongod
   
```

2. Start the server:
   
```
bash
   npm start
   
```

The server will run on port 5000.

## API Endpoints

### POST /api/contact
Submit a contact form message.

**Request Body:**
```
json
{
  "name": "Your Name",
  "email": "your@email.com",
  "message": "Your message"
}
```

**Response:**
```
json
{
  "message": "Message sent successfully!"
}
```

## Frontend Integration

The frontend is already configured to send contact form data to this backend at `http://localhost:5000/api/contact`.

Make sure to run the frontend on a different port (e.g., 3000 or 5173) and the backend on port 5000.
