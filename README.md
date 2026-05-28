<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/ef3b63c2-7344-4ef4-8771-2c60c74cf823

## Run Locally

**Prerequisites:**  Node.js

### Setup Steps:

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables** in `.env.local`:
   - `GEMINI_API_KEY`: Your Gemini API key
   - `VITE_SUPABASE_URL`: Your Supabase project URL (from Settings > API)
   - `VITE_SUPABASE_ANON_KEY`: Your Supabase anonymous key

3. **Run the app:**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`

### Supabase Setup:

If you haven't created a Supabase project yet:

1. Go to [supabase.com](https://supabase.com) and create a new project
2. In your project dashboard, go to **Settings > API**
3. Copy your `Project URL` and `anon public key`
4. Add them to `.env.local` as `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
5. In **SQL Editor**, run the queries from [schema.sql](schema.sql) to set up tables
6. In **Storage**, create a bucket named `vehicles` (make it Public)
7. In **SQL Editor**, run the RLS policies for the `vehicles` bucket (see schema.sql)

### Build for Production:

```bash
npm run build
npm run preview
```

## Security Note

- **Never commit** `.env.local` or `.env` files (they're in `.gitignore`)
- The `.env.example` file shows required variables without actual keys
- Always use separate Supabase keys for development and production
