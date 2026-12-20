# Master J Yoga — Rooted in Tradition. Connected to the World.

A React + Vite + TypeScript + Tailwind CSS website preserving the warm editorial aesthetic of the original Google Stitch design (`code.html` is kept intact as a backup).

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run typecheck
npm run build
npm run preview
```

## Supabase Setup (Enquiries Table with RLS)

1. Create a Supabase project and run [supabase/migrations/001_create_enquiries.sql](supabase/migrations/001_create_enquiries.sql) in the SQL Editor.
2. Copy `.env.example` to `.env` and fill in your **public** project credentials:

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key_here
```

- **Security:** Row Level Security allows public (`anon`) visitors to `INSERT` enquiries only. Public `SELECT`, `UPDATE`, and `DELETE` are blocked.
- **Never** add your `service_role` key to any frontend `.env` variable or code.
- If credentials are omitted, the form runs cleanly in **Demonstration Mode** and explicitly states that submissions are not saved to a database.

## Customizing Trainer Details & Real Photos

Update all trainer info, qualifications, contact numbers, WhatsApp number, email, social links, journey photos, achievements, and programs in **`src/data/trainer.ts`**.

Replace or drop real photographs into:

- `public/images/hero/`
- `public/images/trainer/`
- `public/images/journey/india/`
- `public/images/journey/china/`
- `public/images/achievements/`
- `public/images/programs/`

## WhatsApp Continuation Note

After an enquiry is submitted, visitors see a **Continue on WhatsApp** button that opens `wa.me` with their enquiry details pre-filled for review and manual sending. No WhatsApp messages are sent automatically.

## Future Readiness

See `src/types/future.ts` and the nullable/defaulted columns in `001_create_enquiries.sql` (`voice_callback_consent`, `status`, `whatsapp_followup_clicked`) prepared for future AI voice callbacks (with separate explicit consent), admin dashboards, automated WhatsApp API alerts, live scheduling, and payments.
