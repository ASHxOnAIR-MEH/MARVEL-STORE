# MARVEL store — Kerala Smartphone Showroom

Responsive, Apple India (`apple.com/in`) inspired storefront for **MARVEL store** in Kerala, built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To verify a production build:

```bash
npm run build
npm start
```

---

## Updating Store Details, WhatsApp & Branch Address

Edit `src/data/store.ts`:

- **`addressLine` / `city` / `hours`**: Update your exact Kochi / Kozhikode / Thrissur branch street address and hours.
- **`whatsappNumber` & `phoneDisplay`**:
  - When `whatsappNumber` is blank (`""`), all Inquiry CTAs automatically copy the formatted summary to the customer's clipboard and open Instagram DM at `https://www.instagram.com/_marvel_store__`.
  - To switch to direct WhatsApp inquiries, enter digits with India country code (for example `"919876543210"`) and set `phoneDisplay` (for example `"+91 98765 43210"`).

---

## Updating Prices, Stock & Specs (`src/data/catalogue.ts`)

All smartphones and accessories live in `CATALOGUE_ITEMS` inside `src/data/catalogue.ts`:

1. Locate the device by `id` or `name` (e.g., `iphone-16-pro`, `samsung-s25-ultra`, `iphone-15-pro-cpo`).
2. Update `price` (and optional `mrp`) inside `storageOptions` in plain integer INR (e.g., `119900` displays automatically as `₹1,19,900`).
3. 6-month No Cost EMI readouts, Quick View specs, and the EMI & Trade-In Estimator update automatically from `CATALOGUE_ITEMS`.

---

## Managing Instagram Reels (`@_marvel_store__`)

### 1. Instant Staff Updates (No Code Required)
1. Click **+ Add / Update Reel URL** in the **Fresh from MARVEL store** section.
2. Paste any public Instagram Reel or Post URL (e.g. `https://www.instagram.com/reel/CODE/`).
3. Optionally set a title, category tag, and linked product from your catalogue.
4. Changes save to browser `localStorage` (`marvel-store-custom-reels-v1`) and render the official Instagram embed `https://www.instagram.com/reel/{CODE}/embed/` inside the 9:16 modal player.

To update hardcoded defaults across all visitors, add the `reelCode` and `instagramUrl` directly into `DEFAULT_REELS` in `src/data/reels.ts`.

### 2. Connecting Automatic Live Instagram Sync
When ready to automatically pull every new `@_marvel_store__` Reel without manual pasting, choose one of these two options:

- **Option A — Official Meta Instagram Graph API (Recommended for zero third-party fees)**:
  1. Convert `@_marvel_store__` to an Instagram Business or Creator account linked to a Meta Business Page.
  2. Create a Meta Developer app with `instagram_basic` and `pages_show_list` permissions and generate a long-lived Page/User access token.
  3. Add a Next.js Route Handler (`src/app/api/reels/route.ts`) that fetches `https://graph.facebook.com/v22.0/{IG_USER_ID}/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink,timestamp&access_token={TOKEN}` (filtering `media_type === "VIDEO"`), caches responses (`next: { revalidate: 300 }`), and passes them into `InstagramReelsPlayer`. Keep tokens strictly in server environment variables (`INSTAGRAM_ACCESS_TOKEN`, `INSTAGRAM_ACCOUNT_ID`).

- **Option B — Third-Party Auto-Sync Widget (Behold / Elfsight)**:
  1. Connect `@_marvel_store__` in **Behold** (JSON feed or embed) or **Elfsight Instagram Feed**.
  2. Either fetch the Behold JSON feed endpoint inside a Next.js Route Handler and map items to `ReelItem[]`, or mount the widget container cleanly inside `InstagramReelsPlayer.tsx`.
