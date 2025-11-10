# 🛍️ Full-Stack E-Commerce Platform

A modern, production-ready e-commerce platform featuring premium UI/UX with Framer-inspired animations, complete backend API, secure payment processing, and comprehensive user management.

[![Node.js](https://img.shields.io/badge/Node.js-v18+-green.svg)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-brightgreen.svg)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

![E-Commerce Platform](https://images.unsplash.com/photo-1557821552-17105176677c?w=1200&h=400&fit=crop)

## ✨ Features

### 🎨 Premium UI/UX
- **Framer-inspired animations** with smooth micro-interactions
- **Glassmorphism effects** throughout the interface
- **Responsive design** optimized for all devices
- **Dark/Light mode** support (optional)
- **60fps animations** using GPU-accelerated CSS transforms

### 🛒 Core Functionality
- **Product Catalog** with advanced filtering and search
- **Shopping Cart** with persistent storage
- **Secure Checkout** with Stripe payment integration
- **Order Management** and tracking
- **Product Reviews** and ratings
- **Wishlist** functionality
- **User Authentication** with JWT tokens
- **Admin Dashboard** for product and order management

### 🔒 Security
- JWT-based authentication
- Password hashing with bcrypt
- Rate limiting on API endpoints
- CORS configuration
- Input validation and sanitization
- Secure payment processing with Stripe

### ⚡ Performance
- Lazy loading images
- Optimized animations
- API pagination
- Database indexing
- Efficient caching strategies

---

## 🚀 Quick Start

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB Atlas account** - [Sign up](https://www.mongodb.com/cloud/atlas)
- **Stripe account** (for payments) - [Sign up](https://stripe.com/)
- **Git** - [Download](https://git-scm.com/)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ecommerce-platform.git
   cd ecommerce-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```
   
   Update the `.env` file with your credentials:
   ```env
   # Server Configuration
   NODE_ENV=development
   PORT=5000
   FRONTEND_URL=http://localhost:3000

   # Database
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce

   # JWT Secret Keys
   JWT_SECRET=your_super_secret_jwt_key_min_32_characters
   JWT_EXPIRE=7d
   JWT_REFRESH_SECRET=your_refresh_token_secret_min_32_characters
   JWT_REFRESH_EXPIRE=30d

   # Stripe
   STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
   STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
   STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

   # Email Configuration (Optional)
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your_email@gmail.com
   SMTP_PASS=your_app_password

   # Cloudinary (Optional - for image uploads)
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

4. **Set up MongoDB Atlas**
   
   a. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   
   b. Create a new cluster (free tier available)
   
   c. Create a database user:
      - Go to Database Access
      - Add new user with username and password
      - Grant read/write permissions
   
   d. Whitelist your IP address:
      - Go to Network Access
      - Add IP Address (use 0.0.0.0/0 for development)
   
   e. Get connection string:
      - Click "Connect" on your cluster
      - Choose "Connect your application"
      - Copy the connection string
      - Replace `<password>` with your database user password
      - Add `/ecommerce` before the `?` in the connection string

5. **Set up Stripe**
   
   a. Create account at [Stripe](https://stripe.com/)
   
   b. Get API keys:
      - Go to Developers → API keys
      - Copy the "Publishable key" and "Secret key"
      - Use test mode keys for development
   
   c. For webhooks (optional in development):
      - Go to Developers → Webhooks
      - Add endpoint: `http://localhost:5000/api/payment/webhook`
      - Select events: `payment_intent.succeeded`, `payment_intent.payment_failed`
      - Copy webhook signing secret

6. **Seed the database with sample data**
   ```bash
   npm run seed
   ```
   
   This creates:
   - 15 sample products across multiple categories
   - Admin user: `admin@example.com` / `admin123`
   - Test user: `user@example.com` / `user123`
   - Sample reviews

7. **Start the development server**
   ```bash
   npm run dev
   ```
   
   The backend server will start at `http://localhost:5000`

8. **Open the frontend**
   
   Option A: Using Live Server (VS Code extension)
   - Install "Live Server" extension in VS Code
   - Right-click `frontend/index.html`
   - Select "Open with Live Server"
   
   Option B: Using a simple HTTP server
   ```bash
   cd frontend
   npx http-server -p 3000
   ```
   
   Open `http://localhost:3000` in your browser

---

## 📁 Project Structure

```
ecommerce-platform/
├── backend/
│   ├── server.js                 # Express server entry point
│   ├── config/
│   │   ├── db.js                # MongoDB connection
│   │   └── stripe.js            # Stripe configuration
│   ├── models/
│   │   ├── User.js              # User schema
│   │   ├── Product.js           # Product schema
│   │   ├── Order.js             # Order schema
│   │   ├── Review.js            # Review schema
│   │   └── Cart.js              # Cart schema
│   ├── routes/
│   │   ├── auth.js              # Authentication endpoints
│   │   ├── products.js          # Product CRUD
│   │   ├── cart.js              # Cart management
│   │   ├── orders.js            # Order processing
│   │   ├── payment.js           # Stripe integration
│   │   ├── reviews.js           # Product reviews
│   │   ├── wishlist.js          # Wishlist operations
│   │   └── addresses.js         # Address management
│   ├── middleware/
│   │   ├── auth.js              # JWT verification
│   │   ├── admin.js             # Admin authorization
│   │   ├── errorHandler.js      # Error handling
│   │   └── validation.js        # Input validation
│   └── utils/
│       ├── generateToken.js     # JWT generation
│       ├── sendEmail.js         # Email utility
│       └── seedData.js          # Database seeding
│
├── frontend/
│   ├── index.html               # Landing page
│   ├── catalog.html             # Product catalog
│   ├── product.html             # Product details
│   ├── cart.html                # Shopping cart
│   ├── checkout.html            # Checkout flow
│   ├── dashboard.html           # User dashboard
│   ├── login.html               # Authentication
│   ├── css/
│   │   ├── main.css            # Global styles
│   │   ├── animations.css      # Animations
│   │   └── components.css      # Component styles
│   └── js/
│       ├── config.js           # API configuration
│       ├── auth.js             # Authentication logic
│       ├── api.js              # API utilities
│       ├── cart.js             # Cart management
│       ├── products.js         # Product operations
│       ├── animations.js       # Animation controllers
│       └── main.js             # Core logic
│
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

---

## 🔑 Test Accounts

### User Account
- **Email:** `user@example.com`
- **Password:** `user123`
- Full shopping and order management access

### Admin Account
- **Email:** `admin@example.com`
- **Password:** `admin123`
- Product and order management access

### Test Payment Cards (Stripe)

```
✅ Success
Card: 4242 4242 4242 4242
Expiry: Any future date
CVC: Any 3 digits

❌ Decline
Card: 4000 0000 0000 0002

🔒 3D Secure
Card: 4000 0025 0000 3155
```

---

## 📖 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Current User (Protected)
```http
GET /api/auth/me
Authorization: Bearer <token>
```

### Products

#### Get All Products
```http
GET /api/products?category=Electronics&sort=price&page=1&limit=12
```

#### Get Single Product
```http
GET /api/products/:id
```

#### Create Product (Admin)
```http
POST /api/products
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "name": "New Product",
  "price": 99.99,
  "category": "Electronics",
  "stockCount": 50
}
```

### Cart

#### Get User Cart
```http
GET /api/cart
Authorization: Bearer <token>
```

#### Add to Cart
```http
POST /api/cart/add
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": "product_id",
  "quantity": 1,
  "color": "Black",
  "size": "M"
}
```

### Orders

#### Create Order
```http
POST /api/orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "items": [...],
  "shippingAddress": {...},
  "paymentIntentId": "stripe_payment_intent_id"
}
```

#### Get User Orders
```http
GET /api/orders
Authorization: Bearer <token>
```

### Full API documentation available in [API_DOCS.md](./docs/API_DOCS.md)

---

## 🎨 UI/UX Features

### Animations
- **Landing Page:** Gradient mesh background with parallax scrolling
- **Product Cards:** 3D tilt effect on hover with image zoom
- **Add to Cart:** Product flies to cart icon with smooth animation
- **Checkout:** Multi-step progress bar with smooth transitions
- **Loading States:** Skeleton screens with shimmer effect
- **Notifications:** Toast messages with slide-in animation
- **Header:** Shrinks on scroll with animated brand name

### Micro-interactions
- Button hover effects with scale and glow
- Input focus states with gradient borders
- Checkbox animations with checkmark draw-in
- Star rating with fill animation
- Number counter animations on scroll
- Progress indicators with smooth transitions
- Card hover lift effects

### Responsive Design
- Mobile-first approach
- Breakpoints: 640px, 768px, 1024px, 1280px
- Touch-friendly interactions
- Swipe gestures for mobile carousels
- Bottom navigation for mobile

---

## 🛠️ Available Scripts

```bash
# Development
npm run dev          # Start server with nodemon (auto-restart)

# Production
npm start            # Start server in production mode

# Database
npm run seed         # Seed database with sample data

# Testing (if configured)
npm test             # Run tests

# Linting (if configured)
npm run lint         # Run ESLint
```

---

## 🌐 Deployment

### Frontend Deployment (Vercel)

1. Install Vercel CLI
   ```bash
   npm install -g vercel
   ```

2. Deploy frontend
   ```bash
   cd frontend
   vercel
   ```

3. Update API URL in `frontend/js/config.js`

### Backend Deployment (Railway)

1. Create account at [Railway](https://railway.app/)

2. Install Railway CLI
   ```bash
   npm install -g @railway/cli
   ```

3. Login and deploy
   ```bash
   railway login
   railway init
   railway up
   ```

4. Add environment variables in Railway dashboard

### Alternative Deployment Options

**Frontend:**
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

**Backend:**
- Render
- Heroku
- AWS Elastic Beanstalk
- DigitalOcean App Platform

**Database:**
- MongoDB Atlas (already cloud-based)

---

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NODE_ENV` | Environment (development/production) | Yes |
| `PORT` | Server port (default: 5000) | Yes |
| `MONGODB_URI` | MongoDB connection string | Yes |
| `JWT_SECRET` | Secret key for JWT tokens | Yes |
| `JWT_EXPIRE` | JWT expiration time | Yes |
| `STRIPE_SECRET_KEY` | Stripe secret key | Yes |
| `STRIPE_PUBLISHABLE_KEY` | Stripe publishable key | Yes |
| `SMTP_HOST` | Email server host | No |
| `SMTP_USER` | Email username | No |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name | No |

### Database Indexes

The following indexes are recommended for optimal performance:

```javascript
// Users collection
db.users.createIndex({ email: 1 }, { unique: true })

// Products collection
db.products.createIndex({ category: 1 })
db.products.createIndex({ name: "text", description: "text" })
db.products.createIndex({ price: 1 })

// Orders collection
db.orders.createIndex({ user: 1 })
db.orders.createIndex({ orderNumber: 1 }, { unique: true })
db.orders.createIndex({ createdAt: -1 })

// Reviews collection
db.reviews.createIndex({ product: 1 })
db.reviews.createIndex({ user: 1 })
```

---

## 🧪 Testing

### Test Payment Flow

1. Add products to cart
2. Proceed to checkout
3. Use Stripe test card: `4242 4242 4242 4242`
4. Enter any future expiry date and CVC
5. Complete order
6. Verify order appears in dashboard

### Test User Flows

**Guest User:**
1. Browse products without login
2. Add items to cart (stored locally)
3. Login/Register to checkout
4. Cart items sync with backend

**Authenticated User:**
1. Login with test credentials
2. Browse and add to cart
3. Manage wishlist
4. Complete purchase
5. View order history
6. Leave product reviews

**Admin User:**
1. Login with admin credentials
2. Access admin dashboard
3. Add/edit/delete products
4. View all orders
5. Update order status

---

## 🐛 Troubleshooting

### Common Issues

**MongoDB Connection Failed**
```
Error: connect ECONNREFUSED
```
Solution: Check MongoDB URI, whitelist IP address in Atlas

**CORS Error**
```
Access to fetch blocked by CORS policy
```
Solution: Update `FRONTEND_URL` in `.env` to match your frontend URL

**Stripe Payment Failed**
```
Invalid API key provided
```
Solution: Verify Stripe secret key in `.env`, ensure using correct test/live key

**JWT Token Expired**
```
401 Unauthorized
```
Solution: Login again to get new token, or implement refresh token logic

**Port Already in Use**
```
Error: listen EADDRINUSE :::5000
```
Solution: Kill process on port 5000 or change PORT in `.env`

### Debug Mode

Enable detailed logging:
```javascript
// In backend/server.js
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}
```

---

## 📚 Additional Resources

- [MongoDB Documentation](https://docs.mongodb.com/)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [Stripe API Reference](https://stripe.com/docs/api)
- [JWT Introduction](https://jwt.io/introduction)
- [MDN Web Docs](https://developer.mozilla.org/en-US/)

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Style

- Use ES6+ syntax
- Follow Airbnb JavaScript Style Guide
- Write meaningful commit messages
- Add comments for complex logic
- Keep functions small and focused

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Name](https://linkedin.com/in/yourprofile)
- Email: your.email@example.com

---

## 🙏 Acknowledgments

- [Unsplash](https://unsplash.com/) for product images
- [Stripe](https://stripe.com/) for payment processing
- [MongoDB](https://www.mongodb.com/) for database
- [Framer](https://www.framer.com/) for animation inspiration

---

## 🗺️ Roadmap

### Version 2.0
- [ ] Real-time notifications with WebSockets
- [ ] Advanced search with filters
- [ ] Product recommendations
- [ ] Multi-language support
- [ ] Currency conversion
- [ ] Social media integration

### Version 3.0
- [ ] Progressive Web App (PWA)
- [ ] Offline mode support
- [ ] Push notifications
- [ ] Live chat support
- [ ] Video product reviews
- [ ] AR product preview

---

## 📊 Project Status

🟢 **Active Development**

This project is actively maintained and regularly updated with new features and improvements.

---

## ⭐ Show Your Support

If you found this project helpful, please give it a ⭐️!

---

**Made with ❤️ and ☕**
