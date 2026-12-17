# Chaat Da Chaska

## Folders
- `public/` frontend (billing, kitchen, admin pages)
- `api/` backend (Vercel serverless function)
- `db/` Neon database schema

## Vercel + Neon par deploy
1. neon.tech par project banayein (region: Singapore) aur **pooled connection string** copy karein.
2. Code GitHub (private repo) par daalein aur Vercel mein import karein. Framework: Other, build command khali.
3. Vercel → Settings → Environment Variables:
   - `DATABASE_URL` = Neon connection string
   - `SYNC_KEY` = apni banayi lambi secret key (kam se kam 20 characters)
4. Deploy (variables baad mein add kiye to Redeploy karein). Table apne aap ban jati hai.
5. Har device par site khol kar ek baar SYNC_KEY daalein. **Pehle wahi device connect karein jisme asli data ho.**

## Dhyan dein
- Saara data `app_records` table mein hai (`coll` = orders, products, expenses, ...).
- Do counter ek hi second mein bill banayein to token number repeat ho sakta hai, aur stock ka aakhri save hi rehta hai.
- SYNC_KEY kisi ko na dein. Isse customers ke phone number tak access milta hai.

Orders dekhne ke liye (Neon SQL editor):

    SELECT data->>'token' AS token, data->>'name' AS name, data->>'total' AS total
    FROM app_records WHERE coll = 'orders' AND NOT deleted ORDER BY rev DESC;
