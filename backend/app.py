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
                    {
                        'title': 'Vintage MacBook Pro 13"',
                        'description': 'Well-maintained MacBook Pro from 2019. Perfect for students and professionals. Includes original charger.',
                        'price': 899.99,
                        'category': 'Electronics',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Sustainable Cotton Jacket',
                        'description': 'Organic cotton jacket in excellent condition. Size M. Perfect for casual wear.',
                        'price': 45.00,
                        'category': 'Clothing',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Wooden Coffee Table',
                        'description': 'Beautiful handcrafted wooden coffee table. Minor scratches but very sturdy.',
                        'price': 120.00,
                        'category': 'Furniture',
                        'condition': 'fair',
                        'images': ['https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'iPhone 12 - Unlocked',
                        'description': 'iPhone 12 in great condition. 128GB storage, unlocked to all carriers. Screen protector applied.',
                        'price': 499.99,
                        'category': 'Electronics',
                        'condition': 'good',
                        'images': ['https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=400']
                    },
                    {
                        'title': 'Nintendo Switch Console',
                        'description': 'Nintendo Switch with Joy-Con controllers. Includes dock and all cables. Light usage.',
                        'price': 249.99,
                        'category': 'Electronics',
                        'condition': 'excellent',
                        'images': ['https://images.pexels.com/photos/1298601/pexels-photo-1298601.jpeg?auto=compress&cs=tinysrgb&w=400']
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
@login_required
def get_products():
    try:
        category = request.args.get('category', '')
        
        query = Product.query.filter_by(availability=True)
        
        if category:
            query = query.filter_by(category=category)
        
        products = query.all()
        products_dict = [product.to_dict() for product in products]
        
        return jsonify({'products': products_dict}), 200
        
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

# Search routes
@app.route('/api/products/search', methods=['GET'])
@login_required
def search_products():
    try:
        query = request.args.get('q', '')
        
        if not query:
            return jsonify({'products': []}), 200
        
        products = Product.query.filter(
            db.or_(
                Product.title.contains(query),
                Product.description.contains(query),
                Product.category.contains(query)
            ),
            Product.availability == True
        ).all()
        
        products_dict = [product.to_dict() for product in products]
        
        return jsonify({'products': products_dict}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/products/ai-search', methods=['POST'])
@login_required
def ai_search():
    try:
        data = request.get_json()
        query = data.get('query', '')
        
        if not query:
            return jsonify({'products': []}), 200
        
        # Simple AI search implementation
        all_products = Product.query.filter_by(availability=True).all()
        keywords = query.lower().split()
        scored_products = []
        
        for product in all_products:
            score = 0
            title_lower = product.title.lower()
            desc_lower = product.description.lower()
            category_lower = product.category.lower()
            
            for keyword in keywords:
                if keyword in title_lower:
                    score += 3
                if keyword in desc_lower:
                    score += 2
                if keyword in category_lower:
                    score += 4
            
            if score > 0:
                scored_products.append((product, score))
        
        scored_products.sort(key=lambda x: x[1], reverse=True)
        products_dict = [product.to_dict() for product, score in scored_products[:20]]
        
        return jsonify({
            'products': products_dict,
            'query': query,
            'ai_powered': True
        }), 200
        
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