---
description: Deployment steps for pushing code to production on Vercel
---

# Workflow: Deploy Application

Use this workflow to safely deploy updates to the live Di Fatima website.

## 1. Test Locally [ ]
Ensure everything works perfectly on your machine before pushing code.
- [ ] Run the local server:
  ```bash
  // turbo
  npm run dev
  ```
- [ ] Add a product to the cart.
- [ ] Proceed to checkout.
- [ ] Complete a test payment (using Stripe Test Cards).
- [ ] Verify you can access the admin panel.

## 2. Commit Changes [ ]
Save your work in version control.
- [ ] Add all changed files:
  ```bash
  // turbo
  git add .
  ```
- [ ] Commit with a descriptive message explaining *what* and *why*:
  ```bash
  git commit -m "feat: adicionar nova seção de categorias na home"
  ```
- [ ] Push to the main branch:
  ```bash
  git push origin main
  ```

## 3. Vercel Automatic Deploy [ ]
Vercel listens for pushes to the `main` branch.
- [ ] Go to your project on the Vercel Dashboard.
- [ ] Wait for the "Building" indicator to finish (usually 2-3 minutes).
- [ ] Check if the deployment is marked as **Ready** (green dot).

## 4. Test Production [ ]
Never trust the deploy blindly. Verify the live site!
- [ ] Open the live website: `https://www.difatima.com.br`.
- [ ] Test the critical flows again (Add to cart, Checkout).
- [ ] **Environment Variables:** If you added a new API key locally in `.env`, did you remember to add it to Vercel Settings > Environment Variables?

## 5. Handling Errors [ ]
If the site breaks after deploy:
- [ ] **Check Logs:** Go to Vercel Dashboard > Project > Logs to read the server errors.
- [ ] **Immediate Rollback (if critical):** 
  1. Go to Vercel Dashboard > Deployments.
  2. Find the previous stable deployment.
  3. Click the three dots -> **"Promote to Production"** or **"Rollback"**.
- [ ] **Fix & Redeploy:** Reproduce the bug locally, fix it, commit, and push again.
