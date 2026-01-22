import { AuthButton } from "@/components/auth-button";
import Sidebar from "@/components/Sidebar";
import { ThemeSwitcher } from "@/components/theme-switcher";
import Link from "next/link";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Home
  // Transactions
  // Budget
  // Inbox
  // Reports
  return (
    <main className="min-w-screen min-h-screen bg-zinc-100 flex text-stone-950">
      
      <Sidebar>
        <AuthButton />
        <ThemeSwitcher />
      </Sidebar>
        {children}
    </main>
    
  );
}
