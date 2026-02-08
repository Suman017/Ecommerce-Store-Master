# Ecommerce Store

A full-stack eCommerce web application built with Node.js, Express, MongoDB, React, and Redux. This application allows users to browse products by categories, register and login, add items to a shopping cart, and proceed to checkout.

## Features

- **User Authentication**: Register and login functionality with JWT tokens
- **Product Browsing**: View products organized by categories (Hats, Jackets, Sneakers, Womens, Mens)
- **Shopping Cart**: Add, remove, and manage items in the cart
- **Checkout**: Secure checkout process with Stripe integration
- **Responsive Design**: Mobile-friendly UI built with React and SCSS
- **State Management**: Redux for managing application state
- **API**: RESTful API for products, categories, and user management

## Tech Stack

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework for Node.js
- **MongoDB**: NoSQL database
- **Mongoose**: ODM for MongoDB
- **JWT**: JSON Web Tokens for authentication
- **bcryptjs**: Password hashing
- **Hapi/Joi**: Input validation

### Frontend
- **React**: JavaScript library for building user interfaces
- **Redux**: State management
- **React Router**: Client-side routing
- **Axios**: HTTP client for API calls
- **SCSS**: CSS preprocessor for styling
- **React Scripts**: Build and development tools

## Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/ecommerce-store.git
   cd ecommerce-store
   ```

2. **Install backend dependencies**:
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**:
   ```bash
   cd ../frontend
   npm install
   cd ..
   ```

4. **Set up environment variables**:
   - Create a `.env` file in the `backend` directory
   - Add your MongoDB connection string and JWT secret:
     ```
     NODE_ENV=development
     MONGO_URI=your_mongodb_connection_string
     JWT_SECRET=your_jwt_secret
     ```

5. **Run the application**:
   ```bash
   cd backend
   npm run dev
   ```
   This will start both the backend server on port 5000 and the frontend on port 3000.

## Usage

1. Open your browser and navigate to `http://localhost:3000`
2. Browse the homepage to see product categories
3. Click on a category to view products
4. Register or login to access additional features
5. Add products to your cart
6. Proceed to checkout

## API Endpoints

### Authentication
- `POST /api/v1/user/register` - Register a new user
- `POST /api/v1/user/login` - Login user

### Products
- `GET /api/v1/product` - Get all products
- `GET /api/v1/category` - Get all categories
- `GET /api/v1/product/:cat_name` - Get products by category

## Project Structure

```
ecommerce-store/
├── backend/
│   ├── config/
│   │   ├── keys.js
│   │   ├── keys_dev.js
│   │   └── keys_prod.js
│   ├── model/
│   │   ├── CatModal.js
│   │   ├── ProductModal.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── product.js
│   │   └── users.js
│   ├── validation.js
│   ├── app.js
│   ├── db.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   ├── App.js
│   │   ├── index.js
│   │   └── serviceWorker.js
│   └── package.json
├── README.md
└── TODO.md
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Inspired by modern eCommerce platforms
- Built following best practices for full-stack development
- Uses open-source libraries and frameworks
