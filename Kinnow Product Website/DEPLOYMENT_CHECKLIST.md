# 🚀 Kinnow Website - Deployment Checklist

## Phase 1: Pre-Deployment (Preparation)
- [ ] Fork/Clone repository to your GitHub account
- [ ] Update package.json with your app details
- [ ] Create .env file locally (don't commit)
- [ ] Test locally: `npm run dev` (frontend) & `npm run dev` (backend)
- [ ] Verify all features work offline

## Phase 2: Set Up Services (Accounts)

### MongoDB Atlas
- [ ] Go to https://www.mongodb.com/cloud/atlas
- [ ] Create free account
- [ ] Create a new project (e.g., "Kinnow")
- [ ] Create a free cluster (M0 - always free)
- [ ] Set cluster name: `kinnow-cluster`
- [ ] Choose region closest to Pakistan (e.g., Middle East)
- [ ] Create database user:
  - Username: `kinnow_user`
  - Password: Generate strong password (save it!)
- [ ] Add IP to access list:
  - Add 0.0.0.0/0 (allow all - for testing)
  - Later: Add only Render IP for security
- [ ] Get connection string from "Connect" button
  - Format: `mongodb+srv://user:pass@cluster. mongodb.net/kinnow_db?retryWrites=true&w=majority`

### Gmail App Password
- [ ] Go to https://myaccount.google.com/apppasswords
- [ ] Select "Mail" & "Windows Computer" (or your OS)
- [ ] Generate app password (16 characters)
- [ ] Copy and save in secure location
- [ ] Use in backend: EMAIL_PASSWORD

### Stripe Account
- [ ] Go to https://stripe.com/register
- [ ] Create account
- [ ] Complete account setup
- [ ] Go to Dashboard → API Keys
- [ ] Copy "Secret key" (starts with `sk_test_`)
- [ ] Copy "Publishable key" (starts with `pk_test_`)
- [ ] Save both safely

### Namecheap Domain (Optional)
- [ ] Go to https://www.namecheap.com
- [ ] Search for domain (e.g., pakkinnow.com)
- [ ] Buy domain ($0.88/year for . com)
- [ ] Note your NameServers or configure DNS later

## Phase 3: Prepare Frontend (Vercel)

- [ ] Create frontend `. env. production`: