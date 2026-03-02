import { motion } from 'framer-motion';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Music } from 'lucide-react';

interface PricingHeaderProps {
  isYearly: boolean;
  onToggle: (checked: boolean) => void;
}

export function PricingHeader({ isYearly, onToggle }: PricingHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center gap-6 text-center"
    >
      <div className="flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5">
        <Music className="size-4 text-primary" />
        <span className="text-sm font-medium text-primary">BirdieBands</span>
      </div>

      <h1 className="text-balance font-[family-name:var(--font-heading)] text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
        Membership & Pricing
      </h1>

      <p className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
        Unlock premium beats, stems, and exclusive production tools. Choose the
        plan that matches your creative vision.
      </p>

      <div className="flex items-center gap-3 rounded-full border bg-card p-1.5 px-4 shadow-sm">
        <Label
          htmlFor="billing-toggle"
          className={`cursor-pointer text-sm font-medium transition-colors ${
            !isYearly ? 'text-foreground' : 'text-muted-foreground'
          }`}
        >
          Monthly
        </Label>
        <Switch
          id="billing-toggle"
          checked={isYearly}
          onCheckedChange={onToggle}
        />
        <Label
          htmlFor="billing-toggle"
          className={`cursor-pointer text-sm font-medium transition-colors ${
            isYearly ? 'text-foreground' : 'text-muted-foreground'
          }`}
        >
          Yearly
        </Label>
        {isYearly && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary"
          >
            Save 20%
          </motion.span>
        )}
      </div>
    </motion.div>
  );
}
