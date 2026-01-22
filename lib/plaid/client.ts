import { Configuration, PlaidApi, PlaidEnvironments } from 'plaid';

if (typeof window !== "undefined") {
    throw new Error("Plaid client must only be used on the server.");
}

const {
    PLAID_CLIENT_ID,
    PLAID_SECRET,
    PLAID_ENV
} = process.env;

if (!PLAID_CLIENT_ID || !PLAID_SECRET || !PLAID_ENV) {
    throw new Error('Missing Plaid enviroment variables');
}

// Map env string → Plaid environment
const plaidEnvironment =
  PLAID_ENV === "production"
    ? PlaidEnvironments.production
    : PLAID_ENV === "development"
    ? PlaidEnvironments.development
    : PlaidEnvironments.sandbox;


const configuration = new Configuration({
  basePath: plaidEnvironment,
  baseOptions: {
    headers: {
      'PLAID-CLIENT-ID': PLAID_CLIENT_ID,
      'PLAID-SECRET': PLAID_SECRET,
    },
  },
});

export const plaidClient = new PlaidApi(configuration);