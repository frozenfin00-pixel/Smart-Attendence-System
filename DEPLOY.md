# Deployment Guide - Smart Presence

## 1. Prerequisites
- **Clerk Account**: For authentication.
- **Neon Database**: Serverless PostgreSQL.
- **Render/Railway**: For hosting the Dockerized AI backend.
- **Vercel**: For hosting the Next.js frontend.

## 2. Environment Variables (.env)
Create an `.env` file in `apps/web`:
```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
DATABASE_URL=postgresql://neondb_owner:...?sslmode=require
NEXT_PUBLIC_AI_API_URL=https://your-render-app-url.com
```

## 3. Deploying AI Backend (Render)
1. Push code to GitHub.
2. Create **New Web Service** on Render.
3. Select the repo and set Root Directory to `apps/ai-backend`.
4. Render will detect the `Dockerfile` automatically.
5. **Plan**: Select a plan with at least 2GB RAM (Face Recognition is heavy).
6. Deploy.

## 4. Deploying Frontend (Vercel)
1. Import the repository in Vercel.
2. Set Root Directory to `apps/web`.
3. Framework Preset: Next.js.
4. Add Environment Variables from Step 2.
5. Deploy.

## 5. First Run
1. Go to your Vercel URL.
2. Sign Up via Clerk.
3. Because roles are not auto-assigned, manually update your user role in Neon DB to 'professor' to see the dashboard:
   ```sql
   UPDATE users SET role = 'professor' WHERE email = 'your-email@edu.com';
   ```
4. As a professor, open `/dashboard/professor`.
5. Open an Incognito window, sign up as a student, and go to `/dashboard/student`.
6. Run the Enrollment Wizard.
