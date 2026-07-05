import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  Target,
  ArrowRight,
  Play,
} from 'lucide-react';
import { FaAmazon } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SectionHeader from '../components/ui/SectionHeader';
import useCountUp from '../hooks/useCountUp';

// Case Study Card Component
const CaseStudyCard = ({
  title,
  industry,
  challenge,
  solution,
  results,
  image,
  delay = 0,
}: {
  title: string;
  industry: string;
  challenge: string;
  solution: string;
  results: {
    revenue: { before: string; after: string };
    acos: { before: string; after: string };
    roas: { before: string; after: string };
    sales: { before: string; after: string };
  };
  image: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
  >
    <Card className="overflow-hidden group">
      {/* Image */}
      <div className="aspect-video bg-gradient-to-br from-primary to-accent/30 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-6xl text-white/20 font-bold">{image}</span>
        </div>
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-accent text-white text-sm font-semibold rounded-full">
            {industry}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-primary mb-3">{title}</h3>

        {/* Results Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <ResultItem label="Revenue" before={results.revenue.before} after={results.revenue.after} />
          <ResultItem label="ACOS" before={results.acos.before} after={results.acos.after} />
          <ResultItem label="ROAS" before={results.roas.before} after={results.roas.after} isROAS />
          <ResultItem label="Monthly Sales" before={results.sales.before} after={results.sales.after} />
        </div>

        {/* Challenge & Solution */}
        <div className="space-y-3 mb-6">
          <div>
            <span className="text-xs text-dark/40 uppercase font-semibold">Challenge</span>
            <p className="text-sm text-dark/60">{challenge}</p>
          </div>
          <div>
            <span className="text-xs text-dark/40 uppercase font-semibold">Solution</span>
            <p className="text-sm text-dark/60">{solution}</p>
          </div>
        </div>

        <Link to="/contact" className="btn-secondary w-full text-center block">
          Request Similar Results
        </Link>
      </div>
    </Card>
  </motion.div>
);

// Result Item Component
const ResultItem = ({
  label,
  before,
  after,
  isROAS = false,
}: {
  label: string;
  before: string;
  after: string;
  isROAS?: boolean;
}) => {
  const isImprovement = isROAS
    ? parseFloat(after) > parseFloat(before)
    : label === 'ACOS'
    ? parseFloat(after) < parseFloat(before)
    : true;

  return (
    <div className="text-center p-3 bg-gray-50 rounded-xl">
      <span className="text-xs text-dark/40">{label}</span>
      <div className="flex items-center justify-center gap-1 mt-1">
        <span className="text-xs text-dark/50 line-through">{before}</span>
        <TrendingUp className={`w-3 h-3 ${isImprovement ? 'text-success' : 'text-red-500'}`} />
        <span className="text-sm font-bold text-primary">{after}</span>
      </div>
    </div>
  );
};

// Stat Counter Component
const StatCounter = ({
  value,
  suffix = '',
  label,
  delay = 0,
}: {
  value: number;
  suffix?: string;
  label: string;
  delay?: number;
}) => {
  const { ref, value: displayValue } = useCountUp({
    end: value,
    duration: 2000,
    delay,
    suffix,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="text-center"
    >
      <span
        ref={ref}
        className="block text-3xl md:text-4xl font-bold text-white mb-2"
      >
        {displayValue}
      </span>
      <span className="text-white/70">{label}</span>
    </motion.div>
  );
};

const caseStudies = [
  {
    title: 'Vitality Health Supplements',
    industry: 'Health & Wellness',
    challenge: 'High ACOS (38%) eating into profit margins with stagnant growth and poor campaign structure.',
    solution: 'Complete campaign restructure, advanced keyword targeting, and bid optimization with negative keyword pruning.',
    results: {
      revenue: { before: '$30K', after: '$180K' },
      acos: { before: '38%', after: '17%' },
      roas: { before: '2.8x', after: '7.1x' },
      sales: { before: '250', after: '1,400' },
    },
    image: 'VH',
  },
  {
    title: 'KitchenPro Gadgets',
    industry: 'Home & Kitchen',
    challenge: 'Unable to scale beyond $45K monthly revenue due to fierce competition and inefficient ad spend.',
    solution: 'Strategic product targeting, enhanced brand campaigns, and DSP integration for remarketing.',
    results: {
      revenue: { before: '$45K', after: '$220K' },
      acos: { before: '42%', after: '19%' },
      roas: { before: '2.1x', after: '6.8x' },
      sales: { before: '450', after: '2,100' },
    },
    image: 'KP',
  },
  {
    title: 'BeautyEssence Skincare',
    industry: 'Beauty & Personal Care',
    challenge: 'Premium beauty brand struggling with low visibility and minimal brand awareness on Amazon.',
    solution: 'Complete listing overhaul, A+ content creation, and strategic Sponsored Brands video campaigns.',
    results: {
      revenue: { before: '$25K', after: '$165K' },
      acos: { before: '35%', after: '15%' },
      roas: { before: '2.5x', after: '8.2x' },
      sales: { before: '180', after: '1,200' },
    },
    image: 'BE',
  },
  {
    title: 'TechGear Electronics',
    industry: 'Electronics',
    challenge: 'New product launches failing to gain traction, high cost per click eating profitability.',
    solution: 'Strategic launch timing, aggressive rank building, and optimal bid management during launch phase.',
    results: {
      revenue: { before: '$20K', after: '$140K' },
      acos: { before: '55%', after: '22%' },
      roas: { before: '1.8x', after: '5.5x' },
      sales: { before: '120', after: '850' },
    },
    image: 'TG',
  },
  {
    title: 'SportFit Athletics',
    industry: 'Sports & Outdoors',
    challenge: 'Seasonal fluctuations causing cash flow issues and inconsistent campaign performance.',
    solution: 'Seasonal budget allocation, off-season brand awareness campaigns, and continuous optimization.',
    results: {
      revenue: { before: '$35K', after: '$195K' },
      acos: { before: '40%', after: '18%' },
      roas: { before: '2.2x', after: '7.2x' },
      sales: { before: '280', after: '1,550' },
    },
    image: 'SF',
  },
  {
    title: 'PetPal Products',
    industry: 'Pet Supplies',
    challenge: 'Struggling to differentiate in crowded category with limited brand recognition.',
    solution: 'Niche keyword targeting, product targeting competitors, and Storefront design overhaul.',
    results: {
      revenue: { before: '$28K', after: '$145K' },
      acos: { before: '45%', after: '20%' },
      roas: { before: '2.0x', after: '5.8x' },
      sales: { before: '320', after: '1,650' },
    },
    image: 'PP',
  },
];

const industries = [
  'Health & Wellness',
  'Home & Kitchen',
  'Beauty & Personal Care',
  'Electronics',
  'Sports & Outdoors',
  'Pet Supplies',
  'Fashion',
  'Toys & Games',
];

export default function CaseStudies() {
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
              Case Studies
            </span>
            <h1 className="text-white mb-6">
              Real Results From Real Brands
            </h1>
            <p className="text-lg text-white/70 leading-relaxed">
              See how we've helped brands across various industries achieve remarkable growth on Amazon through strategic PPC management and optimization.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCounter value={10} suffix="M+" label="Revenue Generated" delay={0} />
            <StatCounter value={500} suffix="+" label="Brands Helped" delay={0.1} />
            <StatCounter value={95} suffix="%" label="Client Satisfaction" delay={0.2} />
            <StatCounter value={6} suffix="x" label="Average ROAS" delay={0.3} />
          </div>
        </div>
      </section>

      {/* Industries Banner */}
      <section className="py-8 bg-white border-b border-gray-100">
        <div className="section-container">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span className="text-dark/50 text-sm">Industries we've helped:</span>
            {industries.map((industry, i) => (
              <motion.span
                key={industry}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="px-3 py-1 bg-gray-100 text-dark/70 text-sm rounded-full"
              >
                {industry}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <SectionHeader
            badge="Success Stories"
            title="Transform Your Amazon Business"
            subtitle="Discover how we've helped brands achieve exceptional results."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudies.map((study, i) => (
              <CaseStudyCard key={study.title} {...study} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Case Study */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4">
                Featured Case Study
              </span>
              <h2 className="text-3xl font-bold text-primary mb-4">
                From $300K to $2.4M Annual Revenue
              </h2>
              <p className="text-dark/70 leading-relaxed mb-6">
                Learn how we helped a premium health supplement brand scale from $300K to $2.4M in annual revenue while reducing their ACOS from 38% to just 15%.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold text-primary">8x Revenue Growth</p>
                    <p className="text-sm text-dark/60">Year over year improvement</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
                    <TrendingDown className="w-6 h-6 text-success" />
                  </div>
                  <div>
                    <p className="font-semibold text-primary">60% ACOS Reduction</p>
                    <p className="text-sm text-dark/60">From 38% down to 15%</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <p className="font-semibold text-primary">7.1x ROAS Achieved</p>
                    <p className="text-sm text-dark/60">Up from 2.8x baseline</p>
                  </div>
                </div>
              </div>

              <Button to="/contact">Request Detailed Analysis</Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-primary to-accent/30 rounded-3xl p-8 shadow-premium">
                <div className="flex items-center gap-3 mb-6">
                  <FaAmazon className="w-8 h-8 text-white" />
                  <span className="text-white font-semibold">Amazon Marketplace</span>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/10 rounded-xl p-4">
                      <p className="text-white/60 text-sm">Before</p>
                      <p className="text-2xl font-bold text-white">$25K</p>
                      <p className="text-white/50 text-xs">Monthly Revenue</p>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4">
                      <p className="text-white/60 text-sm">After</p>
                      <p className="text-2xl font-bold text-success">$200K</p>
                      <p className="text-white/50 text-xs">Monthly Revenue</p>
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-xl p-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-white/60 text-sm">Performance Score</span>
                      <span className="text-success font-semibold">Excellent</span>
                    </div>
                    <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '92%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full bg-gradient-to-r from-accent to-secondary rounded-full"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-8">
                    <div className="text-center">
                      <p className="text-3xl font-bold text-white">60%</p>
                      <p className="text-white/60 text-sm">ACOS Drop</p>
                    </div>
                    <div className="w-px h-12 bg-white/20" />
                    <div className="text-center">
                      <p className="text-3xl font-bold text-white">154%</p>
                      <p className="text-white/60 text-sm">ROI Increase</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <Card className="max-w-4xl mx-auto p-8 md:p-12">
            <div className="flex items-center gap-2 mb-6">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
            <blockquote className="text-xl md:text-2xl text-dark/80 leading-relaxed mb-6">
              "Working with Elevexa was transformative for our Amazon business. They took us from struggling with high advertising costs to achieving a sustainable, profitable growth trajectory. Their team's expertise and dedication is unmatched."
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                <span className="text-accent font-bold">SK</span>
              </div>
              <div>
                <p className="font-semibold text-primary">Sarah Kim</p>
                <p className="text-sm text-dark/60">CEO, Vitality Health Supplements</p>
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
            Ready to Achieve Similar Results?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/70 mb-8 max-w-2xl mx-auto"
          >
            Let our team analyze your account and show you exactly how we can help you reach your goals.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Button to="/contact">Book Your Free Audit</Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
