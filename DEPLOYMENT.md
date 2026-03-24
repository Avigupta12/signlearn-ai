# Deployment Guide for SignLearn AI

## Prerequisites

- A Supabase account (free tier works)
- A GitHub account (for Vercel deployment)
- Node.js 18+ installed locally

## Step 1: Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to be fully provisioned
3. Go to **Settings** → **API** and copy:
   - Project URL
   - `anon` `public` key
4. Go to **SQL Editor** and run the contents of `supabase-schema.sql`
5. Go to **Authentication** → **Providers** and enable Google OAuth (optional but recommended)
   - Add your OAuth credentials from Google Cloud Console
   - Add redirect URL: `https://your-domain.com/auth/callback`

## Step 2: Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

## Step 3: Deploy to Vercel

### Option A: Deploy via Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click **Add New Project**
4. Import your GitHub repository
5. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
6. Click **Deploy**

### Option B: Deploy via CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Add environment variables
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY

# Deploy to production
vercel --prod
```

## Step 4: Update Supabase Redirect URLs

After deployment, update your Supabase redirect URLs:

1. Go to Supabase Dashboard → **Authentication** → **URL Configuration**
2. Add your production URL to **Redirect URLs**:
   - `https://your-domain.vercel.app/auth/callback`
   - `https://your-domain.vercel.app/**`

## Step 5: Test Your Deployment

1. Visit your deployed URL
2. Test sign up/login
3. Test practice mode (requires camera access)
4. Verify database connections work

## Troubleshooting

### Camera Not Working

- Ensure HTTPS is enabled (required for camera access)
- Check browser permissions for camera access
- Verify MediaPipe CDN is accessible

### Authentication Issues

- Verify environment variables are set correctly
- Check Supabase redirect URLs match your domain
- Ensure RLS policies are set up correctly

### Database Errors

- Verify the schema was run successfully
- Check RLS policies allow the operations you need
- Ensure user is authenticated before database operations

## Additional Configuration

### Custom Domain

1. In Vercel, go to your project settings
2. Add your custom domain
3. Update DNS records as instructed
4. Update Supabase redirect URLs with new domain

### Environment-Specific Configs

For staging/production environments, use Vercel's environment variable system to set different Supabase projects if needed.

## Performance Optimization

1. Enable Vercel Analytics (optional)
2. Configure image optimization in `next.config.ts`
3. Enable edge functions for faster API responses
4. Use Supabase Edge Functions for heavy operations

## Monitoring

- Set up Vercel Analytics
- Monitor Supabase dashboard for database usage
- Set up error tracking (Sentry, etc.)

---

Your SignLearn AI app should now be live! 🎉

