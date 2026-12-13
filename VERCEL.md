# BGWT | Supabase setup on Vercel

The contact form sends a POST request to /api/enquiry. Only the Vercel function uses the Supabase secret. The separate static design preview disables submissions.

## 1. Prepare the database

Open your project at https://supabase.com/dashboard. If you already ran the included SQL for an earlier BGWT build, check Table Editor for public.bgwt_enquiries and keep the existing data. Otherwise open SQL Editor, create a new query, paste the contents of supabase/enquiries.sql and run it once. This creates the table, enables row level security and removes direct access for browser roles.

Confirm that the Data API is enabled and exposes the public schema. Do not disable row level security or add anonymous read policies.

## 2. Update the existing Vercel project

Unzip the source. Use the directory containing package.json as the deployment root. Commit the updated files to the repository linked to your Vercel project. Include api/enquiry.js, public, package-lock.json and vercel.json. Use Vite, Node 22.x, build command npm run build and output directory dist. Publishing dist alone omits the server function.

In Supabase, get the project URL from Connect and create or select a secret key in Settings → API Keys. In Vercel, open the project’s Settings → Environment Variables and add these for Production.

| Name | Value |
| --- | --- |
| SUPABASE_URL | The project URL, e.g. https://your-project-ref.supabase.co |
| SUPABASE_SECRET_KEY | The sb_secret_ key from the same project. Mark it sensitive. |

Never prefix the secret with VITE_, put it in source code or send it in chat. Leave VITE_STATIC_PREVIEW unset. Remove the old VITE_FORM_ENDPOINT variable if present. Redeploy after saving the changes.

## 3. Verify delivery

Open /contact on the deployed Vercel domain, complete both steps using test details and submit once. Look for the confirmation and a new matching row in Supabase → Table Editor → bgwt_enquiries. The request should return HTTP 201. Before promoting the form, set a rate limit for POST /api/enquiry and decide who needs access to enquiries.

| Symptom | Check |
| --- | --- |
| Preview warning | Use the Vercel domain and clear VITE_STATIC_PREVIEW before rebuilding. |
| 400 | Check contact details, required fields and message length. |
| 404 or HTML response | Confirm the root api folder was deployed and that a catch-all rewrite is not intercepting /api/enquiry. |
| 503 | Check both server variables in the deployment environment. Redeploy. |
| 502 | Check the project URL, secret, Data API, table schema and insert permission for service_role. Check for a row before retrying a timed-out submission. |

## Reference

- https://supabase.com/docs/guides/api/api-keys
- https://supabase.com/docs/guides/database/postgres/row-level-security
- https://vercel.com/docs/environment-variables
