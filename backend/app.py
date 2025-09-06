from flask import Flask, request, jsonify, session
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from flask_mail import Mail, Message
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime, timedelta
import os
import json
import random
import string
from dotenv import load_dotenv
from sample_data import get_sample_products, get_products_by_category, get_product_by_id, search_products

# Load environment variables
load_dotenv()

# Initialize Flask app
app = Flask(__name__)

# Configuration
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'your-secret-key-here')
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///ecofinds.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Session configuration
app.config['SESSION_PERMANENT'] = False
app.config['SESSION_TYPE'] = 'filesystem'

# Email configuration
app.config['MAIL_SERVER'] = os.getenv('MAIL_SERVER', 'smtp.gmail.com')
app.config['MAIL_PORT'] = int(os.getenv('MAIL_PORT', 587))
app.config['MAIL_USE_TLS'] = os.getenv('MAIL_USE_TLS', 'True').lower() == 'true'
app.config['MAIL_USE_SSL'] = os.getenv('MAIL_USE_SSL', 'False').lower() == 'true'
app.config['MAIL_USERNAME'] = os.getenv('MAIL_USERNAME')
app.config['MAIL_PASSWORD'] = os.getenv('MAIL_PASSWORD')
app.config['MAIL_DEFAULT_SENDER'] = os.getenv('MAIL_DEFAULT_SENDER')

# Initialize extensions
db = SQLAlchemy(app)
mail = Mail(app)
CORS(app, supports_credentials=True)

# Base User model for common fields
class BaseUser(db.Model):
    __abstract__ = True
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    username = db.Column(db.String(80), nullable=False)
    password_hash = db.Column(db.String(128), nullable=False)
    phone = db.Column(db.String(20), nullable=True)
    address = db.Column(db.Text, nullable=True)
    is_verified = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

# Buyer model
class Buyer(BaseUser):
    __tablename__ = 'buyers'
    purchase_history = db.Column(db.Text, nullable=True)  # JSON string of purchase history
    cart_items = db.Column(db.Text, nullable=True)  # JSON string of cart items
    preferences = db.Column(db.Text, nullable=True)  # JSON string of user preferences
    wishlist = db.Column(db.Text, nullable=True)  # JSON string of wishlist items

    def to_dict(self):
        return {
            'id': str(self.id),
            'email': self.email,
            'username': self.username,
            'role': 'buyer',
            'phone': self.phone,
            'address': self.address,
            'is_verified': self.is_verified,
            'purchase_history': json.loads(self.purchase_history) if self.purchase_history else [],
            'cart_items': json.loads(self.cart_items) if self.cart_items else [],
            'preferences': json.loads(self.preferences) if self.preferences else {},
            'wishlist': json.loads(self.wishlist) if self.wishlist else [],
            'createdAt': self.created_at.isoformat(),
            'updatedAt': self.updated_at.isoformat()
        }

# Seller model
class Seller(BaseUser):
    __tablename__ = 'sellers'
    business_name = db.Column(db.String(120), nullable=True)
    business_description = db.Column(db.Text, nullable=True)
    business_address = db.Column(db.Text, nullable=True)
    tax_id = db.Column(db.String(50), nullable=True)
    bank_details = db.Column(db.Text, nullable=True)  # JSON string of bank details
    seller_rating = db.Column(db.Float, default=0.0)
    total_sales = db.Column(db.Integer, default=0)
    total_revenue = db.Column(db.Float, default=0.0)

    def to_dict(self):
        return {
            'id': str(self.id),
            'email': self.email,
            'username': self.username,
            'role': 'seller',
            'phone': self.phone,
            'address': self.address,
            'is_verified': self.is_verified,
            'business_name': self.business_name,
            'business_description': self.business_description,
            'business_address': self.business_address,
            'seller_rating': self.seller_rating,
            'total_sales': self.total_sales,
            'total_revenue': self.total_revenue,
            'createdAt': self.created_at.isoformat(),
            'updatedAt': self.updated_at.isoformat()
        }

# Email verification model
class EmailVerification(db.Model):
    __tablename__ = 'email_verification'
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), nullable=False)
    otp = db.Column(db.String(6), nullable=False)
    user_type = db.Column(db.String(10), nullable=False)  # 'buyer' or 'seller'
    temp_user_data = db.Column(db.Text, nullable=False)  # JSON string of user data
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    expires_at = db.Column(db.DateTime, nullable=False)
    is_used = db.Column(db.Boolean, default=False)

# Product model
class Product(db.Model):
    __tablename__ = 'products'
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text, nullable=False)
    price = db.Column(db.Float, nullable=False)
    category = db.Column(db.String(50), nullable=False)
    condition = db.Column(db.String(20), nullable=False)
    images = db.Column(db.Text, nullable=True)  # JSON string of image URLs
    seller_id = db.Column(db.Integer, db.ForeignKey('sellers.id'), nullable=False)
    seller_name = db.Column(db.String(80), nullable=False)
    availability = db.Column(db.Boolean, default=True)
    views = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationship
    seller = db.relationship('Seller', backref=db.backref('products', lazy=True))

    def to_dict(self):
        return {
            'id': str(self.id),
            'title': self.title,
            'description': self.description,
            'price': self.price,
            'category': self.category,
            'condition': self.condition,
            'images': json.loads(self.images) if self.images else [],
            'sellerId': str(self.seller_id),
            'sellerName': self.seller_name,
            'availability': self.availability,
            'views': self.views,
            'createdAt': self.created_at.isoformat(),
            'updatedAt': self.updated_at.isoformat()
        }

# Order model
class Order(db.Model):
    __tablename__ = 'orders'
    id = db.Column(db.Integer, primary_key=True)
    buyer_id = db.Column(db.Integer, db.ForeignKey('buyers.id'), nullable=False)
    items = db.Column(db.Text, nullable=False)  # JSON string of order items
    total = db.Column(db.Float, nullable=False)
    status = db.Column(db.String(20), default='pending')
    shipping_address = db.Column(db.Text, nullable=True)
    payment_method = db.Column(db.String(50), nullable=True)
    tracking_number = db.Column(db.String(100), nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationship
    buyer = db.relationship('Buyer', backref=db.backref('orders', lazy=True))

    def to_dict(self):
        return {
            'id': str(self.id),
            'buyerId': str(self.buyer_id),
            'items': json.loads(self.items) if self.items else [],
            'total': self.total,
            'status': self.status,
            'shipping_address': self.shipping_address,
            'payment_method': self.payment_method,
            'tracking_number': self.tracking_number,
            'createdAt': self.created_at.isoformat(),
            'updatedAt': self.updated_at.isoformat()
        }

# Authentication helper functions
def login_required(f):
    """Decorator to require authentication"""
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session or 'user_type' not in session:
            return jsonify({'error': 'Authentication required'}), 401
        return f(*args, **kwargs)
    decorated_function.__name__ = f.__name__
    return decorated_function

def seller_required(f):
    """Decorator to require seller authentication"""
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session or 'user_type' not in session:
            return jsonify({'error': 'Authentication required'}), 401
        if session['user_type'] != 'seller':
            return jsonify({'error': 'Seller access required'}), 403
        return f(*args, **kwargs)
    decorated_function.__name__ = f.__name__
    return decorated_function

def buyer_required(f):
    """Decorator to require buyer authentication"""
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session or 'user_type' not in session:
            return jsonify({'error': 'Authentication required'}), 401
        if session['user_type'] != 'buyer':
            return jsonify({'error': 'Buyer access required'}), 403
        return f(*args, **kwargs)
    decorated_function.__name__ = f.__name__
    return decorated_function

def get_current_user():
    """Get current user from session"""
    if 'user_id' not in session or 'user_type' not in session:
        return None
    
    user_type = session['user_type']
    user_id = session['user_id']
    
    if user_type == 'buyer':
        return Buyer.query.get(user_id)
    else:
        return Seller.query.get(user_id)

# Utility functions
def generate_otp():
    """Generate a 6-digit OTP"""
    return ''.join(random.choices(string.digits, k=6))

def send_verification_email(email, otp, username):
    """Send verification email with OTP"""
    try:
        msg = Message(
            subject='Verify Your EcoFinds Account',
            recipients=[email],
            html=f'''
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
                <div style="text-align: center; margin-bottom: 30px;">
                    <h1 style="color: #10b981; margin-bottom: 10px;">🌱 EcoFinds</h1>
                    <h2 style="color: #374151; margin-bottom: 20px;">Email Verification</h2>
                </div>
                
                <div style="background-color: #f9fafb; padding: 20px; border-radius: 10px; margin-bottom: 20px;">
                    <p style="color: #374151; font-size: 16px; margin-bottom: 15px;">
                        Hello {username},
                    </p>
                    <p style="color: #374151; font-size: 16px; margin-bottom: 15px;">
                        Welcome to EcoFinds! Please verify your email address to complete your registration.
                    </p>
                    <p style="color: #374151; font-size: 16px; margin-bottom: 20px;">
                        Your verification code is:
                    </p>
                    <div style="text-align: center; margin: 20px 0;">
                        <span style="background-color: #10b981; color: white; padding: 15px 30px; font-size: 24px; font-weight: bold; border-radius: 8px; letter-spacing: 3px;">
                            {otp}
                        </span>
                    </div>
                    <p style="color: #6b7280; font-size: 14px; margin-top: 20px;">
                        This code will expire in 10 minutes. If you didn't request this verification, please ignore this email.
                    </p>
                </div>
                
                <div style="text-align: center; margin-top: 30px;">
                    <p style="color: #6b7280; font-size: 12px;">
                        © 2024 EcoFinds. All rights reserved.<br>
                        Building a sustainable future, one transaction at a time.
                    </p>
                </div>
            </div>
            '''
        )
        mail.send(msg)
        return True
    except Exception as e:
        print(f"Failed to send email: {e}")
        return False

# Database initialization functions
def check_and_create_tables():
    """Check if tables exist and create them if they don't"""
    try:
        with app.app_context():
            inspector = db.inspect(db.engine)
            existing_tables = inspector.get_table_names()
            
            required_tables = ['buyers', 'sellers', 'products', 'orders', 'email_verification']
            missing_tables = [table for table in required_tables if table not in existing_tables]
            
            if missing_tables:
                print(f"⚠️  Missing tables: {', '.join(missing_tables)}")
                print("🔧 Creating missing tables...")
                db.create_all()
                print("✅ Tables created successfully!")
                
                # Verify tables were created
                inspector = db.inspect(db.engine)
                new_tables = inspector.get_table_names()
                print(f"📋 Available tables: {', '.join(new_tables)}")
                
                return True
            else:
                print(f"✅ All required tables exist: {', '.join(existing_tables)}")
                return True
                
    except Exception as e:
        print(f"❌ Error checking/creating tables: {e}")
        return False

def create_sample_data():
    """Create sample data for testing"""
    try:
        # Check if we already have users
        existing_buyer = Buyer.query.first()
        existing_seller = Seller.query.first()
        
        if not existing_buyer:
            # Create sample buyer
            sample_buyer = Buyer(
                email='buyer@example.com',
                username='Sample Buyer',
                password_hash=generate_password_hash('password123'),
                phone='+1-555-0123',
                address='123 Buyer Street, City, State 12345',
                is_verified=True,
                purchase_history='[]',
                cart_items='[]',
                preferences='{}',
                wishlist='[]'
            )
            db.session.add(sample_buyer)
            print("👤 Created sample buyer account")
        
        if not existing_seller:
            # Create sample seller
            sample_seller = Seller(
                email='seller@example.com',
                username='Sample Seller',
                password_hash=generate_password_hash('password123'),
                phone='+1-555-0456',
                address='456 Seller Avenue, City, State 12345',
                business_name='EcoSeller Co.',
                business_description='Sustainable goods seller',
                business_address='456 Business Blvd, City, State 12345',
                is_verified=True
            )
            db.session.add(sample_seller)
            print("🏪 Created sample seller account")
        
        # Create sample products if seller exists
        if not Product.query.first():
            seller = Seller.query.first()
            if seller:
                sample_products = [
                    # Electronics (10 items)
                    {
                        'title': 'MacBook Pro 13" 2019',
                        'description': 'Well-maintained MacBook Pro with 8GB RAM, 256GB SSD. Perfect for students and professionals. Includes original charger and box.',
                        'price': 899.99,
                        'category': 'Electronics',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'iPhone 12 Pro - Unlocked',
                        'description': 'iPhone 12 Pro 128GB in excellent condition. Unlocked to all carriers. Screen protector and case included.',
                        'price': 649.99,
                        'category': 'Electronics',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Samsung 4K Smart TV 55"',
                        'description': '55-inch Samsung 4K UHD Smart TV with HDR. Great picture quality, includes remote and wall mount.',
                        'price': 399.99,
                        'category': 'Electronics',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1444416/pexels-photo-1444416.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Nintendo Switch OLED',
                        'description': 'Nintendo Switch OLED model with enhanced screen. Includes Joy-Con controllers, dock, and 3 games.',
                        'price': 299.99,
                        'category': 'Electronics',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1298601/pexels-photo-1298601.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Sony WH-1000XM4 Headphones',
                        'description': 'Premium noise-canceling wireless headphones. Excellent sound quality, 30-hour battery life.',
                        'price': 199.99,
                        'category': 'Electronics',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'iPad Air 4th Gen',
                        'description': 'iPad Air with 64GB storage, Wi-Fi model. Perfect for work, study, or entertainment. Includes Apple Pencil.',
                        'price': 449.99,
                        'category': 'Electronics',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Canon EOS Rebel T7i',
                        'description': 'DSLR camera with 18-55mm lens. Great for photography enthusiasts. Includes battery, charger, and memory card.',
                        'price': 379.99,
                        'category': 'Electronics',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Gaming Mechanical Keyboard',
                        'description': 'RGB mechanical gaming keyboard with blue switches. Perfect for gaming and typing. Barely used.',
                        'price': 89.99,
                        'category': 'Electronics',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Bluetooth Speaker JBL Charge 4',
                        'description': 'Portable waterproof Bluetooth speaker with 20-hour battery. Great sound quality for outdoor activities.',
                        'price': 79.99,
                        'category': 'Electronics',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Fitbit Versa 3 Smartwatch',
                        'description': 'Fitness smartwatch with GPS, heart rate monitor, and 6+ day battery life. Includes extra bands.',
                        'price': 149.99,
                        'category': 'Electronics',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    
                    # Clothing (10 items)
                    {
                        'title': 'Vintage Levi\'s Denim Jacket',
                        'description': 'Classic Levi\'s denim jacket from the 90s. Size M. Perfect vintage condition with authentic fading.',
                        'price': 65.00,
                        'category': 'Clothing',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Nike Air Jordan 1 Sneakers',
                        'description': 'Authentic Nike Air Jordan 1 in size 10. Good condition with minimal wear. Classic colorway.',
                        'price': 120.00,
                        'category': 'Clothing',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Patagonia Fleece Jacket',
                        'description': 'Patagonia Better Sweater fleece jacket in navy blue. Size L. Excellent for outdoor activities.',
                        'price': 85.00,
                        'category': 'Clothing',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Designer Silk Scarf',
                        'description': 'Beautiful silk scarf with floral pattern. 100% silk, perfect for adding elegance to any outfit.',
                        'price': 45.00,
                        'category': 'Clothing',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Wool Winter Coat',
                        'description': 'Warm wool winter coat in charcoal gray. Size M. Perfect for cold weather, barely worn.',
                        'price': 95.00,
                        'category': 'Clothing',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Vintage Band T-Shirt',
                        'description': 'Authentic vintage band t-shirt from the 80s. Size L. Soft cotton with original graphics.',
                        'price': 35.00,
                        'category': 'Clothing',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Leather Handbag',
                        'description': 'Genuine leather handbag in brown. Multiple compartments, perfect for daily use. Shows minimal wear.',
                        'price': 75.00,
                        'category': 'Clothing',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Cashmere Sweater',
                        'description': '100% cashmere sweater in cream color. Size S. Incredibly soft and warm, perfect for winter.',
                        'price': 110.00,
                        'category': 'Clothing',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Running Shoes Adidas',
                        'description': 'Adidas Ultraboost running shoes in size 9. Great for running and casual wear. Comfortable and supportive.',
                        'price': 89.00,
                        'category': 'Clothing',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Formal Dress Shirt',
                        'description': 'White formal dress shirt, size 16/34. Perfect for business or formal occasions. Wrinkle-resistant fabric.',
                        'price': 25.00,
                        'category': 'Clothing',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    
                    # Books (10 items)
                    {
                        'title': 'The Great Gatsby - F. Scott Fitzgerald',
                        'description': 'Classic American novel in excellent condition. Paperback edition with minimal wear on pages.',
                        'price': 8.99,
                        'category': 'Books',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Programming Cookbook - Python',
                        'description': 'Comprehensive Python programming guide with practical examples. Great for beginners and intermediate programmers.',
                        'price': 35.00,
                        'category': 'Books',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Harry Potter Complete Series',
                        'description': 'Complete set of Harry Potter books 1-7. Paperback editions in good condition. Perfect for fans or new readers.',
                        'price': 45.00,
                        'category': 'Books',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Atomic Habits - James Clear',
                        'description': 'Bestselling self-help book about building good habits. Hardcover edition, like new condition.',
                        'price': 18.99,
                        'category': 'Books',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Cookbook - Mediterranean Cuisine',
                        'description': 'Beautiful cookbook with over 200 Mediterranean recipes. Full-color photos and easy-to-follow instructions.',
                        'price': 22.00,
                        'category': 'Books',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'The Art of War - Sun Tzu',
                        'description': 'Classic strategy book, leather-bound edition. Timeless wisdom for business and life.',
                        'price': 15.99,
                        'category': 'Books',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'National Geographic Atlas',
                        'description': 'Large format world atlas with detailed maps and geographical information. Perfect for students or travelers.',
                        'price': 28.00,
                        'category': 'Books',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Sapiens - Yuval Noah Harari',
                        'description': 'Fascinating book about human history and evolution. Paperback edition in very good condition.',
                        'price': 16.99,
                        'category': 'Books',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Children\'s Picture Book Collection',
                        'description': 'Set of 15 children\'s picture books for ages 3-8. Classic stories including fairy tales and modern favorites.',
                        'price': 32.00,
                        'category': 'Books',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Photography Manual - Digital SLR',
                        'description': 'Complete guide to digital SLR photography. Covers techniques, composition, and post-processing.',
                        'price': 24.99,
                        'category': 'Books',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    
                    # Furniture (10 items)
                    {
                        'title': 'Wooden Coffee Table',
                        'description': 'Beautiful handcrafted oak coffee table. 48" x 24" with lower shelf. Minor scratches but very sturdy.',
                        'price': 120.00,
                        'category': 'Furniture',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Leather Office Chair',
                        'description': 'Executive leather office chair with ergonomic design. Adjustable height and tilt. Very comfortable.',
                        'price': 185.00,
                        'category': 'Furniture',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Vintage Bookshelf',
                        'description': 'Solid wood bookshelf with 5 shelves. 72" tall x 36" wide. Perfect for books, decor, or storage.',
                        'price': 95.00,
                        'category': 'Furniture',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Dining Table Set',
                        'description': 'Round dining table with 4 chairs. Seats 4-6 people comfortably. Mahogany finish, excellent condition.',
                        'price': 299.00,
                        'category': 'Furniture',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Queen Size Bed Frame',
                        'description': 'Modern platform bed frame in walnut finish. Queen size, includes headboard. Easy assembly.',
                        'price': 225.00,
                        'category': 'Furniture',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Antique Dresser',
                        'description': 'Beautiful antique dresser with 6 drawers and mirror. Solid wood construction, refinished.',
                        'price': 175.00,
                        'category': 'Furniture',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Comfortable Armchair',
                        'description': 'Upholstered armchair in gray fabric. Perfect for reading corner or living room. Very comfortable.',
                        'price': 145.00,
                        'category': 'Furniture',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'TV Stand Entertainment Center',
                        'description': 'Modern TV stand with storage compartments. Fits TVs up to 65". Cable management included.',
                        'price': 89.00,
                        'category': 'Furniture',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Kitchen Island Cart',
                        'description': 'Mobile kitchen island with butcher block top. Includes storage and towel rack. Great for extra prep space.',
                        'price': 135.00,
                        'category': 'Furniture',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Outdoor Patio Set',
                        'description': 'Weather-resistant patio furniture set. Table and 4 chairs, perfect for outdoor dining.',
                        'price': 199.00,
                        'category': 'Furniture',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    
                    # Toys (10 items)
                    {
                        'title': 'LEGO Creator Expert Set',
                        'description': 'Large LEGO Creator Expert building set with 2000+ pieces. Complete with instructions and original box.',
                        'price': 89.99,
                        'category': 'Toys',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1337247/pexels-photo-1337247.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Remote Control Drone',
                        'description': 'Beginner-friendly RC drone with camera. 15-minute flight time, includes extra batteries and carrying case.',
                        'price': 65.00,
                        'category': 'Toys',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1337247/pexels-photo-1337247.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Barbie Dreamhouse Playset',
                        'description': 'Large Barbie Dreamhouse with furniture and accessories. 3 stories, elevator, and lights. Hours of fun!',
                        'price': 125.00,
                        'category': 'Toys',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1337247/pexels-photo-1337247.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Board Game Collection',
                        'description': 'Set of 8 classic board games including Monopoly, Scrabble, and Clue. Perfect for family game nights.',
                        'price': 45.00,
                        'category': 'Toys',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1337247/pexels-photo-1337247.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Electric Ride-On Car',
                        'description': 'Kids electric car with working lights and sounds. For ages 3-8, includes charger and remote control.',
                        'price': 199.00,
                        'category': 'Toys',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1337247/pexels-photo-1337247.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Wooden Train Set',
                        'description': 'Complete wooden train set with tracks, bridges, and buildings. Compatible with major brands.',
                        'price': 55.00,
                        'category': 'Toys',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1337247/pexels-photo-1337247.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Action Figure Collection',
                        'description': 'Set of 12 superhero action figures with accessories. Perfect for imaginative play and collecting.',
                        'price': 35.00,
                        'category': 'Toys',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1337247/pexels-photo-1337247.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Educational Tablet for Kids',
                        'description': 'Learning tablet with educational games and apps. Ages 3-9, durable case included.',
                        'price': 79.99,
                        'category': 'Toys',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1337247/pexels-photo-1337247.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Art Supply Kit',
                        'description': 'Complete art set with crayons, markers, colored pencils, and paper. Perfect for creative kids.',
                        'price': 25.00,
                        'category': 'Toys',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1337247/pexels-photo-1337247.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Puzzle Collection',
                        'description': 'Set of 6 jigsaw puzzles ranging from 100-1000 pieces. Various themes including animals and landscapes.',
                        'price': 28.00,
                        'category': 'Toys',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1337247/pexels-photo-1337247.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    
                    # Sports (10 items)
                    {
                        'title': 'Mountain Bike - Trek',
                        'description': 'Trek mountain bike with 21-speed transmission. Great for trails and city riding. Recently serviced.',
                        'price': 299.00,
                        'category': 'Sports',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Golf Club Set',
                        'description': 'Complete golf club set with bag. Includes driver, irons, wedges, and putter. Perfect for beginners.',
                        'price': 189.00,
                        'category': 'Sports',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Tennis Racket Wilson Pro',
                        'description': 'Professional Wilson tennis racket with grip tape. Excellent for intermediate to advanced players.',
                        'price': 75.00,
                        'category': 'Sports',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Yoga Mat and Accessories',
                        'description': 'Premium yoga mat with blocks, strap, and carrying bag. Non-slip surface, perfect for home practice.',
                        'price': 45.00,
                        'category': 'Sports',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Basketball Hoop Portable',
                        'description': 'Adjustable height basketball hoop (7-10 feet). Perfect for driveway or backyard. Includes basketball.',
                        'price': 149.00,
                        'category': 'Sports',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Dumbbells Set',
                        'description': 'Adjustable dumbbell set 5-50 lbs per dumbbell. Space-saving design with quick weight changes.',
                        'price': 199.00,
                        'category': 'Sports',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Skateboard Complete',
                        'description': 'Complete skateboard setup with quality trucks and wheels. Great for beginners and street skating.',
                        'price': 65.00,
                        'category': 'Sports',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Swimming Goggles and Gear',
                        'description': 'Professional swimming goggles, swim cap, and kickboard. Perfect for pool training and fitness.',
                        'price': 35.00,
                        'category': 'Sports',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Soccer Ball and Cleats',
                        'description': 'Official size soccer ball and cleats (size 9). Perfect for recreational play and practice.',
                        'price': 55.00,
                        'category': 'Sports',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Camping Backpack',
                        'description': '65L hiking backpack with rain cover. Perfect for multi-day camping trips and hiking adventures.',
                        'price': 89.00,
                        'category': 'Sports',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    
                    # Home & Garden (10 items)
                    {
                        'title': 'Garden Tool Set',
                        'description': 'Complete garden tool set with shovel, rake, pruners, and trowel. Perfect for gardening enthusiasts.',
                        'price': 45.00,
                        'category': 'Home & Garden',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Outdoor String Lights',
                        'description': '48ft LED string lights, weatherproof. Perfect for patio, garden, or party decoration.',
                        'price': 25.00,
                        'category': 'Home & Garden',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Ceramic Planter Set',
                        'description': 'Set of 6 ceramic planters in various sizes. Drainage holes included, perfect for indoor plants.',
                        'price': 35.00,
                        'category': 'Home & Garden',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Pressure Washer Electric',
                        'description': 'Electric pressure washer 1800 PSI. Great for cleaning driveways, decks, and outdoor furniture.',
                        'price': 125.00,
                        'category': 'Home & Garden',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Lawn Mower Push Type',
                        'description': 'Manual push lawn mower, eco-friendly and quiet. Perfect for small to medium lawns.',
                        'price': 89.00,
                        'category': 'Home & Garden',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Outdoor Fire Pit',
                        'description': 'Steel fire pit with cooking grate and spark screen. Perfect for backyard gatherings.',
                        'price': 95.00,
                        'category': 'Home & Garden',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Garden Hose with Nozzle',
                        'description': '50ft expandable garden hose with spray nozzle. Lightweight and easy to store.',
                        'price': 28.00,
                        'category': 'Home & Garden',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Patio Umbrella',
                        'description': '9ft patio umbrella with tilt function. UV protection fabric, includes base weight.',
                        'price': 65.00,
                        'category': 'Home & Garden',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Indoor Plant Collection',
                        'description': 'Set of 5 low-maintenance indoor plants including snake plant and pothos. Includes care instructions.',
                        'price': 45.00,
                        'category': 'Home & Garden',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Outdoor Thermometer Station',
                        'description': 'Weather station with temperature, humidity, and barometric pressure. Solar powered with display.',
                        'price': 55.00,
                        'category': 'Home & Garden',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    
                    # Other (10 items)
                    {
                        'title': 'Vintage Vinyl Record Collection',
                        'description': 'Collection of 50 vintage vinyl records from the 60s-80s. Various genres including rock, jazz, and classical.',
                        'price': 125.00,
                        'category': 'Other',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1389429/pexels-photo-1389429.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Sewing Machine Singer',
                        'description': 'Singer sewing machine with multiple stitch patterns. Perfect for beginners and hobbyists.',
                        'price': 89.00,
                        'category': 'Other',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1389429/pexels-photo-1389429.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Musical Keyboard Yamaha',
                        'description': '61-key Yamaha keyboard with built-in rhythms and sounds. Includes stand and power adapter.',
                        'price': 149.00,
                        'category': 'Other',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1389429/pexels-photo-1389429.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Toolbox with Hand Tools',
                        'description': 'Complete toolbox with screwdrivers, wrenches, hammer, and measuring tools. Perfect for home repairs.',
                        'price': 65.00,
                        'category': 'Other',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1389429/pexels-photo-1389429.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Antique Jewelry Box',
                        'description': 'Beautiful wooden jewelry box with velvet interior. Multiple compartments and mirror.',
                        'price': 45.00,
                        'category': 'Other',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1389429/pexels-photo-1389429.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Pet Carrier Large',
                        'description': 'Large pet carrier suitable for dogs up to 70 lbs. Airline approved with comfortable padding.',
                        'price': 55.00,
                        'category': 'Other',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1389429/pexels-photo-1389429.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Craft Supply Organizer',
                        'description': 'Large craft organizer with multiple drawers and compartments. Perfect for scrapbooking and crafts.',
                        'price': 35.00,
                        'category': 'Other',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1389429/pexels-photo-1389429.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Telescope Beginner',
                        'description': 'Beginner telescope with tripod and eyepieces. Great for stargazing and moon observation.',
                        'price': 95.00,
                        'category': 'Other',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1389429/pexels-photo-1389429.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Luggage Set 3-Piece',
                        'description': 'Matching 3-piece luggage set with wheels. Perfect for travel, various sizes included.',
                        'price': 85.00,
                        'category': 'Other',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1389429/pexels-photo-1389429.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Wall Art Canvas Set',
                        'description': 'Set of 3 canvas wall art pieces with nature themes. Ready to hang, perfect for living room.',
                        'price': 39.00,
                        'category': 'Other',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1389429/pexels-photo-1389429.jpeg?auto=compress&cs=tinysrgb&w=400']
                    }
                ]
                
                for product_data in sample_products:
                    product = Product(
                        title=product_data['title'],
                        description=product_data['description'],
                        price=product_data['price'],
                        category=product_data['category'],
                        condition=product_data['condition'],
                        images=json.dumps(product_data['images']),
                        seller_id=seller.id,
                        seller_name=seller.username,
                        availability=True
                    )
                    db.session.add(product)
                
                print("📦 Created sample products")
        
        db.session.commit()
        print("💾 Sample data committed to database")
        
    except Exception as e:
        print(f"⚠️  Sample data creation error: {e}")
        db.session.rollback()

# Routes

# Database initialization route (for debugging)
@app.route('/api/init-db', methods=['POST'])
def init_db_route():
    """Manually initialize database - for debugging only"""
    try:
        with app.app_context():
            # Drop and recreate all tables
            db.drop_all()
            db.create_all()
            
            # Create sample data
            create_sample_data()
            
            return jsonify({'message': 'Database initialized successfully'}), 200
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Registration route (step 1 - send OTP)
@app.route('/api/auth/register', methods=['POST'])
def register():
    try:
        # Ensure tables exist before registration
        if not check_and_create_tables():
            return jsonify({'error': 'Database initialization failed'}), 500
            
        data = request.get_json()
        email = data.get('email')
        username = data.get('username')
        password = data.get('password')
        user_type = data.get('role', 'buyer')  # 'buyer' or 'seller'
        
        if not all([email, username, password, user_type]):
            return jsonify({'error': 'All fields are required'}), 400
        
        if user_type not in ['buyer', 'seller']:
            return jsonify({'error': 'Invalid user type'}), 400
        
        # Check if email already exists in either table
        existing_buyer = Buyer.query.filter_by(email=email).first()
        existing_seller = Seller.query.filter_by(email=email).first()
        
        if existing_buyer or existing_seller:
            return jsonify({'error': 'Email already registered'}), 400
        
        # Generate OTP
        otp = generate_otp()
        expires_at = datetime.utcnow() + timedelta(minutes=10)
        
        # Store temporary user data
        temp_user_data = {
            'email': email,
            'username': username,
            'password': password,
            'user_type': user_type,
            **{k: v for k, v in data.items() if k not in ['email', 'username', 'password', 'role']}
        }
        
        # Delete any existing verification for this email
        EmailVerification.query.filter_by(email=email).delete()
        
        # Create new verification record
        verification = EmailVerification(
            email=email,
            otp=otp,
            user_type=user_type,
            temp_user_data=json.dumps(temp_user_data),
            expires_at=expires_at
        )
        
        db.session.add(verification)
        db.session.commit()
        
        # Send verification email
        if send_verification_email(email, otp, username):
            return jsonify({
                'message': 'Verification code sent to your email',
                'email': email
            }), 200
        else:
            return jsonify({'error': 'Failed to send verification email'}), 500
            
    except Exception as e:
        print(f"Registration error: {e}")
        return jsonify({'error': str(e)}), 500

# Email verification route (step 2 - verify OTP and create user)
@app.route('/api/auth/verify-email', methods=['POST'])
def verify_email():
    try:
        data = request.get_json()
        email = data.get('email')
        otp = data.get('otp')
        
        if not all([email, otp]):
            return jsonify({'error': 'Email and OTP are required'}), 400
        
        # Find verification record
        verification = EmailVerification.query.filter_by(
            email=email,
            otp=otp,
            is_used=False
        ).first()
        
        if not verification:
            return jsonify({'error': 'Invalid or expired OTP'}), 400
        
        if verification.expires_at < datetime.utcnow():
            return jsonify({'error': 'OTP has expired'}), 400
        
        # Parse user data
        user_data = json.loads(verification.temp_user_data)
        user_type = user_data['user_type']
        
        # Create user based on type
        if user_type == 'buyer':
            user = Buyer(
                email=user_data['email'],
                username=user_data['username'],
                password_hash=generate_password_hash(user_data['password']),
                phone=user_data.get('phone'),
                address=user_data.get('address'),
                is_verified=True
            )
        else:  # seller
            user = Seller(
                email=user_data['email'],
                username=user_data['username'],
                password_hash=generate_password_hash(user_data['password']),
                phone=user_data.get('phone'),
                address=user_data.get('address'),
                business_name=user_data.get('business_name'),
                business_description=user_data.get('business_description'),
                business_address=user_data.get('business_address'),
                is_verified=True
            )
        
        db.session.add(user)
        
        # Mark verification as used
        verification.is_used = True
        
        db.session.commit()
        
        # Create session
        session['user_id'] = user.id
        session['user_type'] = user_type
        session.permanent = True
        
        return jsonify({
            'message': 'Email verified successfully',
            'user': user.to_dict()
        }), 201
        
    except Exception as e:
        print(f"Verification error: {e}")
        return jsonify({'error': str(e)}), 500

# Resend OTP route
@app.route('/api/auth/resend-otp', methods=['POST'])
def resend_otp():
    try:
        data = request.get_json()
        email = data.get('email')
        
        if not email:
            return jsonify({'error': 'Email is required'}), 400
        
        # Find existing verification
        verification = EmailVerification.query.filter_by(
            email=email,
            is_used=False
        ).first()
        
        if not verification:
            return jsonify({'error': 'No pending verification found'}), 400
        
        # Generate new OTP
        new_otp = generate_otp()
        verification.otp = new_otp
        verification.expires_at = datetime.utcnow() + timedelta(minutes=10)
        
        db.session.commit()
        
        # Parse user data to get username
        user_data = json.loads(verification.temp_user_data)
        username = user_data['username']
        
        # Send new verification email
        if send_verification_email(email, new_otp, username):
            return jsonify({'message': 'New verification code sent'}), 200
        else:
            return jsonify({'error': 'Failed to send verification email'}), 500
            
    except Exception as e:
        print(f"Resend OTP error: {e}")
        return jsonify({'error': str(e)}), 500

# Login route
@app.route('/api/auth/login', methods=['POST'])
def login():
    try:
        # Ensure tables exist before attempting login
        if not check_and_create_tables():
            return jsonify({'error': 'Database initialization failed'}), 500
        
        data = request.get_json()
        email = data.get('email')
        password = data.get('password')
        
        if not all([email, password]):
            return jsonify({'error': 'Email and password are required'}), 400
        
        # Check in both buyer and seller tables
        user = None
        user_type = None
        
        buyer = Buyer.query.filter_by(email=email).first()
        if buyer:
            user = buyer
            user_type = 'buyer'
        else:
            seller = Seller.query.filter_by(email=email).first()
            if seller:
                user = seller
                user_type = 'seller'
        
        if not user:
            return jsonify({'error': 'Invalid credentials'}), 401
        
        if not user.is_verified:
            return jsonify({'error': 'Please verify your email first'}), 401
        
        if not check_password_hash(user.password_hash, password):
            return jsonify({'error': 'Invalid credentials'}), 401
        
        # Create session
        session['user_id'] = user.id
        session['user_type'] = user_type
        session.permanent = True
        
        return jsonify({
            'user': user.to_dict(),
            'message': 'Login successful'
        }), 200
        
    except Exception as e:
        print(f"Login error: {e}")
        return jsonify({'error': str(e)}), 500

# Logout route
@app.route('/api/auth/logout', methods=['POST'])
@login_required
def logout():
    try:
        session.clear()
        return jsonify({'message': 'Logout successful'}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Get current user profile
@app.route('/api/auth/profile', methods=['GET'])
@login_required
def get_profile():
    try:
        user = get_current_user()
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        return jsonify({'user': user.to_dict()}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Update user profile
@app.route('/api/auth/profile', methods=['PUT'])
@login_required
def update_profile():
    try:
        user = get_current_user()
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        data = request.get_json()
        
        # Update common fields
        if 'username' in data:
            user.username = data['username']
        if 'phone' in data:
            user.phone = data['phone']
        if 'address' in data:
            user.address = data['address']
        
        # Update seller-specific fields
        if session['user_type'] == 'seller':
            if 'business_name' in data:
                user.business_name = data['business_name']
            if 'business_description' in data:
                user.business_description = data['business_description']
            if 'business_address' in data:
                user.business_address = data['business_address']
        
        user.updated_at = datetime.utcnow()
        db.session.commit()
        
        return jsonify({'user': user.to_dict()}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Product routes
@app.route('/api/products', methods=['GET'])
def get_products():
    try:
        category = request.args.get('category')
        products = get_products_by_category(category)
        
        # Convert to frontend format
        formatted_products = []
        for product in products:
            formatted_product = {
                'id': product['id'],
                'title': product['title'],
                'description': product['description'],
                'price': product['price'],
                'category': product['category'],
                'images': product['images'],
                'sellerId': product['seller_id'],
                'sellerName': product['seller_name'],
                'condition': product['condition'],
                'availability': product['availability'],
                'createdAt': datetime.now().isoformat() + 'Z',
                'updatedAt': datetime.now().isoformat() + 'Z'
            }
            formatted_products.append(formatted_product)
        
        if category:
            return jsonify({'products': formatted_products})
        
        return jsonify({'products': formatted_products})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/products/<product_id>', methods=['GET'])
def get_product_by_id_route(product_id):
    try:
        product = get_product_by_id(product_id)
        if not product:
            return jsonify({'error': 'Product not found'}), 404
        
        # Convert to frontend format
        formatted_product = {
            'id': product['id'],
            'title': product['title'],
            'description': product['description'],
            'price': product['price'],
            'category': product['category'],
            'images': product['images'],
            'sellerId': product['seller_id'],
            'sellerName': product['seller_name'],
            'condition': product['condition'],
            'availability': product['availability'],
            'createdAt': datetime.now().isoformat() + 'Z',
            'updatedAt': datetime.now().isoformat() + 'Z'
        }
        
        return jsonify({'product': formatted_product})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/products/search', methods=['GET'])
def search_products_route():
    try:
        query = request.args.get('q', '')
        products = search_products(query)
        
        # Convert to frontend format
        formatted_products = []
        for product in products:
            formatted_product = {
                'id': product['id'],
                'title': product['title'],
                'description': product['description'],
                'price': product['price'],
                'category': product['category'],
                'images': product['images'],
                'sellerId': product['seller_id'],
                'sellerName': product['seller_name'],
                'condition': product['condition'],
                'availability': product['availability'],
                'createdAt': datetime.now().isoformat() + 'Z',
                'updatedAt': datetime.now().isoformat() + 'Z'
            }
            formatted_products.append(formatted_product)
        
        return jsonify({'products': formatted_products})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/products', methods=['POST'])
@seller_required
def create_product():
    try:
        user = get_current_user()
        if not user:
            return jsonify({'error': 'Seller not found'}), 404
        
        data = request.get_json()
        
        product = Product(
            title=data['title'],
            description=data['description'],
            price=float(data['price']),
            category=data['category'],
            condition=data['condition'],
            images=json.dumps(data.get('images', [])),
            seller_id=user.id,
            seller_name=user.username,
            availability=data.get('availability', True)
        )
        
        db.session.add(product)
        db.session.commit()
        
        return jsonify({'product': product.to_dict()}), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/products/my-listings', methods=['GET'])
@seller_required
def get_my_listings():
    try:
        user_id = session['user_id']
        products = Product.query.filter_by(seller_id=user_id).all()
        products_dict = [product.to_dict() for product in products]
        
        return jsonify({'products': products_dict}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/products/<int:product_id>', methods=['DELETE'])
@seller_required
def delete_product(product_id):
    try:
        user_id = session['user_id']
        product = Product.query.filter_by(id=product_id, seller_id=user_id).first()
        
        if not product:
            return jsonify({'error': 'Product not found or unauthorized'}), 404
        
        db.session.delete(product)
        db.session.commit()
        
        return jsonify({'message': 'Product deleted successfully'}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/products/ai-search', methods=['POST'])
def ai_search_products():
    try:
        data = request.get_json()
        query = data.get('query', '')
        
        # Use search functionality (in production, this would use AI)
        products = search_products(query)
        
        # Convert to frontend format
        formatted_products = []
        for product in products:
            formatted_product = {
                'id': product['id'],
                'title': product['title'],
                'description': product['description'],
                'price': product['price'],
                'category': product['category'],
                'images': product['images'],
                'sellerId': product['seller_id'],
                'sellerName': product['seller_name'],
                'condition': product['condition'],
                'availability': product['availability'],
                'createdAt': datetime.now().isoformat() + 'Z',
                'updatedAt': datetime.now().isoformat() + 'Z'
            }
            formatted_products.append(formatted_product)
        
        return jsonify({'products': formatted_products})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Order routes
@app.route('/api/orders', methods=['POST'])
@buyer_required
def create_order():
    try:
        user_id = session['user_id']
        data = request.get_json()
        
        order = Order(
            buyer_id=user_id,
            items=json.dumps(data['items']),
            total=float(data['total']),
            status='pending',
            shipping_address=data.get('shipping_address'),
            payment_method=data.get('payment_method')
        )
        
        db.session.add(order)
        db.session.commit()
        
        return jsonify({'order': order.to_dict()}), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/orders/my-orders', methods=['GET'])
@buyer_required
def get_my_orders():
    try:
        user_id = session['user_id']
        orders = Order.query.filter_by(buyer_id=user_id).all()
        orders_dict = [order.to_dict() for order in orders]
        
        return jsonify({'orders': orders_dict}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Health check route
@app.route('/api/health', methods=['GET'])
def health_check():
    try:
        with app.app_context():
            inspector = db.inspect(db.engine)
            tables = inspector.get_table_names()
            tables_exist = len(tables) > 0
            
            # Try to query tables to ensure they're working
            try:
                buyer_count = Buyer.query.count() if 'buyers' in tables else 0
                seller_count = Seller.query.count() if 'sellers' in tables else 0
                product_count = Product.query.count() if 'products' in tables else 0
                order_count = Order.query.count() if 'orders' in tables else 0
            except Exception as query_error:
                print(f"Query error in health check: {query_error}")
                buyer_count = seller_count = product_count = order_count = -1
                
    except Exception as e:
        print(f"Health check error: {e}")
        tables = []
        tables_exist = False
        buyer_count = seller_count = product_count = order_count = -1
        
    return jsonify({
        'status': 'healthy',
        'database': 'SQLite',
        'database_file': 'ecofinds.db',
        'tables_exist': tables_exist,
        'available_tables': tables,
        'data_counts': {
            'buyers': buyer_count,
            'sellers': seller_count,
            'products': product_count,
            'orders': order_count
        },
        'authentication': 'Session-based',
        'email_service': 'SMTP',
        'timestamp': datetime.utcnow().isoformat()
    }), 200

# Additional debugging routes
@app.route('/api/debug/tables', methods=['GET'])
def debug_tables():
    """Debug route to check table status"""
    try:
        with app.app_context():
            inspector = db.inspect(db.engine)
            tables = inspector.get_table_names()
            
            table_info = {}
            for table in tables:
                try:
                    columns = inspector.get_columns(table)
                    table_info[table] = {
                        'columns': [col['name'] for col in columns],
                        'column_count': len(columns)
                    }
                except Exception as e:
                    table_info[table] = {'error': str(e)}
            
            return jsonify({
                'database_file': 'ecofinds.db',
                'tables': tables,
                'table_details': table_info,
                'total_tables': len(tables)
            }), 200
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Create app context manager for database operations
def ensure_tables():
    """Ensure all tables exist"""
    try:
        with app.app_context():
            db.create_all()
            print("✅ Tables ensured")
            return True
    except Exception as e:
        print(f"❌ Error ensuring tables: {e}")
        return False

if __name__ == '__main__':
    print("🌱 Starting EcoFinds Backend Server...")
    
    # Initialize database with proper error handling
    with app.app_context():
        try:
            print("🔧 Initializing database...")
            
            # Check if database file exists
            if os.path.exists('ecofinds.db'):
                print("📄 Database file exists")
            else:
                print("📄 Creating new database file")
            
            # Create all tables
            db.create_all()
            print("✅ Database tables created/verified")
            
            # Verify tables were created
            inspector = db.inspect(db.engine)
            tables = inspector.get_table_names()
            print(f"📋 Available tables: {', '.join(tables)}")
            
            if not tables:
                print("⚠️  No tables found! Attempting force creation...")
                db.drop_all()
                db.create_all()
                
                # Check again
                inspector = db.inspect(db.engine)
                tables = inspector.get_table_names()
                if tables:
                    print(f"✅ Force creation successful: {', '.join(tables)}")
                else:
                    print("❌ Force creation failed - no tables created")
                    exit(1)
            
            # Create sample data if tables are empty
            try:
                if tables:
                    create_sample_data()
            except Exception as sample_error:
                print(f"⚠️  Sample data creation failed: {sample_error}")
                
        except Exception as e:
            print(f"❌ Database initialization failed: {e}")
            exit(1)
    
    print("📡 Server will be available at: http://localhost:5000")
    print("🔗 Frontend should connect to: http://localhost:5000/api")
    print("💾 Using SQLite database: ecofinds.db")
    print("🔐 Using session-based authentication")
    print("📧 Email verification enabled with SMTP")
    print("🏥 Health check: http://localhost:5000/api/health")
    print("🔧 Debug tables: http://localhost:5000/api/debug/tables")
    print("🔧 Manual DB init: POST http://localhost:5000/api/init-db")
    print("🛑 Press CTRL+C to stop the server")
    print("-" * 50)
    
    app.run(debug=True, port=5000)