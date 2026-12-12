// Local development only: read this package's .env (Node 20.12 or newer).
try {
  process.loadEnvFile();
} catch {
  // no .env file: use the real environment
}
