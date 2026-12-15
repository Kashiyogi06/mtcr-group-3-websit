# MTCR Group 3.0 website

A responsive HTML/CSS/JavaScript website with a Node.js + Express contact-form backend.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
```bash
npm install
npm start
```
Open http://localhost:3000

For development with automatic restart:
```bash
npm run dev
```

## Backend
- `GET /api/health` — health check
- `POST /api/contact` — validates and stores contact enquiries in `data/inquiries.json`
- Contact endpoint is rate-limited.
- Basic security headers are provided by Helmet.

## Before publishing
1. Confirm the organisation's legal name, address, official contact details and approved logo.
2. Verify every product/service/project description and obtain written approval for the Jaisalmer achievement announcement.
3. Replace placeholders with current, independently verified terms. Do not advertise guaranteed cashback, income, returns or travel rewards.
4. The Casino Token section is informational only; this starter does not provide betting, gambling, wallet, token sale or transaction features.
5. Add a privacy policy and consent wording reviewed for your jurisdiction.
6. For production, use HTTPS, a managed database, backups, monitoring, spam protection and an authenticated private admin system. Do not expose `data/inquiries.json` publicly.
7. Configure hosting to run `npm start` and set `PORT` if required.

## Contact enquiry storage
Submissions are saved on the server in `data/inquiries.json`. Keep this folder private and back it up securely. For a public production site, replace the JSON store with a managed database and add access controls.
