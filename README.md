# HSB Accounting & Advisory

React, Vite and Tailwind with Firebase Authentication and a Vercel function backed by private Blob storage.

## Local development

Use Node 24 and run `npm ci`, then `npm run dev`. Use a private development store and keep its `BLOB_READ_WRITE_TOKEN` in `.env.local`. A Vercel project may connect several environments to the same store. Check the connection before writing test data. The Vite development server routes requests to the same function as production. The static preview server does not serve that API.

Run `npm test`, `npm run lint` and `npm run build` before pushing to main. Use `npm run images` to regenerate the WebP images after updating the PNG sources.

## Portfolio

Open /dashboard with the verified HSB account using email and password or Google. The server verifies the Firebase ID token, matches its UID to the server-only HSB_OWNER_UID setting and checks the verified email and provider. If the UID is missing, nobody receives owner permissions. All other accounts see only the client dashboard.

In Portfolio studio, choose New project. Set the title, category and summary. Add tools separated by commas, describe the work, and upload up to ten files of 25 MB each. Move files up to change the order. The first file opens by default. Upload a separate display image or select an existing project image. Choose a background and review the framed preview in the editor. Preview the files before publishing. Save a draft to keep a project private. Moving an existing public project to drafts removes its public listing.

Public examples use fictional figures and disappear when at least one real project is published. Public visitors can download all files on a published project. Remove private data including hidden sheets, comments, metadata and embedded attachments before upload. Self-contained HTML demos run inline scripts in an isolated iframe without same-origin access. External resources, persistent storage and form submissions are unavailable. Use only trusted self-contained demos with sample data. The workbook viewer shows stored values and formulas for up to 64 columns in 150-row pages. Charts and full formatting require the original file. Photos are grouped into a gallery and PDFs open in the page. Some file formats are download-only.

## Client folders

Add a client email under Client folders. Share /dashboard with the client separately. The client must verify that email. HSB can share reports and review client uploads. Files are kept separately from portfolio projects. Remove files before removing access to a client folder.

## Storage

The private workspace index uses conditional writes. Concurrent changes may require refreshing the page. The function issues scoped upload tokens and two-minute download links. A previously issued link may remain usable until expiry, and downloaded copies cannot be revoked. Interrupted uploads can leave unreferenced private files. Monitor storage usage and review retention requirements before collecting sensitive records. Never commit private files or storage credentials.
