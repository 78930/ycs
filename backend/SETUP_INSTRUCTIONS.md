# Quick Setup Guide

## Option 1: Automated Setup (Recommended)

Run this command in the `backend` folder:

```bash
npm run setup-env
```

The script will:
- Ask for your Gmail App Password
- Create the `.env` file automatically
- Configure everything for you

## Option 2: Manual Setup

1. Create a file named `.env` in the `backend` folder

2. Copy and paste this content (replace `YOUR_APP_PASSWORD` with your actual password):

```env
# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/multi-service

# Server Configuration
PORT=5000
HOST=0.0.0.0
NODE_ENV=development

# CORS Configuration
CORS_ORIGIN=http://localhost:5173,http://localhost:5174

# Admin Authentication
ADMIN_USER=admin
ADMIN_PASS=password

# Gmail Configuration for Contact Form Emails
GMAIL_USER=nallavikram333779@gmail.com
GMAIL_APP_PASSWORD=YOUR_APP_PASSWORD
CONTACT_EMAIL=nallavikram333779@gmail.com
```

## How to Get Your Gmail App Password

1. **Enable 2-Step Verification** (if not already):
   - Go to: https://myaccount.google.com/security
   - Click on "2-Step Verification" and follow the steps

2. **Generate App Password**:
   - Go to: https://myaccount.google.com/apppasswords
   - Select "Mail" as the app
   - Select "Other (Custom name)" as device
   - Enter name: "Contact Form Website"
   - Click "Generate"
   - Copy the 16-character password (it looks like: `abcd efgh ijkl mnop`)
   - Remove all spaces: `abcdefghijklmnop`

3. **Add to .env file**:
   - Replace `YOUR_APP_PASSWORD` with your actual password (no spaces)

## After Setup

1. Restart your backend server:
   ```bash
   npm run dev
   ```

2. Test the contact form on your website

3. Check your email (nallavikram333779@gmail.com) for notifications!

## Need Help?

If you encounter any issues, check `EMAIL_SETUP.md` for troubleshooting tips.

