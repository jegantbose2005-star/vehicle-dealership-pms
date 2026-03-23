# DriveDesk PMS Starter

DriveDesk is a lightweight browser-based PMS starter for a vehicle dealership organization. It is designed as a clean first version you can run locally and publish online.

## Included modules

- Dashboard metrics
- Vehicle inventory management
- Customer and lead tracking
- Sales deal pipeline
- Service workshop jobs
- Internal task board

## Run locally

1. Open a terminal in `C:\Users\IT\Documents\New project 2`
2. Install dependencies:

```powershell
npm install
```

3. Start the app:

```powershell
npm start
```

4. Open the local address shown in the terminal, typically `http://localhost:3000`

You can also open [index.html](C:\Users\IT\Documents\New project 2\index.html) directly in a browser.

## Publish to GitHub Pages

1. Create a GitHub repository.
2. Push this folder to the `main` branch.
3. In the GitHub repository settings, enable GitHub Pages with GitHub Actions as the source.
4. Every push to `main` will deploy the site using [.github/workflows/deploy.yml](C:\Users\IT\Documents\New project 2\.github\workflows\deploy.yml).

## Notes

- Data is stored in the browser using `localStorage`.
- The page includes sample dealership data so the UI is populated on first load.
- New records added through the forms are saved automatically.

## Good next steps

- Add login and role-based permissions for sales, service, accounts, and admin users.
- Connect inventory and customer records to a real database and backend API.
- Add invoice generation, test-drive scheduling, and finance approval workflows.
- Introduce edit/delete actions, search, and downloadable reports.
