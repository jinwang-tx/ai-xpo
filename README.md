# AI.XPO — full website starter

A responsive Next.js website with:
- AI training explainer and official project directory
- CV/resume request form with private PDF/DOC/DOCX upload
- Proxy inquiry and editable proxy catalogue
- Project updates and testimonials managed in the admin area
- WhatsApp contact and pre-filled inquiry messages
- Password-protected admin dashboard
- Supabase database, Row Level Security and private file storage
- Vercel deployment configuration

## Before you publish

This project uses Supabase for its database, private CV storage and administrator authentication. The website runs without a backend, but request storage, file uploads and dashboard content management require Supabase setup.

### 1. Create a Supabase project

1. Go to https://supabase.com/ and create a project.
2. Open **Project Settings → API** (or **API Keys**).
3. Copy the Project URL and the `anon` / publishable key.
4. In this repository, copy `.env.example` to `.env.local`.
5. Add your values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_OR_PUBLISHABLE_KEY
NEXT_PUBLIC_WHATSAPP_NUMBER=2547XXXXXXXX
NEXT_PUBLIC_SITE_URL=https://your-vercel-domain.vercel.app
```

Use only the public anon/publishable key in these `NEXT_PUBLIC_` variables. **Never put a Supabase service-role or secret key in frontend code or a `NEXT_PUBLIC_` variable.**

### 2. Create the database and private CV bucket

1. In Supabase, open **SQL Editor → New query**.
2. Copy all contents of `supabase/schema.sql` into the editor.
3. Run the script. It creates tables, Row Level Security policies and a private `cv-uploads` storage bucket.
4. Public visitors can submit inquiry rows and upload CV files, but cannot read submitted inquiries or download files. Only a user explicitly granted admin access can read them.

### 3. Create your administrator account

1. In Supabase, open **Authentication → Users**.
2. Add a user with your own email and a strong unique password. Do not enable public sign-ups for this admin-only dashboard.
3. Copy the user's UUID.
4. In SQL Editor, run this, replacing the placeholder with the exact UUID:

```sql
insert into public.profiles (id, is_admin)
values ('YOUR-AUTH-USER-UUID', true)
on conflict (id) do update set is_admin = true;
```

5. Visit `/admin` on your website and sign in with that email/password.

Do not share your admin password or grant admin status to people you do not trust.

### 4. Run locally in VS Code

Install Node.js 20 or newer, then open this folder in VS Code and run:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

### 5. Deploy using GitHub + Vercel

1. Create a GitHub repository and upload the contents of this folder.
2. Import the repository at https://vercel.com/new.
3. Vercel should detect Next.js automatically.
4. In Vercel project **Settings → Environment Variables**, add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_WHATSAPP_NUMBER`
   - `NEXT_PUBLIC_SITE_URL` (your final domain)
5. Deploy. Redeploy after changing environment variables.
6. Every push to your connected production branch will trigger a deployment.

### 6. Add a custom domain

1. Buy a domain from a registrar of your choice.
2. In Vercel, open your project **Settings → Domains**.
3. Add your domain (for example, `aixpo.com` or another available name).
4. Follow the exact DNS records Vercel displays at your registrar.
5. Wait for DNS verification and HTTPS provisioning.
6. Update `NEXT_PUBLIC_SITE_URL` to your verified domain and redeploy.

A domain name is not included with this project; you must register one separately. Check trademark and domain availability before committing to a brand.

## Admin dashboard guide

Visit `/admin` and sign in. Dashboard tabs let you:
- Review incoming inquiries and open CV attachments using short-lived signed links
- Add and remove project directory entries
- Publish news and project updates
- Add proxy package listings, descriptions and prices
- Publish testimonials only when you have the person's permission

The public site currently includes a starter project directory (Outlier, RWS, TELUS Digital and Appen). If you add records in the admin dashboard, the published database entries become the live directory. Verify every third-party link and its current terms before publishing.

## Important limitations / responsible use

- The contact section's WhatsApp form opens a pre-filled message; it does not store that message.
- The CV request form does store the submitted request and attached file in Supabase after setup. Collect only what you need, publish a privacy notice, set a retention/deletion process and restrict admin access.
- File upload is limited in the UI to PDF, DOC and DOCX up to 5 MB. Storage policies and bucket MIME restrictions are also configured in SQL.
- The starter SQL allows anonymous file uploads to the private bucket but does not grant anonymous read access. Consider adding CAPTCHA/rate limiting and monitoring before promoting the form widely to reduce spam or storage abuse.
- Proxy listings are informational. Do not market proxies as a way to evade KYC, identity checks, geographic restrictions or platform security controls. Users must follow the rules of each service.
- Testimonials should be genuine and published only with permission. Do not invent reviews.
- No employment, platform acceptance, task availability or earnings are guaranteed.
- This is a starter implementation, not legal advice or a compliance certification. Consider professional privacy/legal review before collecting personal data at scale.
