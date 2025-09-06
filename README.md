# EcoFinds - Sustainable Marketplace Platform

A modern, AI-powered marketplace for pre-owned items that promotes sustainable shopping and circular economy principles.

## 🌱 Features

- **AI-Powered Search**: Natural language product search with intelligent matching
- **Smart Negotiations**: AI assistant helps negotiate prices automatically
- **Dual User Roles**: Separate interfaces for buyers and sellers
- **Real-time Chat**: AI chatbot for shopping assistance
- **Secure Transactions**: Protected payment processing
- **Responsive Design**: Beautiful UI that works on all devices
- **SQLite Database**: No external database setup required


![GitHub Logo](https://github.com/SpinnovaOps/EcoFind-Hacko-/blob/main/src/D78F4430-5376-4146-BF20-CE253913E0B3.JPG)
![Github Logo](https://github.com/SpinnovaOps/EcoFind-Hacko-/blob/main/src/71039F58-B1C8-4CC9-A0D3-4766978E9A13.JPG)
![Github Logo](https://github.com/SpinnovaOps/EcoFind-Hacko-/blob/main/src/170425FA-96D3-47AB-BC67-32587FDB43CA.JPG)
![Github Logo](https://github.com/SpinnovaOps/EcoFind-Hacko-/blob/main/src/F65673E0-2C44-4A9A-9C6E-19B41EFB9725.JPG)


## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- Python (v3.8 or higher)

### 1. Clone and Setup Frontend

```bash
# Install frontend dependencies
npm install

# Start the development server
npm run dev
```

The frontend will be available at `http://localhost:5173`

### 2. Setup Backend

```bash
# Navigate to backend directory
cd backend

# Create virtual environment (recommended)
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt

# Start the Flask server
python app.py
```

The backend will be available at `http://localhost:5000`

### 3. Test the Setup

1. **Frontend**: Open `http://localhost:5173`
2. **Backend API**: Open `http://localhost:5000/api/health` (should show database status)
3. **Demo Accounts**: The system creates demo accounts automatically:
   - **Seller**: `seller@example.com` / `password123`
   - **Buyer**: `buyer@example.com` / `password123`

## 🛠️ Development

### Project Structure

```
ecofinds/
├── src/                    # Frontend React app
│   ├── components/         # Reusable UI components
│   ├── pages/             # Page components
│   ├── contexts/          # React contexts (Auth, Cart)
│   ├── utils/             # API utilities
│   └── types/             # TypeScript type definitions
├── backend/               # Python Flask API
│   ├── app.py            # Main Flask application
│   ├── .env              # Environment variables
│   ├── requirements.txt   # Python dependencies
│   └── ecofinds.db       # SQLite database (auto-created)
└── README.md
```

### Database

The project uses **SQLite** which requires no external setup:

- **Database file**: `backend/ecofinds.db` (auto-created)
- **Tables**: Users, Products, Orders
- **Sample data**: Automatically created on first run

### Environment Variables

#### Frontend (.env in root directory)
```
VITE_GEMINI_API_KEY=your-gemini-api-key-for-ai-features
```

#### Backend (backend/.env)
```
JWT_SECRET_KEY=your-super-secret-jwt-key-change-in-production
FLASK_ENV=development
DATABASE_URL=sqlite:///ecofinds.db
```

### API Endpoints

- `GET /api/health` - Health check and database status
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/products` - Get all products
- `POST /api/products` - Create new product (sellers only)
- `POST /api/products/ai-search` - AI-powered product search
- `POST /api/orders` - Create new order (buyers only)

## 🔧 Troubleshooting

### Common Issues

1. **Port Already in Use**:
   - Frontend: Change port in `vite.config.ts`
   - Backend: Change port in `app.py` (last line)

2. **Database Issues**:
   - Delete `backend/ecofinds.db` to reset the database
   - Restart the backend server to recreate sample data

3. **AI Features Not Working**:
   - Add your Gemini API key to frontend `.env`
   - Get API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

4. **CORS Errors**:
   - Make sure backend is running on port 5000
   - Check CORS configuration in `app.py`

### Database Management

#### View Database Contents
```bash
# Install sqlite3 command line tool
# Then connect to database:
sqlite3 backend/ecofinds.db

# View tables:
.tables

# View users:
SELECT * FROM user;

# View products:
SELECT * FROM product;

# Exit:
.quit
```

#### Reset Database
```bash
# Stop the backend server
# Delete the database file:
rm backend/ecofinds.db

# Restart the backend server - it will recreate everything
python backend/app.py
```

## 🌟 Features in Detail

### AI-Powered Search
- Natural language queries: "Find me a laptop under $500 with good battery life"
- Context-aware matching based on product descriptions
- Keyword scoring and relevance ranking

### Smart Negotiations
- AI assistant negotiates prices within buyer's budget
- Automated back-and-forth with sellers
- Win-win pricing suggestions

### Sustainability Focus
- Promotes circular economy through reuse
- Tracks environmental impact
- Community of eco-conscious users

### Demo Accounts
The system automatically creates demo accounts for testing:

**Seller Account**:
- Email: `seller@example.com`
- Password: `password123`
- Can: Add products, manage listings, view sales

**Buyer Account**:
- Email: `buyer@example.com`
- Password: `password123`
- Can: Browse products, use cart, place orders, use AI search

## 📊 Sample Data

The system includes sample products across categories:
- Electronics (iPhone, MacBook, Nintendo Switch)
- Clothing (Vintage jackets)
- Furniture (Coffee table)
- Various conditions (excellent, good, fair)

## 🚀 Deployment

### SQLite Benefits for Deployment
- **No external database required**
- **Single file database** - easy to backup
- **Zero configuration** - works out of the box
- **Perfect for small to medium applications**

### Production Considerations
- Change `JWT_SECRET_KEY` in production
- Set `FLASK_ENV=production`
- Consider database backups for `ecofinds.db`
- Use a proper web server (gunicorn, nginx)

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For support, please open an issue on GitHub or contact the development team.

---

**Note**: This project now uses SQLite instead of MongoDB, making it much easier to set up and run locally without any external database dependencies!
