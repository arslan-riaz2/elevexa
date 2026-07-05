import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  Target,
  BarChart3,
  Zap,
  Shield,
  Award,
  Store,
  Settings,
  CheckCircle2,
  ArrowRight,
  Lightbulb,
  PieChart,
  LineChart,
  Activity,
} from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SectionHeader from '../components/ui/SectionHeader';

interface ServiceDetailProps {
  id: string;
  icon: React.ElementType;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  benefits: string[];
  delay?: number;
}

// Service Detail Component
const ServiceDetail = ({
  id,
  icon: Icon,
  title,
  tagline,
  description,
  features,
  benefits,
  delay = 0,
}: ServiceDetailProps) => (
  <motion.div
    id={id}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="grid lg:grid-cols-2 gap-8 lg:gap-16 py-16 border-b border-gray-100 last:border-0 last:pb-0"
  >
    <div>
      <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-6">
        <Icon className="w-8 h-8 text-accent" />
      </div>
      <h3 className="text-2xl md:text-3xl font-bold text-primary mb-3">{title}</h3>
      <p className="text-accent font-medium mb-4">{tagline}</p>
      <p className="text-dark/70 leading-relaxed mb-6">{description}</p>
      <div className="flex flex-wrap gap-2 mb-8">
        {features.map((feature) => (
          <span
            key={feature}
            className="px-3 py-1 bg-accent/10 text-accent text-sm font-medium rounded-full"
          >
            {feature}
          </span>
        ))}
      </div>
      <Button to="/contact">Get Started</Button>
    </div>

    <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl p-8">
      <h4 className="text-lg font-semibold text-primary mb-6">Key Benefits</h4>
      <div className="space-y-4">
        {benefits.map((benefit, i) => (
          <motion.div
            key={benefit}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="flex items-start gap-3"
          >
            <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
            <span className="text-dark/70">{benefit}</span>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 p-6 bg-white rounded-2xl shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <Activity className="w-5 h-5 text-accent" />
          <span className="font-semibold text-primary">Expected Results</span>
        </div>
        <div className="grid grid-cols-2 gap-4 text-center">
          <div className="p-4 bg-accent/5 rounded-xl">
            <p className="text-2xl font-bold text-accent">40%</p>
            <p className="text-sm text-dark/60">Lower ACOS</p>
          </div>
          <div className="p-4 bg-accent/5 rounded-xl">
            <p className="text-2xl font-bold text-accent">2x</p>
            <p className="text-sm text-dark/60">Higher ROAS</p>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

// Service Card for overview
const ServiceCard = ({
  icon: Icon,
  title,
  description,
  href,
  delay = 0,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  href: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
  >
    <Link to={href}>
      <Card className="p-6 group cursor-pointer">
        <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent transition-colors duration-300">
          <Icon className="w-6 h-6 text-accent group-hover:text-white transition-colors duration-300" />
        </div>
        <h4 className="text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors">
          {title}
        </h4>
        <p className="text-dark/60 text-sm">{description}</p>
      </Card>
    </Link>
  </motion.div>
);

const services = [
  {
    id: 'ppc',
    icon: TrendingUp,
    title: 'Amazon PPC Management',
    tagline: 'Maximize Your Ad Performance',
    description:
      'Our expert team manages your Amazon advertising campaigns with precision, using advanced optimization techniques to maximize your return on ad spend. We continuously monitor, test, and optimize your campaigns to ensure every dollar works harder.',
    features: ['Sponsored Products', 'Sponsored Brands', 'Sponsored Display', 'Video Ads'],
    benefits: [
      'Increase sales while maintaining profitability',
      'Reduce wasted ad spend on non-converting keywords',
      'Gain competitive advantage with strategic bidding',
      'Save time with expert campaign management',
      'Access detailed performance reports and insights',
    ],
  },
  {
    id: 'seo',
    icon: Target,
    title: 'Amazon SEO',
    tagline: 'Dominate Organic Rankings',
    description:
      'We help your products rank higher in Amazon search results using advanced keyword research and optimization strategies. Our approach combines data-driven insights with Amazon algorithm expertise to improve your organic visibility.',
    features: ['Keyword Research', 'Title Optimization', 'Backend Keywords', 'Index Improvements'],
    benefits: [
      'Rank higher for high-intent keywords',
      'Increase organic traffic to your listings',
      'Build long-term sustainable visibility',
      'Reduce dependency on paid advertising',
      'Capture more market share in your category',
    ],
  },
  {
    id: 'listing',
    icon: BarChart3,
    title: 'Listing Optimization',
    tagline: 'Convert More Browsers to Buyers',
    description:
      'We transform your product listings into conversion machines with compelling copy, optimized images, and A+ content. Our listings combine persuasive storytelling with conversion best practices to maximize your sales potential.',
    features: ['Copywriting', 'Image Strategy', 'A+ Content', 'Brand Story'],
    benefits: [
      'Significantly improve conversion rates',
      'Stand out from competitors visually',
      'Communicate value more effectively',
      'Build trust with professional presentation',
      'Reduce customer questions and returns',
    ],
  },
  {
    id: 'launch',
    icon: Zap,
    title: 'Product Launch Strategy',
    tagline: 'Launch Products for Success',
    description:
      'We develop and execute comprehensive launch strategies to give your new products the best possible start on Amazon. From pre-launch preparation to post-launch optimization, we guide every step of your journey.',
    features: ['Amazon Vine', 'Launch Sequence', 'Rank Building', 'Review Strategy'],
    benefits: [
      'Generate momentum from day one',
      'Build organic ranking quickly',
      'Establish reviews and social proof',
      'Minimize launch costs and risks',
      'Set foundation for long-term success',
    ],
  },
  {
    id: 'dsp',
    icon: Shield,
    title: 'Amazon DSP',
    tagline: 'Programmatic Advertising at Scale',
    description:
      'Leverage Amazon\'s demand-side platform to reach customers across Amazon and the wider web with programmatic advertising. DSP enables advanced targeting and remarketing strategies unavailable through standard Sponsored Ads.',
    features: ['Audience Targeting', 'Retargeting', 'Custom Audiences', 'Cross-Channel Reach'],
    benefits: [
      'Reach customers across the entire web',
      'Retarget visitors who didn\'t purchase',
      'Build brand awareness at scale',
      'Access exclusive Amazon audience data',
      'Complement your Sponsored Ads strategy',
    ],
  },
  {
    id: 'brand',
    icon: Award,
    title: 'Brand Registry',
    tagline: 'Protect and Enhance Your Brand',
    description:
      'We help you navigate Brand Registry enrollment and maximize its benefits for your business. Brand Registry provides powerful tools to protect your brand and unlock advanced marketing features.',
    features: ['Enrollment Support', 'Brand Protection', 'A+ Content Access', 'Brand Analytics'],
    benefits: [
      'Protect your brand from hijackers',
      'Access powerful marketing tools',
      'Gain detailed brand analytics',
      'Improve customer trust and loyalty',
      'Unlock Storefront and A+ Content',
    ],
  },
  {
    id: 'storefront',
    icon: Store,
    title: 'Amazon Storefront Design',
    tagline: 'Build Your Brand Destination',
    description:
      'We design stunning Amazon Storefronts that showcase your brand and products in the best light. Your Storefront is a powerful brand-building tool that enhances customer trust and drives conversions.',
    features: ['Custom Design', 'Brand Storytelling', 'Product Collections', 'Mobile Optimize'],
    benefits: [
      'Create a professional brand presence',
      'Showcase your full product range',
      'Improve brand recognition',
      'Drive cross-selling opportunities',
      'Build customer loyalty and trust',
    ],
  },
  {
    id: 'account',
    icon: Settings,
    title: 'Account Management',
    tagline: 'Expert Full-Account Support',
    description:
      'Get comprehensive support for your entire Amazon business with our full account management services. From inventory planning to seller health, we handle the details so you can focus on growth.',
    features: ['Health Monitoring', 'Case Resolution', 'Inventory Planning', 'Policy Compliance'],
    benefits: [
      'Prevent account suspensions',
      'Resolve issues quickly',
      'Optimize inventory levels',
      'Stay compliant with policies',
      'Free your time for strategic work',
    ],
  },
];

export default function Services() {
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
              Our Services
            </span>
            <h1 className="text-white mb-6">
              Comprehensive Amazon Growth Solutions
            </h1>
            <p className="text-lg text-white/70 leading-relaxed">
              From PPC to SEO, we offer everything you need to scale your Amazon business profitably. Expert management, proven strategies, real results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <SectionHeader
            badge="What We Offer"
            title="Expert Services for Every Need"
            subtitle="Click on any service to learn more about how we can help your business grow."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((service, i) => (
              <ServiceCard
                key={service.id}
                icon={service.icon}
                title={service.title}
                description={service.tagline}
                href={`#${service.id}`}
                delay={i * 0.05}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <SectionHeader
            badge="Detailed Services"
            title="Everything You Need to Succeed"
            subtitle="Deep dive into our comprehensive suite of Amazon services."
          />

          <div className="space-y-0">
            {services.map((service, i) => (
              <ServiceDetail key={service.id} {...service} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <SectionHeader
            badge="Our Process"
            title="How We Work"
            subtitle="A systematic approach to delivering exceptional results."
          />

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Lightbulb,
                title: 'Discovery',
                description: 'We analyze your current performance, goals, and competitive landscape to develop a custom strategy.',
              },
              {
                icon: PieChart,
                title: 'Execution',
                description: 'Our experts implement your strategy with precision, using proven frameworks and cutting-edge tools.',
              },
              {
                icon: LineChart,
                title: 'Optimization',
                description: 'We continuously monitor, test, and optimize to maximize performance and ROI.',
              },
            ].map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-8 h-8 text-accent" />
                </div>
                <div className="inline-block px-3 py-1 bg-accent text-white text-sm font-semibold rounded-full mb-4">
                  Step {i + 1}
                </div>
                <h4 className="text-xl font-bold text-primary mb-3">{step.title}</h4>
                <p className="text-dark/60">{step.description}</p>
              </motion.div>
            ))}
          </div>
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
            Let's Grow Your Amazon Business
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/70 mb-8 max-w-2xl mx-auto"
          >
            Ready to take your Amazon business to the next level? Let's discuss how we can help.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Button to="/contact">Book Free Audit</Button>
            <Button to="/case-studies" variant="outline" className="border-white/30 text-white hover:bg-white hover:text-primary">
              View Case Studies
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
