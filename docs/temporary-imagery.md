# Website photography

The logo and icons are original CHERRVEY assets. The new website photographs are illustrative. They do not depict CHERRVEY staff or establish what a particular job site looked like. The client names and work descriptions come from the company records.

The photographer, original Unsplash page and license link for each image are listed in `scripts/temporary-images.json`. The site serves the optimized WebP files from `public/images/temporary/`. Development and production builds verify the local files and write a generated inventory with file sizes and checksums. No third-party image downloads are needed at build or page load.

To add approved site photographs, update the inventory and the project mapping in `src/lib/construction.ts`. Supply accurate alt text and keep the illustrative captions on every stock image. Keep private procurement documents outside the public assets.

The inquiry composer creates a local draft for `info@cherrveyconstruction.com`. The visitor reviews and sends it from their email app. No form storage or mail server is involved.

Vercel builds a fresh static export from main. Regenerate the legacy committed `out/` before a separate cPanel deployment.
