# Clusterflow Test App

A minimal Express.js application for testing Clusterflow deployments.

## Features

- Simple HTTP server on port 3000 (configurable via PORT env var)
- Returns deployment information (PR number, branch, commit SHA)
- Health check endpoint

## Endpoints

- `GET /` - Returns deployment info and status
- `GET /health` - Health check endpoint

## Environment Variables

- `PORT` - Server port (default: 3000)
- `PR_NUMBER` - Pull request number
- `BRANCH` - Git branch name
- `COMMIT_SHA` - Git commit SHA

## Local Development

```bash
npm install
npm start
```

## Testing

```bash
curl http://localhost:3000
curl http://localhost:3000/health
```
Testing with Linux binary - Mon Apr 13 19:21:09 IST 2026
