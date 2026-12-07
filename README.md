# ServiceNest

ServiceNest is a React frontend with a Node.js/Express and MongoDB backend.

## Run locally

Install dependencies in the backend and frontend folders, then run `npm run dev` from the project root. The frontend is available at `http://localhost:3000`; the API uses port `5001` by default.

## Publish the frontend with GitHub Pages

The GitHub Actions workflow in `.github/workflows/deploy-pages.yml` builds and publishes the frontend whenever changes are pushed to `main`.

1. In the repository on GitHub, open **Settings → Pages**.
2. Set **Build and deployment → Source** to **GitHub Actions**.
3. Push a commit to `main` and wait for the **Deploy to GitHub Pages** workflow to complete.
4. Open `https://surekhapotnuri.github.io/ServiceNest/`.

GitHub Pages is static hosting; it does not run the Express API or MongoDB. Service browsing works on Pages, but booking and admin API requests require the backend to be deployed separately. Set a repository Actions variable named `REACT_APP_API_URL` to the deployed API base URL (for example, `https://api.example.com/api`) before deploying. Configure the backend to allow the Pages site in its CORS settings. Keep database credentials and signing secrets on the backend host; do not put them in frontend variables.

GitHub Pages for public repositories does not require a paid 30-day trial or payment card. If a hosting website asks for billing details, check that you are on GitHub and that the repository is public before proceeding.
