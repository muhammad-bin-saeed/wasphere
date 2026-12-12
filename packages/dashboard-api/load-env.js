// Local development only: read this package's .env (Node 20.12 or newer).
try {
  process.loadEnvFile();
} catch {
  // no .env file: use the real environment
}

// The Prisma client is generated inside this package, but @prisma/client looks
// for it in the root node_modules. Link it there once ('junction' also works on Windows).
const fs = require('fs');
const path = require('path');
const link = path.join(__dirname, '../../node_modules/.prisma');
if (!fs.existsSync(path.join(link, 'client'))) {
  fs.rmSync(link, { recursive: true, force: true });
  fs.symlinkSync(path.join(__dirname, 'node_modules/.prisma'), link, 'junction');
}
