// Simple environment validator for local/CI preflight
const requiredClient = [
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_ANON_KEY',
];

const requiredServer = [
  'PAYHERO_CHECKOUT_URL',
  'PAYHERO_ACCOUNT_ID',
  // at least one auth mechanism
  // SUPABASE_SERVICE_ROLE_KEY is optional for public-only deployments but recommended for server APIs
];

function check(vars) {
  const missing = vars.filter(v => !process.env[v]);
  return missing;
}

const missingClient = check(requiredClient);
const missingServer = check(requiredServer);

console.log('Environment preflight check');
if (missingClient.length) {
  console.error('Missing client env vars:', missingClient.join(', '));
} else {
  console.log('Client env OK');
}

if (missingServer.length) {
  console.warn('Missing server env vars (optional for some flows):', missingServer.join(', '));
} else {
  console.log('Server env OK');
}

// Check PayHero auth presence
const hasPayheroAuth = !!(process.env.PAYHERO_BASIC_AUTH_TOKEN || process.env.PAYHERO_BASIC_AUTH || (process.env.PAYHERO_API_USERNAME && process.env.PAYHERO_API_PASSWORD) || process.env.PAYHERO_API_KEY);
if (!hasPayheroAuth) {
  console.warn('No PayHero auth found: set PAYHERO_BASIC_AUTH_TOKEN or PAYHERO_API_USERNAME/PAYHERO_API_PASSWORD or PAYHERO_API_KEY');
} else {
  console.log('PayHero auth configured');
}

// If client envs missing, exit non-zero to fail CI
if (missingClient.length) {
  process.exitCode = 2;
}
