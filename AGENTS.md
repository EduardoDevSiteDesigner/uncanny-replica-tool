
- Quote form submissions are stored in Lovable Cloud table `quote_requests` (anon insert-only, no public read) and then open WhatsApp with the details — so leads persist even if the visitor closes WhatsApp.
- Keep additional carnival products in a separate catalog component below the abadá specifications so apparel material and size information is not attributed to other products.
- Keep quote product options and validation in `src/lib/quote-schema.ts`, aligned with the database model constraint so every selectable product can be saved.
- A quote with several products is saved as one `quote_requests` row per product in a single insert (same name, phone and created_at) — keeps the table unchanged and each row within the model constraint.
- Load the carnival display font from a bundled Fontsource package and apply it to the hero title, main section headings and promotion headings/offer figures so the display typography stays consistent without external font requests.
- Keep campaign offer thresholds and prices in a frontend-only promotion rules module with boundary tests so promotion displays share a single source without changing quote storage or pricing.
- Load the Meta Pixel only through `src/lib/meta-pixel.ts`, gated by `canTrack("advertising")` from `src/lib/consent.ts`, never as a raw snippet in `index.html` — keeps it off where consent is required and unanswered.
- A saved quote fires Meta `Lead` and `CompleteRegistration` once each through the consent-gated completion helper in the form's success path, then navigates to `/obrigado` with the WhatsApp message in router state — both counters represent the same quote, reloads never recount it, and no customer data enters the URL.
