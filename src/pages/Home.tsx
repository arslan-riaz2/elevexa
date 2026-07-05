import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  Target,
  BarChart3,
  Zap,
  Shield,
  Award,
  ArrowRight,
  CheckCircle2,
  Play,
} from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import { FaStar, FaAmazon, FaChartLine, FaUsers } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SectionHeader from '../components/ui/SectionHeader';
import useCountUp from '../hooks/useCountUp';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

// Trust Badges Component
const TrustBadge = ({ icon: Icon, text }: { icon: React.ElementType; text: string }) => (
  <div className="flex items-center gap-2 text-white/90">
    <Icon className="w-5 h-5 text-accent" />
    <span className="text-sm font-medium">{text}</span>
  </div>
);

// Animated Counter Component
const StatCounter = ({
  value,
  suffix = '',
  prefix = '',
  label,
  delay = 0,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  delay?: number;
}) => {
  const { ref, value: displayValue } = useCountUp({
    end: value,
    duration: 2000,
    delay,
    suffix,
    prefix,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="text-center"
    >
      <span
        ref={ref}
        className="block text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-2"
      >
        {displayValue}
      </span>
      <span className="text-dark/60 text-lg">{label}</span>
    </motion.div>
  );
};

// Service Card Component
const ServiceCard = ({
  icon: Icon,
  title,
  description,
  delay = 0,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
  >
    <Card className="p-8 h-full group">
      <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
        <Icon className="w-7 h-7 text-accent group-hover:text-white transition-colors duration-300" />
      </div>
      <h3 className="text-xl font-bold text-primary mb-3">{title}</h3>
      <p className="text-dark/60 mb-4 leading-relaxed">{description}</p>
      <Link
        to="/services"
        className="inline-flex items-center text-accent font-semibold hover:gap-2 transition-all"
      >
        Learn More <ArrowRight className="w-4 h-4 ml-1" />
      </Link>
    </Card>
  </motion.div>
);

// Why Choose Us Item
const WhyChooseItem = ({
  icon: Icon,
  title,
  description,
  delay = 0,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, x: -30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="flex gap-4 items-start"
  >
    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
      <Icon className="w-6 h-6 text-accent" />
    </div>
    <div>
      <h4 className="text-lg font-semibold text-primary mb-1">{title}</h4>
      <p className="text-dark/60">{description}</p>
    </div>
  </motion.div>
);

// Process Step Component
const ProcessStep = ({
  step,
  title,
  description,
  delay = 0,
}: {
  step: string;
  title: string;
  description: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="relative"
  >
    <div className="bg-white rounded-2xl shadow-card p-6 relative z-10">
      <span className="inline-block px-3 py-1 bg-accent text-white text-sm font-semibold rounded-lg mb-4">
        Step {step}
      </span>
      <h4 className="text-lg font-bold text-primary mb-2">{title}</h4>
      <p className="text-dark/60">{description}</p>
    </div>
    {step !== '4' && (
      <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-accent/30" />
    )}
  </motion.div>
);

// Case Study Card Component
const CaseStudyCard = ({
  title,
  industry,
  before,
  after,
  delay = 0,
}: {
  title: string;
  industry: string;
  before: { revenue: string; acos: string; roas: string };
  after: { revenue: string; acos: string; roas: string };
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
  >
    <Card className="overflow-hidden">
      <div className="p-6 border-b border-gray-100">
        <span className="text-sm text-accent font-semibold">{industry}</span>
        <h4 className="text-xl font-bold text-primary mt-1">{title}</h4>
      </div>
      <div className="grid grid-cols-2 gap-4 p-6">
        <div className="space-y-3">
          <span className="text-sm text-dark/50 font-medium uppercase">Before</span>
          <div className="space-y-2">
            <div>
              <span className="text-xs text-dark/40">Revenue</span>
              <p className="text-lg font-bold text-dark/70">{before.revenue}</p>
            </div>
            <div>
              <span className="text-xs text-dark/40">ACOS</span>
              <p className="text-lg font-bold text-dark/70">{before.acos}</p>
            </div>
            <div>
              <span className="text-xs text-dark/40">ROAS</span>
              <p className="text-lg font-bold text-dark/70">{before.roas}</p>
            </div>
          </div>
        </div>
        <div className="space-y-3">
          <span className="text-sm text-success font-medium uppercase">After</span>
          <div className="space-y-2">
            <div>
              <span className="text-xs text-dark/40">Revenue</span>
              <p className="text-lg font-bold text-success">{after.revenue}</p>
            </div>
            <div>
              <span className="text-xs text-dark/40">ACOS</span>
              <p className="text-lg font-bold text-success">{after.acos}</p>
            </div>
            <div>
              <span className="text-xs text-dark/40">ROAS</span>
              <p className="text-lg font-bold text-success">{after.roas}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="p-6 pt-0">
        <Link to="/case-studies" className="btn-secondary w-full text-center">
          View Full Case Study
        </Link>
      </div>
    </Card>
  </motion.div>
);

// Testimonial Card Component
const TestimonialCard = ({
  quote,
  author,
  role,
  company,
  delay = 0,
}: {
  quote: string;
  author: string;
  role: string;
  company: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="bg-white rounded-2xl p-8 shadow-card"
  >
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <FaStar key={i} className="w-5 h-5 text-yellow-400" />
      ))}
    </div>
    <p className="text-dark/70 text-lg mb-6 leading-relaxed">"{quote}"</p>
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-secondary flex items-center justify-center text-white font-bold">
        {author.charAt(0)}
      </div>
      <div>
        <p className="font-semibold text-primary">{author}</p>
        <p className="text-sm text-dark/50">{role}, {company}</p>
      </div>
    </div>
  </motion.div>
);

// Industry Card Component
const IndustryCard = ({
  title,
  image,
  delay = 0,
}: {
  title: string;
  image: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
  >
    <Card className="relative overflow-hidden group cursor-pointer">
      <div className="aspect-[4/3] bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
        <span className="text-6xl opacity-20 group-hover:opacity-30 transition-opacity">{image}</span>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
        <h4 className="text-white font-semibold">{title}</h4>
      </div>
    </Card>
  </motion.div>
);

// Blog Card Component
const BlogCard = ({
  category,
  title,
  excerpt,
  delay = 0,
}: {
  category: string;
  title: string;
  excerpt: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
  >
    <Card className="overflow-hidden group">
      <div className="aspect-[16/9] bg-gradient-to-br from-accent/20 to-secondary/20 flex items-center justify-center">
        <span className="text-accent/40 text-4xl font-bold">Blog</span>
      </div>
      <div className="p-6">
        <span className="text-sm text-accent font-semibold">{category}</span>
        <h4 className="text-lg font-bold text-primary mt-2 mb-3 group-hover:text-accent transition-colors">
          {title}
        </h4>
        <p className="text-dark/60 text-sm mb-4 line-clamp-2">{excerpt}</p>
        <Link to="/blog" className="text-accent font-semibold text-sm inline-flex items-center hover:gap-2 transition-all">
          Read More <ArrowRight className="w-4 h-4 ml-1" />
        </Link>
      </div>
    </Card>
  </motion.div>
);

const services = [
  { icon: TrendingUp, title: 'Amazon PPC Management', description: 'Data-driven campaign optimization to maximize ROI and scale your business profitably.' },
  { icon: Target, title: 'Amazon SEO', description: 'Advanced keyword research and optimization to improve visibility and organic rankings.' },
  { icon: BarChart3, title: 'Listing Optimization', description: 'Converting product listings with compelling copy, images, and A+ content.' },
  { icon: Zap, title: 'Product Launch Strategy', description: 'Strategic launch plans to generate momentum and establish your product quickly.' },
  { icon: Shield, title: 'Amazon DSP', description: 'Programmatic advertising to reach customers across Amazon and beyond.' },
  { icon: Award, title: 'Brand Registry', description: 'Protect and enhance your brand with Amazon Brand Registry support.' },
];

const whyChooseItems = [
  { icon: BarChart3, title: 'Data-Driven Decisions', description: 'Every decision backed by data, not guesses.' },
  { icon: FaUsers, title: 'Dedicated Account Management', description: 'A dedicated expert for your account.' },
  { icon: Target, title: 'Transparent Reporting', description: 'Clear, honest reporting on performance.' },
  { icon: TrendingUp, title: 'Advanced PPC Optimization', description: 'Cutting-edge techniques for best results.' },
  { icon: FaChartLine, title: 'Long-Term Growth Strategy', description: 'Sustainable growth, not quick fixes.' },
  { icon: Zap, title: 'Custom Scaling Roadmaps', description: 'Tailored plans for your unique goals.' },
];

const processSteps = [
  { step: '1', title: 'Free Account Audit', description: 'We analyze your current performance and identify opportunities.' },
  { step: '2', title: 'Strategy Development', description: 'Custom strategies tailored to your goals and market.' },
  { step: '3', title: 'Campaign Optimization', description: 'Continuous optimization for maximum performance.' },
  { step: '4', title: 'Scaling & Reporting', description: 'Scale success with transparent reporting.' },
];

const caseStudies = [
  {
    title: 'Health Supplement Brand',
    industry: 'Health & Wellness',
    before: { revenue: '$30,000', acos: '34%', roas: '2.8x' },
    after: { revenue: '$180,000', acos: '17%', roas: '7.1x' },
  },
  {
    title: 'Kitchen Gadgets Brand',
    industry: 'Home & Kitchen',
    before: { revenue: '$45,000', acos: '42%', roas: '2.1x' },
    after: { revenue: '$220,000', acos: '19%', roas: '6.8x' },
  },
  {
    title: 'Beauty Care Brand',
    industry: 'Beauty & Personal Care',
    before: { revenue: '$25,000', acos: '38%', roas: '2.5x' },
    after: { revenue: '$165,000', acos: '15%', roas: '8.2x' },
  },
];

const industries = [
  { title: 'Private Label Brands', image: '📦' },
  { title: 'Wholesale', image: '🏢' },
  { title: 'Retail Arbitrage', image: '🛒' },
  { title: 'Supplements', image: '💊' },
  { title: 'Beauty', image: '💄' },
  { title: 'Home & Kitchen', image: '🏠' },
  { title: 'Fashion', image: '👗' },
  { title: 'Electronics', image: '📱' },
];

const testimonials = [
  {
    quote: 'Elevexa transformed our Amazon business. Our ROAS increased by 250% in just 3 months, and they continue to find new ways to optimize our campaigns.',
    author: 'Sarah Johnson',
    role: 'CEO',
    company: 'Vitality Supplements',
  },
  {
    quote: 'Working with Elevexa was the best decision we made. They reduced our ACOS from 35% to 18% while scaling our revenue 4x.',
    author: 'Michael Chen',
    role: 'Founder',
    company: 'KitchenPro',
  },
  {
    quote: 'The team at Elevexa truly understands Amazon advertising. Their strategic approach helped us launch 5 new products successfully.',
    author: 'Amanda Williams',
    role: 'Marketing Director',
    company: 'BeautyEssence',
  },
];

const blogPosts = [
  {
    category: 'PPC Strategy',
    title: '10 Ways to Lower Your Amazon ACOS in 2024',
    excerpt: 'Discover proven strategies to optimize your Amazon advertising spend and improve profitability.',
  },
  {
    category: 'Listing Optimization',
    title: 'The Ultimate Guide to Amazon A+ Content',
    excerpt: 'Learn how to create compelling A+ content that converts browsers into buyers.',
  },
  {
    category: 'Product Launch',
    title: 'How to Launch a New Product on Amazon',
    excerpt: 'A step-by-step guide to successfully launching your product on Amazon.',
  },
];

const trustedBrands = [
  'BrandOne', 'SkyCommerce', 'Pro Sellers', 'MarketMasters', 'ScaleBrands', 'NextGen Retail',
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-primary via-primary to-primary/95 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-accent/5 rounded-full blur-2xl animate-pulse-slow" />
        </div>

        <div className="section-container relative z-10 py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Content */}
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-white mb-6 leading-tight"
              >
                Scale Your Amazon Business With{' '}
                <span className="bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">
                  Data-Driven PPC
                </span>{' '}
                That Maximizes Profit, Not Just Sales.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-lg text-white/70 mb-8 leading-relaxed max-w-xl"
              >
                Elevexa helps Amazon brands increase revenue while reducing wasted ad spend using proven PPC strategies. Join hundreds of brands scaling profitably with our expert management.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex flex-wrap gap-4 mb-10"
              >
                <Button to="/contact">Book Free Audit</Button>
                <Button to="/case-studies" variant="outline" className="border-white/30 text-white hover:bg-white hover:text-primary">
                  View Case Studies
                </Button>
              </motion.div>

              {/* Trust Badges */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap gap-6"
              >
                <TrustBadge icon={FaAmazon} text="Amazon Marketplace Experts" />
                <TrustBadge icon={BarChart3} text="Data-Driven Strategy" />
                <TrustBadge icon={Target} text="Transparent Reporting" />
                <TrustBadge icon={TrendingUp} text="Results-Focused" />
              </motion.div>
            </div>

            {/* Right Content - Dashboard Mockup */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/20 shadow-premium">
                {/* Dashboard Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <span className="text-white/50 text-sm">Analytics Dashboard</span>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-white/5 rounded-xl p-4">
                    <span className="text-white/50 text-xs">Total Revenue</span>
                    <p className="text-2xl font-bold text-white">$1.2M</p>
                    <span className="text-success text-sm">↑ 45%</span>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4">
                    <span className="text-white/50 text-xs">ACOS</span>
                    <p className="text-2xl font-bold text-white">18%</p>
                    <span className="text-success text-sm">↓ 12%</span>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4">
                    <span className="text-white/50 text-xs">ROAS</span>
                    <p className="text-2xl font-bold text-white">6.8x</p>
                    <span className="text-success text-sm">↑ 2.1x</span>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4">
                    <span className="text-white/50 text-xs">CTR</span>
                    <p className="text-2xl font-bold text-white">4.2%</p>
                    <span className="text-success text-sm">↑ 1.8%</span>
                  </div>
                </div>

                {/* Chart Placeholder */}
                <div className="bg-white/5 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-white/70 text-sm">Revenue Trend</span>
                    <span className="text-white/50 text-xs">Last 6 months</span>
                  </div>
                  <div className="h-32 flex items-end gap-2">
                    {[40, 55, 45, 70, 65, 85].map((height, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${height}%` }}
                        transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
                        className="flex-1 bg-gradient-to-t from-accent to-secondary rounded-t-lg"
                      />
                    ))}
                  </div>
                </div>

                {/* Campaign Cards */}
                <div className="grid grid-cols-3 gap-3 mt-4">
                  <div className="bg-white/5 rounded-lg p-3 text-center">
                    <FaAmazon className="w-6 h-6 text-accent mx-auto mb-2" />
                    <span className="text-white/70 text-xs">Sponsored</span>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3 text-center">
                    <TrendingUp className="w-6 h-6 text-secondary mx-auto mb-2" />
                    <span className="text-white/70 text-xs">Display</span>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3 text-center">
                    <Play className="w-6 h-6 text-cta mx-auto mb-2" />
                    <span className="text-white/70 text-xs">Video</span>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-premium"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-success" />
                  </div>
                  <div>
                    <span className="text-xs text-dark/50">Campaign Status</span>
                    <p className="font-semibold text-primary">Optimizing</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trusted Brands Section */}
      <section className="py-16 bg-white">
        <div className="section-container">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-dark/50 mb-8"
          >
            Trusted by Growing Amazon Brands
          </motion.p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {trustedBrands.map((brand, i) => (
              <motion.div
                key={brand}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="text-2xl font-bold text-gray-300 hover:text-gray-400 transition-colors cursor-default"
              >
                {brand}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            <StatCounter value={10} suffix="M+" prefix="$" label="Amazon Revenue Managed" delay={0} />
            <StatCounter value={500} suffix="+" label="Campaigns Optimized" delay={0.1} />
            <StatCounter value={95} suffix="%" label="Client Retention" delay={0.2} />
            <StatCounter value={6} suffix="X" label="Average ROAS" delay={0.3} />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <SectionHeader
            badge="Our Services"
            title="Comprehensive Amazon Growth Solutions"
            subtitle="Everything you need to scale your Amazon business profitably, all under one roof."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={service.title} {...service} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <SectionHeader
                badge="Why Elevexa"
                title="Partner With Experts Who Deliver Results"
                subtitle="We combine cutting-edge technology with expert human insight to maximize your Amazon success."
                centered={false}
              />
              <div className="space-y-6">
                {whyChooseItems.map((item, i) => (
                  <WhyChooseItem key={item.title} {...item} delay={i * 0.1} />
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-primary to-primary/90 rounded-3xl p-8 shadow-premium">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white/10 rounded-2xl p-6 text-center">
                    <span className="text-4xl font-bold text-white">6x</span>
                    <p className="text-white/70 mt-2">Average ROAS</p>
                  </div>
                  <div className="bg-white/10 rounded-2xl p-6 text-center">
                    <span className="text-4xl font-bold text-white">50%</span>
                    <p className="text-white/70 mt-2">ACOS Reduction</p>
                  </div>
                  <div className="bg-white/10 rounded-2xl p-6 text-center">
                    <span className="text-4xl font-bold text-white">3x</span>
                    <p className="text-white/70 mt-2">Revenue Growth</p>
                  </div>
                  <div className="bg-white/10 rounded-2xl p-6 text-center">
                    <span className="text-4xl font-bold text-white">95%</span>
                    <p className="text-white/70 mt-2">Client Retention</p>
                  </div>
                </div>
                <div className="mt-6 p-6 bg-white/5 rounded-2xl">
                  <div className="flex items-center gap-3 mb-3">
                    <FaAmazon className="w-6 h-6 text-accent" />
                    <span className="text-white font-semibold">Amazon Partner</span>
                  </div>
                  <p className="text-white/60 text-sm">
                    Certified Amazon advertising experts with proven track records of success.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <SectionHeader
            badge="Our Process"
            title="A Proven Path to Amazon Success"
            subtitle="Our systematic approach ensures consistent, measurable results for every client."
          />

          <div className="grid md:grid-cols-4 gap-6">
            {processSteps.map((step, i) => (
              <ProcessStep key={step.step} {...step} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <SectionHeader
            badge="Case Studies"
            title="Real Results From Real Brands"
            subtitle="See how we've helped brands like yours achieve remarkable growth."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudies.map((study, i) => (
              <CaseStudyCard key={study.title} {...study} delay={i * 0.1} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button to="/case-studies">View All Case Studies</Button>
          </motion.div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <SectionHeader
            badge="Industries"
            title="Expertise Across Multiple Categories"
            subtitle="We've helped brands succeed in diverse Amazon categories."
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {industries.map((industry, i) => (
              <IndustryCard key={industry.title} {...industry} delay={i * 0.05} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <SectionHeader
            badge="Testimonials"
            title="What Our Clients Say"
            subtitle="Hear from brands who have experienced the Elevexa difference."
          />

          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-12"
          >
            {testimonials.map((testimonial, i) => (
              <SwiperSlide key={i}>
                <TestimonialCard {...testimonial} delay={i * 0.1} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <SectionHeader
            badge="Latest Articles"
            title="Insights to Grow Your Business"
            subtitle="Expert tips and strategies from our Amazon specialists."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post, i) => (
              <BlogCard key={post.title} {...post} delay={i * 0.1} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button to="/blog" variant="secondary">View All Articles</Button>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section-padding bg-gradient-to-br from-primary via-primary to-accent/20">
        <div className="section-container text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white mb-6"
          >
            Ready to Scale Your Amazon Brand?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/70 mb-8 max-w-2xl mx-auto"
          >
            Book a free strategy session and discover how we can help you achieve sustainable growth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Button to="/contact" size="lg">Book Your Free Audit</Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
