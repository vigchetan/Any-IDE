# C99 AI IDE - Complete Setup Guide

This guide will help you set up and run the C99 AI IDE locally and deploy it to production.

## Table of Contents
1. [Quick Start (Local Development)](#quick-start-local-development)
2. [Supabase Backend Setup](#supabase-backend-setup)
3. [Production Deployment](#production-deployment)
4. [Troubleshooting](#troubleshooting)

---

## Quick Start (Local Development)

### Step 1: Install Dependencies

Navigate to the frontend directory:
```bash
cd clean/glassmorphic-ide
```

Install dependencies using pnpm (recommended) or npm:
```bash
pnpm install
# or
npm install
```

### Step 2: Configure Environment

The `.env` file already contains working Supabase credentials for demo purposes. If you want to use your own Supabase project:

1. Copy the example file:
```bash
cp .env.example .env
```

2. Update with your Supabase credentials:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Step 3: Start Development Server

```bash
pnpm dev
# or
npm run dev
```

The IDE will be available at `http://localhost:5173`

### Step 4: Test the IDE

1. Open `http://localhost:5173` in your browser
2. You should see the glassmorphic IDE interface
3. The file explorer (left) shows sample C files
4. Try editing and compiling the default `main.c` file
5. Click "Compile & Run" to test compilation

---

## Supabase Backend Setup

The IDE requires Supabase Edge Functions for C99 compilation. You have two options:

### Option A: Use Existing Demo Backend (Quick Test)

The `.env` file includes working credentials to a demo Supabase instance. This is perfect for testing but has limitations:
- Shared with other users
- May have rate limits
- Not suitable for production

### Option B: Deploy Your Own Backend (Recommended for Production)

#### Prerequisites
- Supabase account (free tier available)
- Supabase CLI installed
- Node.js 18+

#### Step 1: Install Supabase CLI

```bash
npm install -g supabase
```

#### Step 2: Login to Supabase

```bash
supabase login
```

This will open a browser window for authentication.

#### Step 3: Create a New Project

Go to https://supabase.com/dashboard and:
1. Click "New Project"
2. Enter project name (e.g., "c99-ide")
3. Enter a secure database password
4. Select a region close to your users
5. Click "Create Project"

Wait for the project to be provisioned (1-2 minutes).

#### Step 4: Get Your Credentials

In your Supabase project dashboard:
1. Go to Settings > API
2. Copy the following values:
   - Project URL (e.g., `https://xxxxx.supabase.co`)
   - Anon/Public key (starts with `eyJ...`)

#### Step 5: Update Frontend Environment

Update `clean/glassmorphic-ide/.env`:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

#### Step 6: Link Local Project to Supabase

Navigate to the clean directory:
```bash
cd clean
```

Link to your Supabase project:
```bash
supabase link --project-ref your-project-ref
```

Find your project ref in the Supabase dashboard URL: `https://supabase.com/dashboard/project/[your-project-ref]`

#### Step 7: Deploy Compilation Function

Deploy the Judge0 version (recommended - no server dependencies):
```bash
supabase functions deploy c99-compiler-judge0
```

**OR** deploy the GCC version (requires GCC on server):
```bash
supabase functions deploy c99-compiler
```

**Note:** The Judge0 version is recommended because:
- No need to install GCC on the server
- Uses a free external API
- Has fallback mock responses
- Easier to set up

#### Step 8: Test the Function

Test using curl:
```bash
curl -i --location --request POST \
  'https://your-project.supabase.co/functions/v1/c99-compiler-judge0' \
  --header 'Authorization: Bearer YOUR_ANON_KEY' \
  --header 'Content-Type: application/json' \
  --data '{"code":"#include <stdio.h>\nint main() { printf(\"Hello!\"); return 0; }"}'
```

You should receive a JSON response with compilation results.

#### Step 9: Update Frontend to Use Your Function

Update `clean/glassmorphic-ide/src/App.tsx` line 110-115:

```typescript
const { data, error } = await supabase.functions.invoke('c99-compiler-judge0', {
  body: {
    code: activeFile.content,
    input: ''
  },
});
```

Make sure the function name matches what you deployed.

---

## Production Deployment

### Frontend Deployment Options

#### Option 1: Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Build the project:
```bash
cd clean/glassmorphic-ide
pnpm build
```

3. Deploy:
```bash
vercel --prod
```

4. Set environment variables in Vercel dashboard:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

#### Option 2: Netlify

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Build the project:
```bash
cd clean/glassmorphic-ide
pnpm build
```

3. Deploy:
```bash
netlify deploy --prod --dir=dist
```

4. Set environment variables in Netlify dashboard.

#### Option 3: Static Hosting (Nginx, Apache, etc.)

1. Build the project:
```bash
cd clean/glassmorphic-ide
pnpm build
```

2. Copy the `dist/` folder to your web server.

3. Configure your web server to serve the static files.

4. Ensure environment variables are set at build time.

### Backend Deployment

The Supabase Edge Functions are already deployed if you followed the backend setup steps. They run on Supabase's infrastructure automatically.

### Enable CORS (If Needed)

If you're deploying to a custom domain, you may need to enable CORS in your Supabase Edge Function. The functions already have CORS headers configured:

```typescript
const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};
```

If you need to restrict to specific domains, update the `Access-Control-Allow-Origin` value.

---

## Troubleshooting

### Issue: "Failed to fetch" or CORS errors

**Solution:**
1. Check that your Supabase function is deployed:
   ```bash
   supabase functions list
   ```
2. Verify CORS headers are enabled in the function
3. Check browser console for specific error messages
4. Ensure `.env` has correct Supabase URL and key

### Issue: Compilation always returns mock results

**Cause:** The Judge0 API may be unavailable or rate-limited.

**Solution:**
1. Check your internet connection
2. Wait a few minutes and try again
3. Consider deploying the GCC version instead
4. The mock results allow you to test the UI even without real compilation

### Issue: "Supabase not configured" error

**Solution:**
1. Verify `.env` file exists in `clean/glassmorphic-ide/`
2. Check that environment variables are loaded (restart dev server)
3. Ensure `VITE_` prefix is present on all env variables
4. Check that the Supabase URL and key are valid

### Issue: Monaco Editor not loading

**Solution:**
1. Clear browser cache
2. Check browser console for errors
3. Verify `@monaco-editor/react` is installed:
   ```bash
   pnpm list @monaco-editor/react
   ```
4. Try reinstalling dependencies:
   ```bash
   rm -rf node_modules pnpm-lock.yaml
   pnpm install
   ```

### Issue: Build fails with TypeScript errors

**Solution:**
1. Check TypeScript version:
   ```bash
   pnpm list typescript
   ```
2. Ensure it's version 5.6.2 or compatible
3. Run type checking:
   ```bash
   pnpm run build
   ```
4. Fix any type errors in the code

### Issue: Styles not applying correctly

**Solution:**
1. Ensure Tailwind CSS is properly configured
2. Check `tailwind.config.js` includes the correct content paths
3. Verify PostCSS is processing the CSS:
   ```bash
   cat postcss.config.js
   ```
4. Clear Vite cache:
   ```bash
   rm -rf node_modules/.vite
   ```

### Issue: Theme toggle not working

**Solution:**
1. Check localStorage is enabled in your browser
2. Open browser console and verify no errors
3. Check that `localStorage.getItem('glassmorphic-ide-theme')` returns a value
4. Clear site data and reload

---

## Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Vite Documentation](https://vitejs.dev/)
- [Monaco Editor Documentation](https://microsoft.github.io/monaco-editor/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev/)

---

## Performance Tips

### Development
- Use `pnpm` instead of `npm` for faster installs
- Enable Vite's dependency pre-bundling
- Use React DevTools for debugging

### Production
- Enable gzip/brotli compression on your server
- Use a CDN for static assets
- Implement caching headers
- Monitor bundle size with:
  ```bash
  pnpm run build -- --mode analyze
  ```

---

## Security Best Practices

1. **Never commit `.env` with real credentials** - Use `.env.example` for templates
2. **Use environment-specific keys** - Different keys for dev/staging/prod
3. **Enable Row Level Security (RLS)** in Supabase for user data
4. **Rate limit compilation requests** to prevent abuse
5. **Validate user input** before sending to compilation backend
6. **Use HTTPS only** in production
7. **Keep dependencies updated** - Run `pnpm audit` regularly

---

## Next Steps

After successful setup:
1. Customize the design to match your brand
2. Add user authentication (Supabase Auth)
3. Implement file persistence (save to database)
4. Add more language support
5. Integrate AI code assistance
6. Add collaboration features
7. Set up analytics and monitoring

---

## Support

For issues and questions:
1. Check this troubleshooting guide
2. Review the main README.md
3. Check browser console for errors
4. Review Supabase function logs
5. Consult official documentation

---

## License

This is a standalone project extracted from the Any-IDE repository.
