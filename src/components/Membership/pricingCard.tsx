import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';
export interface PricingTier {
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  description: string;
  features: string[];
  icon: ReactNode;
  highlighted?: boolean;
  badge?: string;
}

interface PricingCardProps {
  tier: PricingTier;
  isYearly: boolean;
  index: number;
  onJoinNow: (tierName: string) => void;
}

export function PricingCard({
  tier,
  isYearly,
  index,
  onJoinNow,
}: PricingCardProps) {
  const price = isYearly ? tier.yearlyPrice : tier.monthlyPrice;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      whileHover={{ scale: 1.02 }}
      className={cn('relative flex', tier.highlighted && 'z-10')}
    >
      {tier.highlighted && (
        <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-br dark:from-green-400 dark:via-green-400/60 dark:to-green-400/30 from-primary via-primary/60 to-primary/30 opacity-100" />
      )}

      <Card
        className={cn(
          'relative flex w-full flex-col',
          tier.highlighted
            ? 'border-0 bg-background shadow-lg shadow-primary/10'
            : 'border border-border bg-background',
        )}
      >
        {tier.badge && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
            <span className="rounded-full dark:!bg-green-400 bg-primary px-3 py-1 text-xs font-semibold dark:!text-background text-primary-foreground shadow-md">
              {tier.badge}
            </span>
          </div>
        )}

        <CardHeader className="gap-3 pb-2">
          <div className="flex items-center gap-3">
            <div
              className={cn(
                'flex size-10 items-center justify-center rounded-lg',
                tier.highlighted
                  ? 'bg-primary/15 text-primary'
                  : 'bg-secondary text-muted-foreground',
              )}
            >
              {tier.icon}
            </div>
            <CardTitle className="font-[family-name:var(--font-heading)] text-xl">
              {tier.name}
            </CardTitle>
          </div>

          <p className="text-sm leading-relaxed text-muted-foreground">
            {tier.description}
          </p>

          <div className="flex items-baseline gap-1 pt-2">
            <motion.span
              key={price}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="font-[family-name:var(--font-heading)] text-4xl font-bold tracking-tight text-foreground"
            >
              ${price}
            </motion.span>
            <span className="text-sm text-muted-foreground">
              /{isYearly ? 'yr' : 'mo'}
            </span>
          </div>
        </CardHeader>

        <CardContent className="flex-1 pt-2">
          <div className="h-px bg-border" />
          <ul className="flex flex-col gap-3 pt-6" role="list">
            {tier.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <div
                  className={cn(
                    'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full',
                    tier.highlighted
                      ? 'bg-primary/15 text-primary'
                      : 'bg-secondary text-muted-foreground',
                  )}
                >
                  <Check className="size-3" strokeWidth={3} />
                </div>
                <span className="text-sm leading-relaxed text-foreground/80">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </CardContent>

        <CardFooter className="pt-4">
          <Button
            onClick={() => onJoinNow(tier.name)}
            className={cn(
              'w-full font-medium',
              tier.highlighted
                ? 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/20'
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
            )}
            size="lg"
          >
            Join Now
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
