import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import React from 'react'


export default async function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
    const supabase = await createClient();
    
    const { data, error } = await supabase.auth.getUser();

    if (data?.user)
    {
        redirect("/");
    }
  return (
    <>
    {children}
    </>
  );
}

