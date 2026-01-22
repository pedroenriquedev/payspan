'use client';

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { usePlaidLink } from "react-plaid-link";

export default function PlaidRedirectPage() {
    const searchParams = useSearchParams();

    const linkToken = searchParams.get('link_token');

    const { open } = usePlaidLink({
        token: linkToken,
        onSuccess: (public_token) => {
            console.log('OAuth succes. Public token: ', public_token);
            // TODO: send to backend exchange endpoint
        }
    });

    useEffect(() => {
        if (linkToken) {
            open();
        }
    }, [linkToken, open]);

    return <p>Finishing bank connection...</p>
}