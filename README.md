# ShopEasy - AI-Based E-Commerce Platform (MERN + Python AI)

Idhu oru Amazon-madhiri e-commerce website. Backend Node.js/Express + MongoDB,
Frontend React.js, AI features (recommendation + smart search) Python FastAPI la irukku.

## 📁 Project Structure
```
ecommerce-project/
├── server/          -> Node.js + Express + MongoDB backend
├── ai-service/      -> Python FastAPI AI microservice (recommendation + smart search)
└── client/          -> React frontend (Vite)
```

## ⚙️ Prerequisites (Install First)
- Node.js (v18+) -> https://nodejs.org
- Python (v3.10+) -> https://python.org
- MongoDB (local or MongoDB Atlas free cloud account) -> https://www.mongodb.com/try/download/community
  OR use free Atlas cluster: https://www.mongodb.com/cloud/atlas

## 🚀 Step-by-Step Setup

### 1) Backend (Node.js) Setup
```bash
cd server
npm install
cp .env.example .env
# .env file open panni MONGO_URI, JWT_SECRET set pannunga
npm run seed      # sample products database la insert aagum
npm run dev        # server start aagum -> http://localhost:5000
```

### 2) AI Service (Python FastAPI) Setup
Open a NEW terminal:
```bash
cd ai-service
python -m venv venv
# Windows: venv\Scripts\activate
# Mac/Linux: source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn main:app --reload --port 8000
```
AI service run aagum -> http://localhost:8000

### 3) Frontend (React) Setup
Open ANOTHER new terminal:
```bash
cd client
npm install
npm run dev
```
Frontend run aagum -> http://localhost:3000

## ✅ Now Everything is Connected!
- React (3000) --> Node.js API (5000) --> MongoDB
- Node.js (5000) --> Python AI Service (8000) --> back to Node --> React

## 🧠 AI Features Explained
1. **Product Recommendation** (`/api/ai/recommend/:productId`)
   - TF-IDF (word importance scoring) + Cosine Similarity (similarity measurement formula)
   - Product oda name+category+description vachu, similar products-a find pannum
2. **Smart Search** (`/api/ai/search?q=...`)
   - NLP-based search — "cheap red shoes" nu type panna, best matching products kudukum
   - Plain keyword match-a vida better, because it understands word importance

## 🔑 Features Implemented
- ✅ User signup/login with JWT authentication + bcrypt password hashing
- ✅ Role-based authorization (customer/admin)
- ✅ Product listing, search, filter (category/price), sort
- ✅ AI-powered recommendation and smart search
- ✅ Shopping cart (add/update/remove)
- ✅ Wishlist
- ✅ Order placement + order history/tracking (Placed → Shipped → Delivered)
- ✅ Responsive UI (mobile + desktop)
- ⬜ Payment gateway (Razorpay/Stripe) - optional, not yet integrated (can be added later)

## 🔮 Future Enhancements

The following upgrades are planned to enhance the ShopEasy web application:

* **Advanced AI-Powered Product Recommendations**: Upgrade the Python FastAPI microservice to implement collaborative filtering and deep learning models to deliver personalized product suggestions directly on the user's web dashboard.
* **AI-Based Smart Product Search**: Implement semantic search using dense vector embeddings (e.g., Sentence Transformers or OpenAI API) stored in MongoDB Atlas Vector Search or a dedicated vector database to understand user search intent on the web storefront.
* **Online Payment Gateway Integration**: Integrate Stripe or Razorpay APIs into the MERN backend and React web client to support secure, seamless online checkouts and electronic payments.
* **Admin Dashboard**: Build a comprehensive web administration panel within the React client for managing inventory, viewing detailed logs, and overseeing customer orders and user accounts.
* **Real-Time Order Tracking**: Add real-time communication between the Node.js server and the React client using WebSockets (Socket.io) to provide instant order status updates (e.g., Placed, Shipped, Delivered) on the web UI.
* **Product Reviews and Ratings**: Implement interactive web components allowing authenticated customers to submit ratings, write text reviews, and upload product images to product details pages.
* **Sales and Customer Analytics**: Build analytics visualizations (e.g., using Recharts or Chart.js) on the admin dashboard to monitor sales metrics, revenue growth, customer acquisition, and platform usage trends.
* **Email Notifications**: Integrate email services (e.g., Nodemailer, SendGrid, or Mailgun) to automatically send transactional emails for account verification, order confirmations, and shipment updates to users.
* **Discount Coupons and Promotional Offers**: Create backend schema and frontend inputs for promo code verification, allowing administrators to issue discount codes and promotional campaigns applied at checkout.
* **Improved Responsive Design and Accessibility**: Enhance the CSS/UI layout for high accessibility (WCAG compliance, ARIA attributes, semantic markup, and keyboard-navigable pages) and perfect responsiveness across all desktop, tablet, and mobile web browsers.

## 📝 Notes
- Idhu oru **learning/project-submission** ready base. Neenga admin panel,
  payment gateway, image upload (Cloudinary) madhiri features add pannalam.
- Frontend la Tailwind venumna, `npm install -D tailwindcss postcss autoprefixer` pannunga.
