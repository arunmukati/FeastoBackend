# Feasto Backend - Quick Setup Guide

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

Then edit `.env` file with your actual credentials:

```env
# Minimal required configuration for development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/feasto
JWT_SECRET=your_secret_key_change_this
FRONT_END_URL=http://localhost:3000

# Add your service credentials
CLOUDINARY_CLOUD_NAME=your_value
CLOUDINARY_API_KEY=your_value
CLOUDINARY_API_SECRET=your_value

RAZORPAY_KEY_ID=your_value
RAZORPAY_KEY_SECRET=your_value

SENDGRID_API_KEY=your_value
TWILIO_ACCOUNT_SID=your_value
TWILIO_AUTH_TOKEN=your_value
TWILIO_PHONE_NUMBER=your_value
```

### 3. Start MongoDB

Make sure MongoDB is running:

```bash
# For local MongoDB
mongod

# Or use MongoDB Atlas connection string in .env
```

### 4. Run the Application

**Development mode:**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

### 5. Access Swagger Documentation

Once the server is running, open your browser and navigate to:

```
http://localhost:5000/api-docs
```

## Swagger API Documentation Features

✅ Complete API endpoint documentation
✅ Interactive testing interface
✅ Request/response examples
✅ Authentication support (Bearer Token)
✅ Schema definitions for all models
✅ Try it out functionality for each endpoint

## Quick Test

### Test the API is running:

```bash
curl http://localhost:5000
```

Expected response: `Backend is live now`

### Access Swagger UI:

```bash
# Open in browser
http://localhost:5000/api-docs
```

## Available API Routes

- **User Management**: `/v1/api/user/*`
- **Restaurant**: `/api/v1/restro/*`
- **Dishes**: `/v1/api/dish/*`
- **Items/Menu**: `/v1/api/items/*`
- **Orders**: `/v1/api/orders/*`
- **Cart**: `/v1/api/cart/*`
- **Payment**: `/api/payment/*`
- **Delivery Boy**: `/v1/api/deliveryboy/*`
- **Restaurant History**: `/v1/api/restrohistory/*`
- **Search**: `/v1/api/searchitem/*`

## Testing with Swagger UI

1. Navigate to http://localhost:5000/api-docs
2. Click on any endpoint to expand it
3. Click "Try it out" button
4. Fill in the required parameters
5. Click "Execute" to test the endpoint
6. View the response below

### Authentication in Swagger

For protected routes:

1. First, register/login to get a JWT token
2. Click the "Authorize" button at the top
3. Enter your token in the format: `Bearer <your-token>`
4. Click "Authorize" to save
5. Now you can access protected endpoints

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in .env file

### Razorpay/Cloudinary/SendGrid/Twilio Errors
- Add valid credentials to .env file
- These services are needed for full functionality

### Port Already in Use
- Change PORT in .env file
- Or stop the process using port 5000

### Swagger UI Not Loading
- Check server is running
- Verify no errors in terminal
- Clear browser cache
- Try http://localhost:5000/api-docs

## Development Notes

- Hot reload enabled with nodemon
- CORS configured for frontend on FRONT_END_URL
- JSON and URL-encoded body parsing enabled
- Cookie parser middleware active

## Project Structure

```
FeastoBackend-main/
├── app.js                 # Main application file
├── swagger.js             # Swagger configuration
├── package.json           # Dependencies
├── .env                   # Environment variables (create this)
├── .env.example           # Environment template
├── config/                # Configuration files
├── controllers/           # Route controllers
├── middlewares/           # Custom middlewares
├── models/                # MongoDB models
├── routes/                # API routes
├── Services/              # Business logic services
└── docs/                  # API documentation
    └── swagger-annotations.js
```

## Need Help?

- Check SWAGGER_README.md for detailed API documentation
- Review .env.example for all configuration options
- Ensure all dependencies are installed: `npm install`

## Author

Maya Prajapat

## License

ISC
