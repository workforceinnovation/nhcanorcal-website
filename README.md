# NHCA NorCal website

Website for the National Hispanic Construction Alliance NorCal (nhcanorcal.org).

Right now this repo holds a single "coming soon" page in `public/index.html` (the logo is embedded in it). The full members site will replace it here later, likely built with Supabase (member sign-up and login) and hosted on Vercel.

## Put the placeholder live with Vercel

1. Sign in at https://vercel.com with GitHub (make sure Vercel can see the workforceinnovation organization) and click **Add New → Project**.
2. Import this repo. Leave the framework as **Other** and deploy. Vercel serves the `public` folder.
3. In the project, open **Settings → Domains** and add `nhcanorcal.org` (and `www.nhcanorcal.org`).
4. Vercel shows the exact DNS records to add. In GoDaddy, open **My Products → nhcanorcal.org → DNS**, then:
   - set the **A** record named **@** to the value Vercel shows (remove GoDaddy's "Parked" A record),
   - set the **CNAME** record named **www** to the value Vercel shows.
5. Do not change the **MX** or email **TXT** records, so info@nhcanorcal.org keeps working.
6. Wait up to an hour. Vercel adds HTTPS automatically.

Any change pushed to `main` goes live automatically.
