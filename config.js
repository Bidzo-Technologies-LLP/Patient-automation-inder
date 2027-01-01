// Settings come from environment variables. See .env.example.
function requireEnv(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable ${name}. See .env.example.`);
  }
  return value;
}

module.exports = {
  officeAllyUsername: requireEnv('OFFICE_ALLY_USERNAME'),
  officeAllyPassword: requireEnv('OFFICE_ALLY_PASSWORD')
};
