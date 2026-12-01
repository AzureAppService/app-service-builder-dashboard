# Northstar — commerce dashboard starter

A self-contained Next.js dashboard for [Azure App Service Builder](https://builder.appservice.azure.com/docs/). It includes fictional orders, paid revenue and order metrics, two charts, and a filterable, paginated order table. It needs no database, Azure dependency, or visitor sign-in.

[Open the hosted demo](https://northstar-dashboard-js-8ce24ce2.app.westus2.builderapps.dev).

## Run locally

With Node.js 24:

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. To check your changes, run `npm run lint`, `npm test`, and `npm run build`. `npm start` starts the packaged production app.

## Deploy to App Service Builder

Use the [Builder ZIP-source guide](https://builder.appservice.azure.com/docs/guides/deploy-zip-source/) or connect a repository containing this starter. Keep `builder.yaml` at the source root. The manifest builds the standalone Next.js server and checks `/health` on port 8080. No variables are required.

If your directory defaults to requiring [visitor sign-in](https://builder.appservice.azure.com/docs/guides/authentication/), set Authentication to **Off** only when you intend to share the fictional data publicly and your organization allows it.

## Make it yours

- Rename Northstar and update the browser title in `app/dashboard.jsx` and `app/layout.jsx`. Change the colors in `app/styles.css`.
- Replace the fictional orders in `lib/source.mjs` with your own **public, non-sensitive** data. Keep ISO dates and integer cents; the dashboard sends all loaded rows to the browser. The period filter uses the most recent months present in the dataset rather than the current clock.
- Change KPI definitions and filter behavior in `lib/metrics.mjs`; edit the charts and table in `app/dashboard.jsx`. Revenue and average order value use only paid orders.
