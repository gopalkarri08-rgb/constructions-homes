# Constructions.homes

Independent guidance for people building a custom home in the United States. The public site explains the problem and shows the eight wood-frame stages as glimpses. The checklists and red flags open only for a logged-in member whose plan covers that stage.

## Membership setup

Run the SQL migration, then set the environment variables below in `.env.local` and in the Vercel project. The app builds without them. Missing Supabase keys show “Accounts are not connected yet”. Missing Razorpay keys show “Payments coming soon”.

### Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key, used in the browser and for the user session. |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only. Writes memberships and the payment log. Never expose it to the client. |
| `RAZORPAY_KEY_ID` | Razorpay key id (`rzp_test_…` in test mode). Sent to Checkout only after a server route creates an order. |
| `RAZORPAY_KEY_SECRET` | Server-only. Creates orders and subscriptions, and checks payment signatures. |
| `RAZORPAY_WEBHOOK_SECRET` | Server-only. Verifies `X-Razorpay-Signature` on the webhook. |
| `RAZORPAY_MONTHLY_PLAN_ID` | Razorpay plan id for the $59 monthly subscription. Recreate this plan in USD. An existing INR plan id will not charge $59. |
| `NEXT_PUBLIC_PAYMENT_CURRENCY` | Optional. Defaults to `USD`. Orders use this currency and the minor-unit amounts in `src/lib/plans.js`. |
| `ASSIST_PROVIDER` | Optional. Leave empty for now. Later set to `openai` or `gemini` when that adapter is implemented. The assistant route still replies “AI assistant coming soon”. |

### Database migration

In the Supabase SQL editor, or with the Supabase CLI, run:

`supabase/migrations/20261121120000_membership.sql`

That creates `profiles`, `memberships`, and `payments`.

`supabase/migrations/20261122000000_user_item_checks.sql` creates the per-user ticks.

`supabase/migrations/20261122120000_user_step_skips.sql` stores which optional steps a member skipped. Apply it on Supabase project `cshlyxsmzxmvorpjsvpy` only when the plain-steps pull request merges, not before. Members can read and write only their own rows. Row level security lets a user read only their own rows. There are no insert or update policies for signed-in users. Membership and payment writes go through the service role. A profile row is created by a security-definer trigger from the name and location collected at email signup.

`supabase/migrations/20261122180000_projects.sql` stores one house per member.

`supabase/migrations/20261129120000_us_house_profile.sql` adds US fields: foundation type, optional IECC climate zone, stories, home size, and a dollar budget. It keeps existing rows, users, and memberships. Old stage slugs are left in the check and skip tables and simply do not match a current stage. Apply it on Supabase project `cshlyxsmzxmvorpjsvpy` only when the US-market pull request merges.

Razorpay stays in place. USD charges need international payments enabled on the Razorpay account. Do not change the live key id or secret. Create a new monthly plan for $59 and put that id in `RAZORPAY_MONTHLY_PLAN_ID`. One-time orders use `NEXT_PUBLIC_PAYMENT_CURRENCY` (default `USD`) and amounts in minor units: $399 is `39900`, $49 is `4900`.

### Supabase redirect URLs

In Supabase: Authentication → URL configuration.

- Site URL: `https://constructions.homes` (use `http://localhost:3000` for local work)
- Redirect URLs:
  - `http://localhost:3000/auth/callback`
  - `https://constructions.homes/auth/callback`
  - `https://*.vercel.app/auth/callback`

Email confirmation and password reset both return to `/auth/callback`. Google sign-in uses the same callback. In Authentication → Providers, enable Google and add the Google client id and secret. Until that is done, the Google button explains that it is not turned on and email login still works.

### Razorpay

Create a test-mode key pair and a monthly plan for $59 in USD. Put the plan id in `RAZORPAY_MONTHLY_PLAN_ID`. Enable international payments before a live USD charge. Existing INR plan ids should not be reused.

Webhook URL:

`https://constructions.homes/api/razorpay/webhook`

For a Vercel preview, use that deployment’s host with the same path. The webhook secret in the Razorpay dashboard must match `RAZORPAY_WEBHOOK_SECRET`.

Subscribe the endpoint to these events:

- `payment.captured`
- `subscription.activated`
- `subscription.charged`
- `subscription.cancelled`
- `subscription.completed`
- `subscription.halted`

`payment.captured` is a backup for the Full Project Pass and stage-wise orders. Subscription events activate, extend, and cancel the monthly plan. The handler ignores duplicate payment and event ids.

The monthly subscription is created with 60 billing cycles so it continues until the member cancels. Cancel on the account page stops it at the end of the current period.

## Scripts

```bash
npm install
npm run dev
npm run build
```
