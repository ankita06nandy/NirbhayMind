# NirbhayMind Supabase Auth setup

## Supabase Auth URL configuration

In **Authentication → URL Configuration**:

- Site URL: `https://nirbhaymind.vercel.app`
- Additional Redirect URLs:
  - `https://nirbhaymind.vercel.app/**`
  - `http://localhost:5173/**`

Keep email confirmation enabled for public victim registration. The app sends confirmation and password-recovery redirects back to the configured origin.

## Frontend environment

Set these in the Vercel project for the frontend:

- `VITE_SUPABASE_URL=https://welvfkcoidtfnsfbhdoo.supabase.co`
- `VITE_SUPABASE_PUBLISHABLE_KEY=<the project's sb_publishable key>`
- `VITE_API_URL=<the deployed Express API origin, with no trailing slash>`

The public publishable key is intended for browser use. Never put the service-role key in a `VITE_*` variable.

## Backend environment

Set these on the service that runs `backend/server.mjs`:

- `SUPABASE_URL=https://welvfkcoidtfnsfbhdoo.supabase.co`
- `SUPABASE_ANON_KEY=<the project's legacy anon key>`
- `SUPABASE_SERVICE_ROLE_KEY=<the project's legacy service_role JWT key>`
- `CLIENT_ORIGIN=https://nirbhaymind.vercel.app,http://localhost:5173`

Keep `SUPABASE_SERVICE_ROLE_KEY` only on the backend host. It bypasses RLS and must never be exposed to the browser. Keep the existing dataset and Gemini environment variables as required by the API.

## User provisioning

Public sign-up creates only `victim` profiles. After confirming their email, victims link their existing record using their Victim ID and Case ID. The API verifies the pair against the current dataset and assigns the unique victim mapping server-side.

Counsellor and administrator accounts must be invited/created by an authorised operator. Assign their role and scope through the Supabase SQL Editor; do not accept role values from signup metadata.

Example counsellor assignment:

```sql
update public.profiles
set role = 'counsellor',
    counsellor_id = 'COU1001',
    district = 'Kolkata',
    state = 'West Bengal'
where email = 'counsellor@example.org';
```

Example district administrator assignment:

```sql
update public.profiles
set role = 'district_admin',
    district = 'Kolkata',
    state = 'West Bengal'
where email = 'district-admin@example.org';
```

Example state administrator assignment:

```sql
update public.profiles
set role = 'state_admin',
    state = 'West Bengal'
where email = 'state-admin@example.org';
```

Replace the sample email and IDs with verified staff records. The user-facing app cannot change `role`, `victim_id`, or `counsellor_id`.

## Protected paths

- `/victim/*` — victim
- `/counsellor/*` — counsellor
- `/district-admin/*` — district administrator
- `/state-admin/*` — state administrator

The Express API validates each bearer token with Supabase Auth, loads the trusted profile, and checks role plus record ownership before returning protected data. Client-side route guards are supplementary; the API checks are the security boundary.

## Current dashboard scope

The existing repository has victim and counsellor dashboard components. The district/state admin paths are protected, but the corresponding dashboard components are not present on the current `main` branch yet.
