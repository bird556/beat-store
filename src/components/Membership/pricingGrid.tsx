import { Mic, Headphones, AudioWaveform } from 'lucide-react';
import {
  PricingCard,
  type PricingTier,
} from '@/components/Membership/pricingCard';

const tiers: PricingTier[] = [
  {
    name: 'Artist',
    monthlyPrice: 29,
    yearlyPrice: 278,
    description:
      'Perfect for independent artists who need quality beats for their projects.',
    icon: <Mic className="size-5" />,
    features: [
      'Unlimited MP3 + WAV downloads',
      'Standard License included',
      '1-day email support',
      'Access to full beat catalog',
      'New releases every week',
    ],
  },
  {
    name: 'Pro Producer',
    monthlyPrice: 49,
    yearlyPrice: 470,
    description:
      'For serious producers who need stems and professional-grade licensing.',
    icon: <Headphones className="size-5" />,
    highlighted: true,
    badge: 'Most Popular',
    features: [
      'Everything in Artist',
      'Trackout Stems included',
      'Professional License',
      'Priority support',
      'Early access to new beats',
      'Collaboration tools',
    ],
  },
  {
    name: 'Studio Pass',
    monthlyPrice: 99,
    yearlyPrice: 950,
    description: 'The ultimate package for studios and top-tier producers.',
    icon: <AudioWaveform className="size-5" />,
    features: [
      'Everything in Pro Producer',
      'Unlimited Trackouts',
      '1 Custom Arrangement / month',
      'Private Discord access',
      'Exclusive unreleased beats',
      'Direct producer hotline',
    ],
  },
];

interface PricingGridProps {
  isYearly: boolean;
  onJoinNow: (tierName: string) => void;
}

export function PricingGrid({ isYearly, onJoinNow }: PricingGridProps) {
  return (
    <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-6 md:grid-cols-3 md:items-stretch">
      {tiers.map((tier, index) => (
        <PricingCard
          key={tier.name}
          tier={tier}
          isYearly={isYearly}
          index={index}
          onJoinNow={onJoinNow}
        />
      ))}
    </div>
  );
}
