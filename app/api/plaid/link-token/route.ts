import { requireUser } from "@/lib/auth/require-user";
import { NextResponse} from "next/server";
import { plaidClient } from "@/lib/plaid/client"; 

export async function POST() {
    try {
        const { userId } = await requireUser();
        
        // 2) Create link token
        const response = await plaidClient.linkTokenCreate({
            user: {
                client_user_id: userId, // your ownership key
            },
            client_name: "Payspan",
            products: ["transactions" as any],
            country_codes: ["US" as any],
            language: "en",
            
            // Important for OAuth institutions (Capital One, Chase, etc.)
            redirect_uri: process.env.PLAID_REDIRECT_URI,
            
            // Optional but recommended (you can add webhook later)
            // webhook: `${process.env.NEXT_PUBLIC_APP_URL}/api/plaid/webhook`,
        });
        
        return NextResponse.json({ link_token: response.data.link_token });
    } catch (error: any) {
        console.log("Error creating link token:", error);
        const status = error?.status ?? 500;
        return NextResponse.json(
            {error: error?.message ?? "Failed to create link token"},
            {status}
        );
    }
}