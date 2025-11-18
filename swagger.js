const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Feasto Backend API',
      version: '1.0.0',
      description: 'Complete API documentation for Feasto food delivery application',
      contact: {
        name: 'Maya Prajapat',
        email: 'support@feasto.com',
      },
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Development server',
      },
      {
        url: process.env.BACKEND_URL || 'https://api.feasto.com',
        description: 'Production server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
        cookieAuth: {
          type: 'apiKey',
          in: 'cookie',
          name: 'token',
        },
      },
      schemas: {
        User: {
          type: 'object',
          required: ['username', 'email', 'mobile', 'password'],
          properties: {
            _id: {
              type: 'string',
              description: 'Auto-generated user ID',
            },
            username: {
              type: 'string',
              description: 'User name',
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'User email (unique)',
            },
            mobile: {
              type: 'string',
              description: 'User mobile number',
            },
            password: {
              type: 'string',
              format: 'password',
              description: 'User password',
            },
            role: {
              type: 'string',
              enum: ['user', 'admin', 'owner'],
              default: 'user',
              description: 'User role',
            },
            ref_code: {
              type: 'string',
              description: 'Referral code',
            },
            is_emailVerified: {
              type: 'boolean',
              default: false,
              description: 'Email verification status',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
        Restaurant: {
          type: 'object',
          required: ['name', 'location', 'type', 'category', 'deliveryTime', 'deliveryCharge', 'timing', 'createdBy'],
          properties: {
            _id: {
              type: 'string',
              description: 'Restaurant ID',
            },
            name: {
              type: 'string',
              description: 'Restaurant name',
            },
            images: {
              type: 'array',
              items: {
                type: 'string',
              },
              description: 'Restaurant images URLs',
            },
            description: {
              type: 'string',
              description: 'Restaurant description',
            },
            location: {
              type: 'object',
              properties: {
                address: { type: 'string' },
                area: { type: 'string' },
                city: { type: 'string' },
                pincode: { type: 'string' },
                coordinates: {
                  type: 'object',
                  properties: {
                    lat: { type: 'number' },
                    lng: { type: 'number' },
                  },
                },
              },
            },
            rating: {
              type: 'number',
              default: 0,
            },
            type: {
              type: 'string',
              description: 'Restaurant type',
            },
            category: {
              type: 'string',
              description: 'Restaurant category',
            },
            deliveryTime: {
              type: 'number',
              description: 'Delivery time in minutes',
            },
            deliveryCharge: {
              type: 'number',
              description: 'Delivery charge',
            },
            timing: {
              type: 'object',
              properties: {
                open: { type: 'string' },
                close: { type: 'string' },
              },
            },
            offers: {
              type: 'array',
              items: {
                type: 'string',
              },
            },
            isPureVeg: {
              type: 'boolean',
              default: false,
            },
            isOpen: {
              type: 'boolean',
              default: true,
            },
            isClose: {
              type: 'boolean',
              default: false,
            },
            popularDishesimages: {
              type: 'array',
              items: {
                type: 'string',
              },
            },
            ratingCount: {
              type: 'number',
              default: 0,
            },
            featured: {
              type: 'boolean',
              default: false,
            },
            tags: {
              type: 'array',
              items: {
                type: 'string',
              },
            },
            createdBy: {
              type: 'string',
              description: 'Owner user ID',
            },
            isPublic: {
              type: 'boolean',
              default: false,
            },
            items: {
              type: 'array',
              items: {
                type: 'string',
              },
              description: 'Item IDs',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
        Item: {
          type: 'object',
          required: ['image', 'itemName', 'price'],
          properties: {
            _id: {
              type: 'string',
              description: 'Item ID',
            },
            image: {
              type: 'string',
              description: 'Item image URL',
            },
            itemName: {
              type: 'string',
              description: 'Item name',
            },
            price: {
              type: 'number',
              description: 'Item price',
            },
            description: {
              type: 'string',
              description: 'Item description',
            },
            discount: {
              type: 'number',
              default: 0,
              description: 'Discount percentage',
            },
            itemRating: {
              type: 'number',
              default: 0,
              minimum: 0,
              maximum: 5,
            },
            totalRating: {
              type: 'number',
              default: 0,
            },
            size: {
              type: 'string',
              enum: ['Small', 'Medium', 'Large'],
              default: 'Medium',
            },
            quantity: {
              type: 'number',
              default: 1,
              minimum: 0,
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
        Order: {
          type: 'object',
          required: ['restaurantId', 'userId', 'items', 'totalAmount', 'paymentMode', 'address'],
          properties: {
            _id: {
              type: 'string',
              description: 'Order ID',
            },
            restaurantId: {
              type: 'string',
              description: 'Restaurant ID',
            },
            userId: {
              type: 'string',
              description: 'User ID',
            },
            items: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  itemId: { type: 'string' },
                  itemName: { type: 'string' },
                  itemPrice: { type: 'number' },
                  quantity: { type: 'number', minimum: 1 },
                },
              },
            },
            totalAmount: {
              type: 'number',
              description: 'Total order amount',
            },
            paymentMode: {
              type: 'string',
              enum: ['UPI', 'PhonePe', 'Paytm', 'Card', 'Cash'],
            },
            isPaid: {
              type: 'boolean',
              default: false,
            },
            status: {
              type: 'string',
              enum: ['Pending', 'Confirmed', 'Preparing', 'Out for delivery', 'Delivered', 'Cancelled'],
              default: 'Pending',
            },
            userConfirmation: {
              type: 'string',
              enum: ['Pending', 'Confirmed', 'Cancelled'],
              default: 'Pending',
            },
            userCancellationReason: {
              type: 'string',
            },
            address: {
              type: 'object',
              properties: {
                street: { type: 'string' },
                city: { type: 'string' },
                state: { type: 'string' },
                zip: { type: 'string' },
                phone: { type: 'string' },
              },
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
        Cart: {
          type: 'object',
          required: ['userId'],
          properties: {
            _id: {
              type: 'string',
              description: 'Cart ID',
            },
            userId: {
              type: 'string',
              description: 'User ID',
            },
            restaurantId: {
              type: 'string',
              description: 'Restaurant ID',
            },
            items: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  itemId: { type: 'string' },
                  name: { type: 'string' },
                  price: { type: 'number' },
                  qty: { type: 'number', default: 1 },
                  img: { type: 'string' },
                },
              },
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
        Dish: {
          type: 'object',
          required: ['dishName'],
          properties: {
            _id: {
              type: 'string',
              description: 'Dish ID',
            },
            imagedish: {
              type: 'string',
              description: 'Dish image URL',
            },
            dishName: {
              type: 'string',
              description: 'Dish name',
            },
          },
        },
        Payment: {
          type: 'object',
          properties: {
            orderId: {
              type: 'string',
              description: 'Razorpay order ID',
            },
            amount: {
              type: 'number',
              description: 'Payment amount',
            },
            currency: {
              type: 'string',
              default: 'INR',
            },
            receipt: {
              type: 'string',
              description: 'Receipt ID',
            },
          },
        },
        Error: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              description: 'Error message',
            },
            error: {
              type: 'string',
              description: 'Error details',
            },
          },
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
      {
        cookieAuth: [],
      },
    ],
  },
  apis: ['./routes/*.js', './controllers/*.js', './app.js', './docs/swagger-annotations.js'],
};

const specs = swaggerJsdoc(options);

module.exports = { specs, swaggerUi };
