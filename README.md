# 🏠 H&B Property Advisors - Full Stack Website

A complete property listing and management website for H&B Property Advisors, Lahore.

---

## 🚀 Features

### Admin Panel
- Secure admin login
- Add / Edit / Delete property listings
- Upload up to 10 photos per property
- Set property type (Rent / Sale)
- Set category (House, Apartment, Plot, Commercial, Villa, Shop)
- Set price, currency (PKR/USD), price label
- Set commission percentage + note
- Mark properties as Featured or Unavailable
- Full dashboard with stats

### User Panel
- Register & Login
- Browse all available properties
- Filter by type, category, city, search
- View full property details with images
- See commission amount calculated automatically
- One-click Call & WhatsApp buttons to contact advisor

---

## 📋 Setup Instructions

### 1. Install MongoDB
- Download from: https://www.mongodb.com/try/download/community
- Install and start the MongoDB service

### 2. Install Node.js
- Download from: https://nodejs.org (v16 or higher)

### 3. Install dependencies
```bash
cd hb-property
npm install
```

### 4. Configure settings in `.env`
```
MONGODB_URI=mongodb://localhost:27017/hb_property
JWT_SECRET=your_secret_key_here
SESSION_SECRET=your_session_secret
PORT=3000
ADMIN_EMAIL=admin@hbproperty.com
ADMIN_PASSWORD=admin123
```

### ⚠️ IMPORTANT - Update Phone Number
In these files, replace `923001234567` with your father's actual WhatsApp number:
- `public/dashboard.html` - line with `const PHONE = '...'` and contact-float buttons
- `public/property.html` - line with `const PHONE = '...'`
- `public/index.html` - contact-strip buttons

### 5. Start the server
```bash
npm start
```

### 6. Open in browser
```
http://localhost:3000
```

---

## 🔐 Default Login Credentials

**Admin:**
- Email: admin@hbproperty.com
- Password: admin123
- URL: http://localhost:3000/admin

**Users:** Can register at http://localhost:3000/login

---

## 📁 Project Structure

```
hb-property/
├── server.js              # Main Express server
├── .env                   # Config (edit this!)
├── models/
│   └── index.js          # MongoDB models
├── routes/
│   ├── auth.js           # Login/Register/Logout
│   └── properties.js     # Property CRUD
├── middleware/
│   └── auth.js           # JWT + session auth
└── public/
    ├── index.html        # Landing page
    ├── login.html        # Login & Register
    ├── dashboard.html    # User property browser
    ├── property.html     # Property detail page
    ├── admin.html        # Admin panel
    └── uploads/          # Property images (auto-created)
```

---

## 🌐 Deploying Online

To make the website accessible on the internet:

1. **VPS Hosting** (Recommended): DigitalOcean, Vultr, Linode (~$5/month)
2. **Railway.app** or **Render.com** - Free tier available
3. **MongoDB Atlas** - Free cloud database at mongodb.com/atlas

For domain name: Buy from Namecheap or GoDaddy (~$10/year)

---

## 📱 WhatsApp Integration

The website uses WhatsApp Web API links (wa.me). Users can click to directly message your father with property details pre-filled.

Format: `https://wa.me/PHONENUMBER?text=MESSAGE`
