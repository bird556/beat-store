import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Can I cancel my subscription at any time?',
    answer:
      "Absolutely. You can cancel your membership anytime from your account settings. You'll continue to have access until the end of your current billing period. No hidden fees, no hassle.",
  },
  {
    question: "What's included in the Standard vs. Professional License?",
    answer:
      'The Standard License covers personal projects, mixtapes, and online streaming up to 500,000 streams. The Professional License unlocks unlimited commercial distribution, radio play, and sync licensing for film and TV.',
  },
  {
    question: 'What are Trackout Stems?',
    answer:
      'Trackout Stems are the individual audio files (drums, bass, melody, etc.) that make up each beat. They give you full creative control to mix, rearrange, and customize the production to fit your vision.',
  },
  {
    question: 'How does the Custom Arrangement work on the Studio Pass?',
    answer:
      'Each month, Studio Pass members can request one fully custom arrangement. Share your references, mood, tempo, and style preferences, and our producers will craft an exclusive beat tailored specifically for you.',
  },
  {
    question: 'Do I keep the beats if I cancel?',
    answer:
      "Yes. Any beats downloaded during your active subscription are yours to use under the license terms of your plan. However, you won't be able to download new beats after cancellation.",
  },
  {
    question: 'Can I upgrade or downgrade my plan?',
    answer:
      "Of course. You can switch plans at any time. When upgrading, you'll get immediate access to the new features. When downgrading, the change takes effect at the start of your next billing cycle.",
  },
];

export function FaqSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="mx-auto w-full max-w-2xl"
    >
      <div className="flex flex-col items-center gap-4 pb-8 text-center">
        <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          Frequently Asked Questions
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Got questions? We have answers.
        </p>
      </div>

      <div className="rounded-xl border bg-card p-2 shadow-sm">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="px-4 text-left text-sm font-medium text-foreground hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="px-4 text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </motion.section>
  );
}
