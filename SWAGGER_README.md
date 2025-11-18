# Feasto API Documentation

Complete Swagger/OpenAPI documentation for the Feasto food delivery backend application.

## 📋 Overview

This API documentation provides comprehensive details about all available endpoints in the Feasto backend system, including:

- User authentication and management
- Restaurant operations
- Menu/Item management
- Order processing
- Shopping cart functionality
- Payment processing (Razorpay integration)
- Delivery boy operations
- Search functionality

## 🚀 Getting Started

### Installation

The Swagger packages have been installed as part of the project:

```bash
npm install
```

### Running the Server

Start the development server:

```bash
npm run dev
```

Or start the production server:

```bash
npm start
```

### Accessing the Documentation

Once the server is running, access the Swagger UI at:

```
http://localhost:5000/api-docs
```

## 📚 API Documentation Structure

### Authentication

The API uses JWT (JSON Web Token) based authentication. There are two authentication methods:

1. **Bearer Token**: Include the JWT token in the Authorization header
   ```
   Authorization: Bearer <your-jwt-token>
   ```

2. **Cookie Authentication**: Token stored in HTTP-only cookies

To authenticate:
1. Register a new user at `/v1/api/user/userCreate`
2. Login at `/v1/api/user/login` to receive a JWT token
3. Use the token in subsequent requests

### User Roles

The system supports three user roles:
- **user**: Regular customers
- **owner**: Restaurant owners
- **admin**: System administrators

### API Endpoints Overview

#### User Management (`/v1/api/user`)
- User registration and login
- Email and mobile OTP verification
- User role management (Admin/Owner only)
- User deletion and updates

#### Restaurant Management (`/api/v1/restro`)
- Create, read, update, delete restaurants
- Search restaurants by name
- Public and owner-specific restaurant listings
- Image upload support (multiple images)

#### Dish Management (`/v1/api/dish`)
- Create, read, update, delete dishes
- Image upload for dishes
- List all available dishes

#### Item/Menu Management (`/v1/api/items`)
- Create items for specific restaurants
- Get items by restaurant
- Update and delete items
- Support for item variations (Small, Medium, Large)

#### Order Management (`/v1/api/orders`)
- Create new orders
- Track order status
- Get orders by user/restaurant
- Order confirmation and cancellation
- Dashboard statistics
- Owner can update order status

#### Cart Management (`/v1/api/cart`)
- Add/update items in cart
- Remove items from cart
- Clear entire cart
- Get user's cart

#### Payment Processing (`/api/payment`)
- Razorpay integration
- Create payment orders
- Verify payments
- Payment history

#### Delivery Boy (`/v1/api/deliveryboy`)
- Profile management
- Image upload support

#### Restaurant History (`/v1/api/restrohistory`)
- Create and manage restaurant history
- Multiple image uploads (food and menu images)
- Owner-only operations

#### Search (`/v1/api/searchitem`)
- Search restaurants by item name
- Get restaurant details

## 🔐 Security Features

- JWT-based authentication
- Role-based access control (RBAC)
- Protected routes requiring authentication
- Owner-specific resource access
- HTTP-only cookies support

## 📝 Request/Response Examples

### Register a New User

**POST** `/v1/api/user/userCreate`

```json
{
  "username": "John Doe",
  "email": "john@example.com",
  "mobile": "+1234567890",
  "password": "securePassword123",
  "ref_code": "REFER123"
}
```

### Create an Order

**POST** `/v1/api/orders/create-order`

Headers:
```
Authorization: Bearer <your-jwt-token>
```

Body:
```json
{
  "restaurantId": "507f1f77bcf86cd799439011",
  "items": [
    {
      "itemId": "507f1f77bcf86cd799439012",
      "itemName": "Margherita Pizza",
      "itemPrice": 299,
      "quantity": 2
    }
  ],
  "totalAmount": 598,
  "paymentMode": "UPI",
  "address": {
    "street": "123 Main St",
    "city": "Mumbai",
    "state": "Maharashtra",
    "zip": "400001",
    "phone": "+1234567890"
  }
}
```

## 🎯 Order Status Flow

Orders go through the following statuses:
1. **Pending** - Order placed
2. **Confirmed** - Owner confirmed the order
3. **Preparing** - Food is being prepared
4. **Out for delivery** - Order dispatched
5. **Delivered** - Order completed
6. **Cancelled** - Order cancelled

## 💳 Payment Modes

Supported payment methods:
- UPI
- PhonePe
- Paytm
- Card
- Cash

## 📤 File Upload Endpoints

The following endpoints support file uploads:

- **Restaurant Creation**: Multiple images + popular dish images
- **Dish Creation/Update**: Single dish image
- **Item Creation/Update**: Single item image
- **Delivery Boy Profile**: Single profile image
- **Restaurant History**: Multiple food and menu images

All file uploads are handled through Cloudinary integration.

## 🛠️ Environment Variables

Required environment variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
FRONT_END_URL=http://localhost:3000

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Razorpay Configuration
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret

# SendGrid Configuration
SENDGRID_API_KEY=your_sendgrid_api_key

# Twilio Configuration
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token
TWILIO_PHONE_NUMBER=your_twilio_phone
```

## 📊 Response Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## 🧪 Testing the API

You can test the API using:

1. **Swagger UI** (Recommended): http://localhost:5000/api-docs
2. **Postman**: Import the OpenAPI spec from Swagger UI
3. **curl**: Command-line testing
4. **Thunder Client**: VS Code extension

## 📞 Support

For issues or questions:
- Email: support@feasto.com
- Author: Maya Prajapat

## 📄 License

ISC License

---

**Note**: Make sure all environment variables are properly configured before running the application. The API uses various third-party services (Cloudinary, Razorpay, SendGrid, Twilio) that require valid credentials.
