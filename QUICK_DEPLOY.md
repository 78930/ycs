# Quick Vercel Deployment Steps

## 🚀 Fast Track Deployment

### 1. Push to GitHub
```bash
git add .
git commit -m "Ready for Vercel deployment"
git push origin main
```

### 2. Deploy to Vercel

**Option A: Via Dashboard (Easiest)**
1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your GitHub repository
3. Click "Deploy" (Vercel will auto-detect settings)

**Option B: Via CLI**
```bash
npm i -g vercel
vercel login
vercel
```

### 3. Add Environment Variables

In Vercel Dashboard → Your Project → Settings → Environment Variables, add:

```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/multi-service
GMAIL_USER=nallavikram333779@gmail.com
GMAIL_APP_PASSWORD=ymrzljdmbbigmugf
CONTACT_EMAIL=nallavikram333779@gmail.com
CORS_ORIGIN=https://your-project.vercel.app
VITE_API_URL=https://your-project.vercel.app
ADMIN_USER=admin
ADMIN_PASS=your-secure-password
NODE_ENV=production
```

### 4. Redeploy

After adding environment variables, go to Deployments → Click "..." → Redeploy

### 5. Test

- Frontend: `https://your-project.vercel.app`
- Backend API: `https://your-project.vercel.app/api/health`
- Contact Form: Submit a test message

## 📝 Important Notes

1. **MongoDB**: You need a MongoDB Atlas account (free tier works)
   - Get connection string from MongoDB Atlas
   - Whitelist IP: `0.0.0.0/0` (allows Vercel)

2. **After First Deploy**: 
   - Copy your Vercel URL
   - Update `CORS_ORIGIN` and `VITE_API_URL` with your URL
   - Redeploy

3. **Email**: Already configured with your Gmail!

## 🔍 Troubleshooting

- **Build fails?** Check Vercel build logs
- **API not working?** Check function logs in Vercel dashboard
- **CORS errors?** Make sure `CORS_ORIGIN` matches your Vercel URL

See `VERCEL_DEPLOYMENT.md` for detailed instructions.

