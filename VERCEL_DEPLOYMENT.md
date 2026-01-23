# Vercel Deployment Guide

Complete guide to deploy both frontend and backend to Vercel.

## Prerequisites

1. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
2. **GitHub Repository**: Push your code to GitHub
3. **MongoDB Atlas**: Set up a free MongoDB cluster at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)

## Step 1: Prepare Your Repository

Make sure your code is committed and pushed to GitHub:

```bash
git add .
git commit -m "Prepare for Vercel deployment"
git push origin main
```

## Step 2: Deploy to Vercel

### Option A: Deploy via Vercel Dashboard (Recommended)

1. **Go to Vercel Dashboard**: [vercel.com/new](https://vercel.com/new)
2. **Import Git Repository**: 
   - Click "Import Git Repository"
   - Select your repository
   - Click "Import"

3. **Configure Project**:
   - **Framework Preset**: Leave as default (Vercel will auto-detect)
   - **Root Directory**: Leave empty (root of repo)
   - **Build Command**: Leave empty (handled by vercel.json)
   - **Output Directory**: Leave empty (handled by vercel.json)

4. **Add Environment Variables**:
   Click "Environment Variables" and add:

   ```
   # MongoDB
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/multi-service
   
   # Gmail Configuration
   GMAIL_USER=nallavikram333779@gmail.com
   GMAIL_APP_PASSWORD=ymrzljdmbbigmugf
   CONTACT_EMAIL=nallavikram333779@gmail.com
   
   # CORS (will be set automatically, but you can override)
   CORS_ORIGIN=https://your-project.vercel.app
   
   # Admin Authentication
   ADMIN_USER=admin
   ADMIN_PASS=your-secure-password
   
   # Frontend API URL (will be set automatically)
   VITE_API_URL=https://your-project.vercel.app
   
   # Node Environment
   NODE_ENV=production
   ```

5. **Deploy**: Click "Deploy"

### Option B: Deploy via Vercel CLI

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Login**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel
   ```

4. **Add Environment Variables**:
   ```bash
   vercel env add MONGODB_URI
   vercel env add GMAIL_USER
   vercel env add GMAIL_APP_PASSWORD
   vercel env add CONTACT_EMAIL
   # ... add all other variables
   ```

5. **Deploy to Production**:
   ```bash
   vercel --prod
   ```

## Step 3: Configure MongoDB Atlas

1. **Create Cluster**: 
   - Go to MongoDB Atlas
   - Create a free M0 cluster
   - Wait for it to finish provisioning

2. **Get Connection String**:
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database password
   - Replace `<dbname>` with `multi-service`

3. **Whitelist IP Address**:
   - In MongoDB Atlas, go to "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for Vercel) or add `0.0.0.0/0`

4. **Add to Vercel**:
   - In Vercel dashboard, go to your project
   - Settings → Environment Variables
   - Add `MONGODB_URI` with your connection string

## Step 4: Update CORS Settings

After deployment, Vercel will give you a URL like `https://your-project.vercel.app`

1. **Update CORS_ORIGIN** in Vercel:
   - Go to Environment Variables
   - Add/Update `CORS_ORIGIN` with your Vercel URL

2. **Update Frontend API URL**:
   - Add/Update `VITE_API_URL` with your Vercel URL (same as above)

## Step 5: Verify Deployment

1. **Check Frontend**: Visit `https://your-project.vercel.app`
2. **Check Backend Health**: Visit `https://your-project.vercel.app/api/health`
3. **Test Contact Form**: Submit a test message and check your email

## Project Structure for Vercel

```
.
├── api/
│   └── index.js          # Serverless function entry point
├── backend/
│   ├── server.js         # Express app (exports app, not server)
│   ├── routes/           # API routes
│   ├── models/           # MongoDB models
│   └── utils/            # Utilities (email service)
├── frontend/
│   ├── src/              # React source
│   ├── dist/             # Build output (generated)
│   └── package.json      # Frontend dependencies
└── vercel.json           # Vercel configuration
```

## Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/db` |
| `GMAIL_USER` | Your Gmail address | `your-email@gmail.com` |
| `GMAIL_APP_PASSWORD` | Gmail App Password | `abcdefghijklmnop` |
| `CONTACT_EMAIL` | Where to send contact form emails | `your-email@gmail.com` |
| `CORS_ORIGIN` | Allowed frontend origins | `https://your-project.vercel.app` |
| `VITE_API_URL` | Backend API URL for frontend | `https://your-project.vercel.app` |
| `ADMIN_USER` | Admin username for protected routes | `admin` |
| `ADMIN_PASS` | Admin password | `secure-password` |
| `NODE_ENV` | Environment | `production` |

## Troubleshooting

### Backend Not Working

1. **Check Logs**: Vercel Dashboard → Your Project → Deployments → Click deployment → Functions → View logs
2. **Verify Environment Variables**: Make sure all are set correctly
3. **Check MongoDB Connection**: Verify `MONGODB_URI` is correct and IP is whitelisted
4. **Check CORS**: Make sure `CORS_ORIGIN` includes your frontend URL

### Frontend Not Loading

1. **Check Build Logs**: Look for build errors in Vercel dashboard
2. **Verify API URL**: Check that `VITE_API_URL` is set correctly
3. **Check Browser Console**: Look for CORS or API errors

### Email Not Sending

1. **Verify Gmail Credentials**: Check `GMAIL_USER` and `GMAIL_APP_PASSWORD`
2. **Check Function Logs**: Look for email errors in Vercel function logs
3. **Test App Password**: Make sure it's a valid App Password (not regular password)

### 404 Errors on Routes

1. **Check vercel.json**: Make sure routes are configured correctly
2. **Verify Build**: Make sure frontend build completed successfully
3. **Check Rewrites**: Frontend routes should rewrite to `index.html`

## Custom Domain (Optional)

1. **Add Domain in Vercel**:
   - Project Settings → Domains
   - Add your custom domain
   - Follow DNS configuration instructions

2. **Update Environment Variables**:
   - Update `CORS_ORIGIN` with your custom domain
   - Update `VITE_API_URL` with your custom domain

## Continuous Deployment

Vercel automatically deploys when you push to your main branch:

1. Push to `main` branch
2. Vercel detects the push
3. Builds and deploys automatically
4. You get a new deployment URL

## Monitoring

- **Logs**: Vercel Dashboard → Your Project → Deployments → View logs
- **Analytics**: Vercel Dashboard → Analytics (if enabled)
- **Function Metrics**: View execution times and errors

## Security Notes

1. **Never commit `.env` files** - They're in `.gitignore`
2. **Use strong admin passwords** - Change default `ADMIN_PASS`
3. **Rotate App Passwords** - If compromised, generate a new one
4. **MongoDB Security** - Use strong passwords and limit IP access
5. **Environment Variables** - Keep sensitive data in Vercel, not in code

## Support

- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **Vercel Community**: [github.com/vercel/vercel/discussions](https://github.com/vercel/vercel/discussions)

