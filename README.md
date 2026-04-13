
  # High-Converting Landing Page

  This is a code bundle for High-Converting Landing Page. The original project is available at https://www.figma.com/design/JH2WJpkVOb8aD58u9r4TQ7/High-Converting-Landing-Page.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.

  ## Deploy on Vercel

  This project is ready to be deployed as a static Vite app on Vercel.

  ### Option 1: via Vercel Dashboard

  1. Push this project to GitHub.
  2. In Vercel, click **Add New... > Project** and import the repository.
  3. Vercel should detect Vite automatically. Use:
     - Build Command: `npm run build`
     - Output Directory: `dist`
  4. Click **Deploy**.

  ### Option 2: via Vercel CLI

  Install Vercel CLI globally:

  `npm i -g vercel`

  Then run in this folder:

  `vercel`

  For production deploy:

  `vercel --prod`

  ### Notes

  - The `vercel.json` file includes a SPA rewrite to `index.html` so routes work correctly.
  