"use client";

import { useCallback, useEffect, useState } from "react";
import { usePlaidLink } from "react-plaid-link";

export default function PlaidConnectButton() {
  const [linkToken, setLinkToken] = useState<string | null>(null);
  const [loadingToken, setLoadingToken] = useState(false);

  // Fetch link token once
  useEffect(() => {
    let cancelled = false;

    async function fetchToken() {
      setLoadingToken(true);
      try {
        const res = await fetch("/api/plaid/link-token", { method: "POST" });
        if (!res.ok) throw new Error(`link-token failed: ${res.status}`);
        const data = await res.json();
        if (!cancelled) setLinkToken(data.link_token);
      } finally {
        if (!cancelled) setLoadingToken(false);
      }
    }

    fetchToken();
    return () => {
      cancelled = true;
    };
  }, []);

  const onSuccess = useCallback((public_token: string, metadata: any) => {
    console.log("public_token:", public_token);
    console.log("metadata:", metadata);
    // next step: POST to /api/plaid/exchange-public-token
  }, []);

  const { open, ready } = usePlaidLink({
    token: linkToken,
    onSuccess,
  });

  return (
    <button
      type="button"
      onClick={() => open()}
      disabled={!ready || loadingToken}
      className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
    >
      {loadingToken ? "Loading…" : "Connect Bank Account"}
    </button>
  );
}
