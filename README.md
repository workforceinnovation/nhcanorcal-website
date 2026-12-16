# NHCA NorCal website

Website for the National Hispanic Construction Alliance NorCal (nhcanorcal.org).

Right now this repo holds a single "coming soon" page in `public/index.html` (the logo is embedded in it). The full members site will replace it here later, likely built with Supabase (member sign-up and login) and hosted on Netlify.

## Put the placeholder live with Netlify (free)

1. Go to https://app.netlify.com and sign up with GitHub.
2. Click **Add new site → Import an existing project → GitHub**. If you don't see this repo, click the link to configure the Netlify app on GitHub and give it access to the **workforceinnovation** organization (this repo only is fine).
3. Pick `nhcanorcal-website` and click **Deploy**. Settings come from `netlify.toml`, so there is nothing to change.
4. Open the site in Netlify, go to **Domain management → Add a domain**, and type `nhcanorcal.org`. Choose to keep your current DNS provider (GoDaddy).
5. Netlify shows the exact DNS records. In GoDaddy, open **My Products → nhcanorcal.org → DNS**, then:
   - set the **A** record named **@** to the IP Netlify shows (delete GoDaddy's "Parked" A record),
   - set the **CNAME** record named **www** to your `something.netlify.app` address.
6. Do not change the **MX** or email **TXT** records, so info@nhcanorcal.org keeps working.
7. Wait up to an hour. Netlify adds HTTPS automatically.

Any change pushed to `main` goes live automatically.

## Branches and the dev site

- `main` = production (nhcanorcal.org, the live placeholder). Only merge here when the board approves.
- `dev` = test site (dev.nhcanorcal.org once the domain is added in Vercel). Merge here to try ideas.
- `claude/*` and `mvp/*` = work branches. Vercel does not build these (see `vercel.json`), so nothing on them is ever public.

Flow: work branch → pull request into `dev` → check dev.nhcanorcal.org → pull request from `dev` into `main`.
