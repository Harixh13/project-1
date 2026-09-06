# 🚀 How to Host Your Website Live

I have converted your application into a **Static Web App**. This means you do NOT need a running backend server for the main features (Predictor, Scholarships) to work. 

You can host this for FREE using **Vercel** or **Netlify**.

## Option 1: Vercel (Recommended)

1.  **Install Vercel CLI** (Optional, or just upload manually):
    ```bash
    npm install -g vercel
    ```

2.  **Deploy from Terminal**:
    Open a terminal in your project folder (`client` folder) and run:
    ```bash
    cd client
    npx vercel
    ```
    *   Say `Y` to "Set up and deploy?"
    *   Select your scope (your username).
    *   Link to existing project? `N`.
    *   Project name? `edu-nav` (or enter).
    *   Directory? `./` (default).
    *   It will upload and give you a live link (e.g., `https://edu-nav-xyz.vercel.app`).

3.  **Manual Upload (Drag & Drop)**:
    *   Run `npm run build` in the `client` folder.
    *   This creates a `dist` folder.
    *   Go to [Vercel.com](https://vercel.com/new).
    *   Drag and drop the `dist` folder to deploy.

## Option 2: Netlify

1.  Run `npm run build` inside `client`.
2.  Go to [Netlify Drop](https://app.netlify.com/drop).
3.  Drag and drop the contents of the `client/dist` folder.
4.  Your site is live instantly!

## Notes
*   **Sign In**: Use the **"One-Click Sign In"** button (red 'G' icon) to access the dashboard.
*   **Predictor**: Works offline/instantly using the built-in college database.
*   **Backend**: The backend code is still there if you ever want to expand to a real database later, but it is not needed for this live demo.
