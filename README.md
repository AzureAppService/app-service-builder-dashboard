# Northstar — commerce dashboard starter

A self-contained Next.js dashboard for [Azure App Service Builder](https://builder.appservice.azure.com/docs/). It includes fictional orders, paid revenue and order metrics, two charts, and a filterable, paginated order table. It needs no database, Azure dependency, or visitor sign-in.

[Open the hosted demo](https://northstar-dashboard-js-8ce24ce2.app.westus2.builderapps.dev).

## Run locally

Install Git and Node.js 24 (including npm), then clone the starter or your own fork:

```sh
git clone https://github.com/AzureAppService/app-service-builder-dashboard.git
cd app-service-builder-dashboard
npm ci
npm run dev
```

Open `http://localhost:3000`. Stop the dev server before checking the production build on the same port:

```sh
npm run lint
npm test
npm run build
npm start
```

## Deploy to App Service Builder

Use an Azure subscription with permission to create and deploy Builder apps in a [supported region](https://builder.appservice.azure.com/docs/resources/regions/) with Node.js 24 (for example, West US 2). Builder is a development/test preview.

1. Fork the starter and push any changes to your fork. In the [Builder Portal](https://builder.appservice.azure.com/), select **Create > Let Builder handle it**, authorize the Builder GitHub App for the fork, and select the fork and branch. Use the repository root as the source root.
2. Select your test subscription, resource group and region, then **Create and deploy**. The manifest builds the standalone Next.js server and checks `/health` on port 8080. No variables are required.
3. Wait for success in **Versions**, then open the runtime URL from **Overview**. Confirm the dashboard shows **Demo data** and **129 orders** before applying any filters.

If your directory defaults to requiring [visitor sign-in](https://builder.appservice.azure.com/docs/guides/authentication/), set Authentication to **Off** only when you intend to share the fictional data publicly and your organization allows it.

To deploy local files instead, follow the [Builder CLI ZIP-source walkthrough](https://builder.appservice.azure.com/docs/guides/deploy-zip-source/). Put `builder.yaml` at the ZIP root and pass the same file separately, byte for byte: `builder app deploy ... --source-archive ./dashboard.zip --manifest ./builder.yaml`. Alternatively, pass the prepared source directory with `--source .` instead of uploading an archive.

## Make it yours

- Rename Northstar and update the browser title in `app/dashboard.jsx` and `app/layout.jsx`. Change the colors in `app/styles.css`.
- Replace the fictional orders in `lib/source.mjs` with your own **public, non-sensitive** data. Keep ISO dates and integer cents; the dashboard sends all loaded rows to the browser. The period filter uses the most recent months present in the dataset rather than the current clock.
- Change KPI definitions and filter behavior in `lib/metrics.mjs`; edit the charts and table in `app/dashboard.jsx`. Revenue and average order value use only paid orders.
