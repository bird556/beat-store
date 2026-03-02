import { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { PricingHeader } from '@/components/Membership/pricingHeader';
import { PricingGrid } from '@/components/Membership/pricingGrid';
import { FaqSection } from '@/components/Membership/FAQSection';

const MembershipJoin = () => {
  const [isYearly, setIsYearly] = useState(false);

  function handleJoinNow(tierName: string) {
    toast('Redirecting to Stripe...', {
      icon: '🔒',
      style: {
        borderRadius: '10px',
        background: 'var(--card)',
        color: 'var(--card-foreground)',
        border: '1px solid var(--border)',
      },
    });
  }
  return (
    <>
      <main className="flex min-h-screen flex-col items-center px-4 py-16 md:px-8 md:py-24">
        <div className="flex w-full max-w-6xl flex-col items-center gap-16">
          <PricingHeader isYearly={isYearly} onToggle={setIsYearly} />
          <PricingGrid isYearly={isYearly} onJoinNow={handleJoinNow} />
          <FaqSection />

          <p className="pb-8 text-center text-xs text-muted-foreground">
            All plans include a 7-day free trial. No credit card required to
            start.
          </p>
        </div>
      </main>
    </>
  );
};

export default MembershipJoin;
