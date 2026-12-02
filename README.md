Sales Performance Dashboard

A responsive sales analytics dashboard inspired by the supplied sales overview reference. It presents delivery and revenue KPIs, monthly trends, seller state performance, and payment method breakdowns.

## Preview

Open the live dashboard: [sales-dashboard-zcar.vercel.app](https://sales-dashboard-zcar.vercel.app)

## Features

- Sales KPI cards for delivered revenue, order count, average order value, and delivered items
- Monthly revenue and delivered order charts
- Revenue breakdown by seller state
- Payment method breakdown
- Date range, seller state, and payment filters
- Searchable state list and responsive dark interface
- GitHub source link in the dashboard footer

> **Sample data:** The figures are demo values inspired by the reference image. They are not connected to a live store or database.

## Tech stack

- [Next.js](https://nextjs.org/) with the App Router
- React and TypeScript
- Tailwind CSS 4 plus custom CSS
- SVG charts rendered in the app
- [Vercel](https://vercel.com/) for hosting and deployments

## Run locally

You need Node.js 20.9 or newer and Git installed.

```bash
git clone https://github.com/ashwinkhade/sales-dashboard.git
cd sales-dashboard
npm install
npm run dev
```

On Windows PowerShell, if script execution prevents `npm` from running, use the Windows command shim:

```powershell
npm.cmd install
npm.cmd run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Edit `app/page.tsx` to change the dashboard and `app/globals.css` to change its styling.

## Deploy on Vercel

This GitHub repository is connected to Vercel. Push a commit to the `main` branch and Vercel will build and deploy the update automatically. Preview deployments can also be created for other branches.

## Repository

[github.com/ashwinkhade/sales-dashboard](https://github.com/ashwinkhade/sales-dashboard)
