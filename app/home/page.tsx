import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Bell, CircleDollarSign, CreditCard, Eye, Landmark, Megaphone, PiggyBank, Scroll } from "lucide-react";
import Card from "@/components/Card";
import CardBox from "@/components/CardBox";
import { Progress } from "@/components/ui/progress";
import CardContainer from "@/components/CardContainer";
import BankCard from "@/components/BankCard";
import CreditCardCard from "@/components/CreditCardCard";
import transactions from "../../utils/transactions_demo";
import balance from "../../utils/balance_demo"; 
import PlaidConnectButton from "@/components/ui/PlaidConnectButton";


export default async function ProtectedPage() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getUser();
  
  // this protects the page
  if (error || !data?.user) {
    redirect("/auth/login");
  }

  return (
    <section className="p-8 w-full">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="text-xs">Pay period <span className="font-bold">8/13/2025</span> &rarr; <span className="font-bold">8/26/2025</span> &#8226; 3 days left </p>

      
      <CardContainer title="Overview" Icon={Eye}>

        <Card title="Balances" Icon={Scroll}>
          <div className="flex gap-3 my-2">
            <CardBox title="assets" amount="$7,710.42" />
            <CardBox title="credit due" amount="$932.66" />
          </div>
          <CardBox title="net" amount="$6,777.76" />
        </Card>
        
        <Card title='Budget' Icon={PiggyBank}>
          <div className="flex gap-3 my-2">
            <CardBox title="spent" amount="$1,480.33" />
            <CardBox title="goal" amount="$2,500.00"/>
          </div>
            <div className="mt-5">
              {/* other params: max, getValueLabel(function) */}
              <div className="flex justify-between text-xs opacity-50 mb-2">
                <span>Budget progress</span>
                <span>59%</span>
              </div>
              <Progress value={59} className="h-4" />
            </div>
        </Card>

        <Card title="Alerts" Icon={Bell}>
          <p>You've reached 59% of your pay-period budget.</p>
          <p>Netflix increased by 12% vs last period.</p>
          <p>7 transactions need review in inbox.</p>
        </Card>

      </CardContainer>
      <CardContainer title="Bank Accounts" Icon={Landmark}>
        
        <BankCard title="TD Bank" account_type="Checkings" Icon={CircleDollarSign}
        balance="$2,310.42"
        />

        <BankCard title="TD Bank" account_type="Savings" Icon={CircleDollarSign}
        balance="$10.42"
        />
        <div className="place-self-center font-bold">
          <PlaidConnectButton />
        </div>
      </CardContainer>

      <CardContainer title="Credit Cards" Icon={CreditCard}>
        <CreditCardCard title="Capital One Venture" balance={4550.84} limit={5000}
          last_digits="8901" apr="22.49%" 
        />

        <CreditCardCard title="DISCOVER" balance={3425.30} limit={14340}
          last_digits="6534" apr="22.49%" 
        />

        <div className="place-self-center font-bold">
          Add CC
        </div>
      </CardContainer>  


    </section>
  );
}
