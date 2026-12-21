# TokenTrim

## 1. About

TokenTrim is an LLM cost optimization platform designed to help developers, freelancers, and teams understand their AI API spending and identify opportunities to reduce costs. It combines AI-powered workload intake with a deterministic pricing engine to compare models, estimate costs, and recommend cost-saving strategies.

## Live Application

**Live demo:** https://token-trim-qq24.vercel.app/

**GitHub repository:** https://github.com/kritikaa1302/TokenTrim

**Demo video:** https://drive.google.com/file/d/19zLrn69MDviNSjuaf1BUL1hwgE0FCMyX/view?usp=sharing

## Screenshots

### Homepage
![TokenTrim Homepage](screenshots/homepage.png)

### Workload Audit
![TokenTrim Workload Audit](screenshots/audit.png)

### Optimization Results
![TokenTrim Results Dashboard](screenshots/results.png)

**Demo Video:** [Watch TokenTrim Demo](https://drive.google.com/file/d/19zLrn69MDviNSjuaf1BUL1hwgE0FCMyX/view?usp=sharing)

## 3. Quick Start

### Prerequisites
- Node.js
- npm
- Supabase project
- Google Gemini API key
- Resend account for email functionality

### Installation

Clone the repository:

```bash
git clone https://github.com/kritikaa1302/TokenTrim.git
cd TokenTrim
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env.local` file in the project root using the following variables from `.env.example`:

```env
GEMINI_API_KEY=
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
RESEND_API_KEY=
RESEND_FROM_EMAIL=
APP_URL=http://localhost:3000
```

Add the corresponding values from your service dashboards. Never commit actual API keys or secret values to GitHub.

### Run Locally

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Run Checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

### Deployment

TokenTrim is deployed on Vercel.

To deploy your own instance:

1. Import the GitHub repository into Vercel.
2. Add the required environment variables under Project Settings → Environment Variables.
3. Deploy the application.
4. Verify the deployed application and its integrations.

## 4. Decisions

### 1. Deterministic Pricing Engine
**Decision:** Use deterministic application logic for cost calculations instead of relying on an LLM.

**Trade-off:** This provides predictable and testable calculations, but requires maintaining accurate provider pricing information.

### 2. AI-Powered Natural Language Intake
**Decision:** Use Google Gemini to convert plain-English workload descriptions into structured workload data, with validation before processing.

**Trade-off:** This makes workload entry easier, but AI-extracted information can require user review and correction.

### 3. Centralized Model and Pricing Catalogue
**Decision:** Maintain provider pricing and model capability information in a centralized catalogue.

**Trade-off:** This keeps calculations and recommendations consistent, but pricing and model updates require catalogue maintenance.

### 4. Supabase for Data Persistence
**Decision:** Use Supabase to store audit reports and lead information.

**Trade-off:** This reduces the need to maintain custom database infrastructure, but introduces a dependency on an external managed service.

### 5. Server-Side AI Integration
**Decision:** Process Gemini API requests through server-side routes rather than exposing API credentials in the browser.

**Trade-off:** This protects credentials and centralizes usage controls, but adds server-side processing and requires careful API budget management.

## 5. Deployed URL

**Live Application:** https://token-trim-qq24.vercel.app/

**GitHub Repository:** https://github.com/kritikaa1302/TokenTrim