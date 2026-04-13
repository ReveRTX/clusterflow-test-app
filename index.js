const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;
const PR_NUMBER = process.env.PR_NUMBER || 'unknown';
const BRANCH = process.env.BRANCH || 'unknown';
const COMMIT_SHA = process.env.COMMIT_SHA || 'unknown';

app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Clusterflow test app - Full lifecycle test v3.0',
    deployment: {
      pr_number: PR_NUMBER,
      branch: BRANCH,
      commit_sha: COMMIT_SHA,
      port: PORT
    },
    timestamp: new Date().toISOString()
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Test app listening on port ${PORT}`);
  console.log(`PR: ${PR_NUMBER}, Branch: ${BRANCH}, Commit: ${COMMIT_SHA}`);
});
