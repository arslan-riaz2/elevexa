import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Check,
  X,
  HelpCircle,
  ChevronDown,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SectionHeader from '../components/ui/SectionHeader';

// Pricing Card Component
const PricingCard = ({
  name,
  description,
  price,
  features,
  isPopular = false,
  delay = 0,
}: {
  name: string;
  description: string;
  price: string;
  features: { text: string; included: boolean }[];
  isPopular?: boolean;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className={`relative ${isPopular ? 'lg:-translate-y-4' : ''}`}
  >
    {isPopular && (
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent text-white text-sm font-semibold rounded-full flex items-center gap-1">
        <Sparkles className="w-4 h-4" /> Most Popular
      </div>
    )}
    <Card
      className={`p-8 h-full ${
        isPopular
          ? 'border-2 border-accent bg-gradient-to-b from-accent/5 to-transparent'
          : ''
      }`}
    >
      <div className="mb-6">
        <h3 className="text-xl font-bold text-primary mb-2">{name}</h3>
        <p className="text-dark/60 text-sm">{description}</p>
      </div>

      <div className="mb-8">
        <span className="text-4xl font-bold text-primary">{price}</span>
        {price !== 'Custom' && <span className="text-dark/60">/month</span>}
      </div>

      <ul className="space-y-4 mb-8">
        {features.map((feature) => (
          <li key={feature.text} className="flex items-start gap-3">
            {feature.included ? (
              <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
            ) : (
              <X className="w-5 h-5 text-gray-300 flex-shrink-0 mt-0.5" />
            )}
            <span
              className={
                feature.included ? 'text-dark/70' : 'text-dark/40'
              }
            >
              {feature.text}
            </span>
          </li>
        ))}
      </ul>

      <Button
        to="/contact"
        variant={isPopular ? 'primary' : 'secondary'}
        className="w-full"
      >
        Book Consultation
      </Button>
    </Card>
  </motion.div>
);

// FAQ Item Component
const FAQItem = ({
  question,
  answer,
  isOpen,
  onClick,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="border-b border-gray-100"
  >
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between py-5 text-left"
    >
      <span className="text-lg font-medium text-primary">{question}</span>
      <ChevronDown
        className={`w-5 h-5 text-accent transition-transform duration-300 ${
          isOpen ? 'rotate-180' : ''
        }`}
      />
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <p className="pb-5 text-dark/60 leading-relaxed">{answer}</p>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
);

const pricingPlans = [
  {
    name: 'Starter',
    description: 'Perfect for new sellers looking to establish their presence on Amazon.',
    price: '$997',
    features: [
      { text: 'Up to $10K monthly ad spend', included: true },
      { text: 'Sponsored Products management', included: true },
      { text: 'Bi-weekly optimization', included: true },
      { text: 'Monthly performance report', included: true },
      { text: 'Email support', included: true },
      { text: 'Sponsored Brands management', included: false },
      { text: 'DSP advertising', included: false },
      { text: 'Listing optimization', included: false },
      { text: 'Dedicated account manager', included: false },
    ],
  },
  {
    name: 'Growth',
    description: 'Ideal for growing brands ready to scale their Amazon business.',
    price: '$2,497',
    features: [
      { text: 'Up to $50K monthly ad spend', included: true },
      { text: 'Sponsored Products management', included: true },
      { text: 'Weekly optimization', included: true },
      { text: 'Weekly performance reports', included: true },
      { text: 'Priority email & chat support', included: true },
      { text: 'Sponsored Brands management', included: true },
      { text: 'Listing optimization', included: true },
      { text: 'Keyword research', included: true },
      { text: 'Dedicated account manager', included: true },
      { text: 'DSP advertising', included: false },
    ],
    isPopular: true,
  },
  {
    name: 'Enterprise',
    description: 'Comprehensive solution for established brands with complex needs.',
    price: 'Custom',
    features: [
      { text: 'Unlimited monthly ad spend', included: true },
      { text: 'Full PPC management suite', included: true },
      { text: 'Daily optimization', included: true },
      { text: 'Real-time dashboard access', included: true },
      { text: '24/7 priority support', included: true },
      { text: 'DSP advertising', included: true },
      { text: 'Complete listing optimization', included: true },
      { text: 'Brand strategy consulting', included: true },
      { text: 'Storefront design', included: true },
      { text: 'Dedicated account team', included: true },
    ],
  },
];

const faqItems = [
  {
    question: 'How long before I see PPC results improve?',
    answer: 'Most clients see noticeable improvements within the first 2-4 weeks. However, PPC optimization is an ongoing process, and the best results typically come from consistent optimization over 3-6 months.',
  },
  {
    question: 'Do you work with new Amazon sellers?',
    answer: 'Absolutely! Our Starter plan is specifically designed for new sellers. We help you establish a solid advertising foundation from day one, avoiding costly beginner mistakes.',
  },
  {
    question: 'What Amazon marketplaces do you manage?',
    answer: 'We manage campaigns across all major Amazon marketplaces including US, UK, Canada, Germany, France, Italy, Spain, Japan, and more. Our team has experience with marketplace-specific nuances.',
  },
  {
    question: 'Can you guarantee lowering my ACOS?',
    answer: 'While we cannot guarantee specific results (anyone who does is being dishonest), our track record shows an average ACOS reduction of 40-60% for clients who follow our recommendations.',
  },
  {
    question: 'How often will I receive reports?',
    answer: 'Reporting frequency depends on your plan. Starter clients receive monthly reports, Growth clients get weekly updates, and Enterprise clients have access to real-time dashboards plus custom reporting schedules.',
  },
  {
    question: 'What is your contract length?',
    answer: 'We offer flexible month-to-month agreements. However, we recommend a minimum of 3 months to see the full impact of our optimization efforts. We also offer discounted rates for 6 and 12-month commitments.',
  },
  {
    question: 'Do I need to give you access to my Amazon account?',
    answer: 'Yes, we need advertising access to manage your campaigns. We use official Amazon granting methods, and you maintain full ownership and can revoke access at any time.',
  },
  {
    question: 'What makes Elevexa different from other agencies?',
    answer: 'We combine advanced data analytics with experienced human expertise. Unlike fully automated solutions, we provide strategic thinking and personalized attention. Our team brings over 8 years of Amazon experience and manages over $10M in annual ad spend.',
  },
];

const comparisonFeatures = [
  { feature: 'Monthly Ad Spend Limit', starter: '$10K', growth: '$50K', enterprise: 'Unlimited' },
  { feature: 'Optimization Frequency', starter: 'Bi-weekly', growth: 'Weekly', enterprise: 'Daily' },
  { feature: 'Reporting', starter: 'Monthly', growth: 'Weekly', enterprise: 'Real-time' },
  { feature: 'Support', starter: 'Email', growth: 'Priority Support', enterprise: '24/7 Priority' },
  { feature: 'Account Management', starter: 'Shared', growth: 'Dedicated', enterprise: 'Team' },
  { feature: 'DSP Advertising', starter: false, growth: false, enterprise: true },
  { feature: 'Listing Optimization', starter: false, growth: true, enterprise: true },
  { feature: 'Storefront Design', starter: false, growth: false, enterprise: true },
];

export default function Pricing() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary via-primary to-primary/95 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />
        </div>

        <div className="section-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent text-sm font-semibold mb-6">
              Pricing Plans
            </span>
            <h1 className="text-white mb-6">
              Transparent Pricing for Every Budget
            </h1>
            <p className="text-lg text-white/70 leading-relaxed">
              Choose the plan that fits your Amazon business goals. No hidden fees, no surprises.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-4 lg:mt-8">
            {pricingPlans.map((plan, i) => (
              <PricingCard key={plan.name} {...plan} delay={i * 0.1} />
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-dark/60 mt-8"
          >
            All plans include setup, strategy development, and ongoing optimization.
          </motion.p>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <SectionHeader
            badge="Compare Plans"
            title="Detailed Feature Comparison"
            subtitle="See exactly what's included in each plan."
          />

          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-primary">
                      Feature
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-primary">
                      Starter
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-accent">
                      Growth
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-primary">
                      Enterprise
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((row, i) => (
                    <motion.tr
                      key={row.feature}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                      className="border-b border-gray-50"
                    >
                      <td className="px-6 py-4 text-sm text-dark/70">
                        {row.feature}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {typeof row.starter === 'boolean' ? (
                          row.starter ? (
                            <Check className="w-5 h-5 text-success mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-300 mx-auto" />
                          )
                        ) : (
                          <span className="text-sm text-dark/70">{row.starter}</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center bg-accent/5">
                        {typeof row.growth === 'boolean' ? (
                          row.growth ? (
                            <Check className="w-5 h-5 text-success mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-300 mx-auto" />
                          )
                        ) : (
                          <span className="text-sm text-dark/70">{row.growth}</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {typeof row.enterprise === 'boolean' ? (
                          row.enterprise ? (
                            <Check className="w-5 h-5 text-success mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-300 mx-auto" />
                          )
                        ) : (
                          <span className="text-sm text-dark/70">{row.enterprise}</span>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="section-padding bg-white">
        <div className="section-container">
          <SectionHeader
            badge="FAQ"
            title="Frequently Asked Questions"
            subtitle="Find answers to common questions about our services."
          />

          <div className="max-w-3xl mx-auto">
            {faqItems.map((faq, i) => (
              <FAQItem
                key={faq.question}
                question={faq.question}
                answer={faq.answer}
                isOpen={openFAQ === i}
                onClick={() => setOpenFAQ(openFAQ === i ? null : i)}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-dark/60 mb-4">Still have questions?</p>
            <Button to="/contact">Contact Our Team</Button>
          </motion.div>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <Card className="max-w-4xl mx-auto p-8 md:p-12 text-center">
            <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-6">
              <Star className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-2xl font-bold text-primary mb-4">
              No Long-Term Commitments
            </h3>
            <p className="text-dark/70 leading-relaxed mb-6">
              We believe our results speak for themselves. That's why we offer month-to-month flexibility on all plans. If you're not seeing results, we'll work to make it right or you can cancel anytime.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-success" />
                <span className="text-dark/70">No setup fees</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-success" />
                <span className="text-dark/70">Cancel anytime</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-success" />
                <span className="text-dark/70">Money-back guarantee</span>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-primary via-primary to-accent/20">
        <div className="section-container text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white mb-6"
          >
            Ready to Get Started?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/70 mb-8 max-w-2xl mx-auto"
          >
            Book a free consultation and let's discuss how we can help you achieve your Amazon goals.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Button to="/contact">Book Free Consultation</Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
