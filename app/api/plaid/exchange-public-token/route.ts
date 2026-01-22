import {requireUser} from '@/lib/auth/require-user';
import { NextResponse, NextRequest } from 'next/server';
import { plaidClient } from '@/lib/plaid/client';
import { ItemGetRequest, ItemPublicTokenExchangeRequest } from 'plaid';
import type { AccountsGetRequest, AccountsGetResponse, ItemGetResponse } from 'plaid';
import { encryptPlaidAccessToken } from '@/lib/crypto/plaid-token';
import { supabaseAdmin } from '@/lib/supabase/admin';

type ExchangePublicTokenBody = {
    public_token: unknown;
    institution_id?: unknown;
    institution_name?: unknown;
    accounts?: unknown;
    link_session_id?: unknown;
};

function isNonEmptyString(v: unknown): v is string {
    return typeof v === 'string' && v.trim().length > 0;
}

export async function POST(req: NextRequest) {
    // validate auth
    const { userId } = await requireUser();
    
    // Validate request body
    let body: ExchangePublicTokenBody;
    try {
        body = (await req.json()) as ExchangePublicTokenBody;
    } catch (error) {
        return NextResponse.json(
            {error: 'Invalid JSON body.'},
            {status: 400}
        )
    }
    
    const { public_token, institution_id, institution_name } = body;
    
    if (!isNonEmptyString(public_token)) {
        return NextResponse.json(
            { error: '`public_token` is required and must be a non-empty string.' },
            { status: 400 }
        );
    }
    
    const publicToken: string = public_token;

    if (institution_id !== undefined && !isNonEmptyString(institution_id)) {
        return NextResponse.json(
            { error: '`institution_id` must be a non-empty string when provided.' },
            { status: 400 }
        );
    }
    
    if (institution_name !== undefined && !isNonEmptyString(institution_name)) {
        return NextResponse.json(
            { error: '`institution_name` must be a non-empty string when provided.' },
            { status: 400 }
        );
    }
    
    const exchange_request: ItemPublicTokenExchangeRequest = {
        public_token: publicToken
    };
    let accessToken!: string, itemId!: string;
    try {
        const plaid_response = await plaidClient.itemPublicTokenExchange(exchange_request);
        accessToken = plaid_response.data.access_token;
        itemId = plaid_response.data.item_id;
    } catch (error) {
        return NextResponse.json(
            { error: 'Connection with Plaid failed, try again.' },
            { status: 400 }
        );
    }
    // check health of crendentials
    const item_request: ItemGetRequest = {
        access_token: accessToken
    }

    let item: ItemGetResponse['item'];
    let status: ItemGetResponse['status'];

    try {
        const item_response = await plaidClient.itemGet(item_request);
        
        ({item, status} = item_response.data);
    } catch (error) {
        return NextResponse.json(
            { error: 'Error fetching Plaid Item details. Try again.' },
            { status: 502 }
        );
    }

    const accounts_request: AccountsGetRequest = {
        access_token: accessToken
    };

    let accounts_api!: AccountsGetResponse['accounts'];

    try {
        const accounts_response = await plaidClient.accountsGet(accounts_request);
        accounts_api = accounts_response.data.accounts;
    } catch (error) {
        return NextResponse.json(
            {error: 'Error fetching Accounts details. Try again.'},
            {status: 502}
        )
    }

    const accountsForDB = accounts_api.map(a => ({
        plaid_account_id: a.account_id,
        name: a.name,
        official_name: a.official_name ?? null,
        mask: a.mask ?? null,
        type: String(a.type),
        subtype: a.subtype ? String(a.subtype) : null,
        raw: JSON.parse(JSON.stringify(a))
    }));

    const institutionId: string | null = institution_id === undefined ? null : institution_id;
    const institutionName: string | null = institution_name === undefined ? null : institution_name;
    const itemRaw = JSON.parse(JSON.stringify(item));
    const statusRaw = JSON.parse(JSON.stringify(status));
    const accountsJson = JSON.parse(JSON.stringify(accountsForDB));

    // encrypt accessToken
    const access_token_encrypted = encryptPlaidAccessToken(accessToken);
    // storing starts here
    let itemUuid: string;

try {
  const { data, error } = await supabaseAdmin.rpc("finalize_plaid_item_link", {
    p_user_id: userId,
    p_plaid_item_id: itemId,
    p_access_token_encrypted: access_token_encrypted,
    p_institution_id: institutionId,
    p_institution_name: institutionName,
    p_item_raw: itemRaw,
    p_status_raw: statusRaw,
    p_accounts: accountsJson,
  });

  if (error) {
    throw error;
  }

  itemUuid = data;
} catch (err) {
  console.error("RPC finalize_plaid_item_link failed:", err);

  return NextResponse.json(
    { error: "Failed to save bank connection" },
    { status: 500 }
  );
}

}