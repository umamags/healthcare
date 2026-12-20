# Deployment Guide

This project has an automated deployment workflow for ai-lab.in.

---

## ai-lab.in Deployment

**URL:** https://ai-lab.in/healthcare

The ai-lab.in workflow deploys via SSH/SCP. You need to configure GitHub secrets.

### Setup

Add these secrets to your GitHub repository:

1. **Settings → Secrets and variables → Actions**
2. Click "New repository secret" and add:

| Secret Name | Value |
|---|---|
| `SSH_HOST` | ai-lab.in server hostname/IP |
| `SSH_PORT` | SSH port (usually 22) |
| `SSH_USER` | SSH username |
| `SSH_PRIVATE_KEY` | Your private SSH key (contents of ~/.ssh/id_rsa) |
| `SSH_TARGET_DIR` | Target directory on server (e.g., `/home/username/public_html/healthcare`) |

### How to get your SSH private key

```bash
# Copy your private key
cat ~/.ssh/id_rsa
```

Paste the entire contents into the `SSH_PRIVATE_KEY` secret.

### How it works

1. Pushes to `main`/`master` trigger the build
2. App builds with `npm run build`
3. SSH connects to ai-lab.in server
4. Removes old files from `SSH_TARGET_DIR`
5. Copies new files via SCP
6. Verifies deployment

---

## Build Command

The deployment uses:

```bash
npm run build
```

This command:
1. Builds the React app with Vite
2. Outputs to `dist/`

---

## Testing Locally

To test the build locally:

```bash
npm run build
npm run preview
```

The built app will be in `dist/` and accessible at http://localhost:4173/healthcare/

---

## Context Root

The app is served with context root `/healthcare/`:

- ai-lab.in: https://ai-lab.in/healthcare/

This is configured in `vite.config.js` with `base: '/healthcare/'`

---

## Development

To develop locally:

```bash
npm run dev
```

This starts a development server at http://localhost:5173/ with hot module reloading.
