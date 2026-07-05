import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Target,
  Eye,
  Heart,
  Award,
  Users,
  TrendingUp,
  Lightbulb,
  Shield,
  CheckCircle2,
} from 'lucide-react';
import { FaAmazon, FaLinkedin, FaFacebook, FaInstagram, FaXTwitter } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SectionHeader from '../components/ui/SectionHeader';
import useCountUp from '../hooks/useCountUp';

// Team Member Component
const TeamMember = ({
  name,
  role,
  bio,
  image,
  email,
  phone,
  delay = 0,
}: {
  name: string;
  role: string;
  bio: string;
  image: string;
  email?: string;
  phone?: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
  >
    <Card className="overflow-hidden group">
      <div className="aspect-square bg-gradient-to-br from-primary to-accent/30 flex items-center justify-center">
        <span className="text-6xl text-white/30 font-bold">{image}</span>
      </div>
      <div className="p-6">
        <h4 className="text-lg font-bold text-primary">{name}</h4>
        <p className="text-accent text-sm font-medium mb-3">{role}</p>
        <p className="text-dark/60 text-sm mb-4">{bio}</p>
        <div className="space-y-2 mb-4">
          {email && (
            <a href={`mailto:${email}`} className="flex items-center gap-2 text-sm text-dark/60 hover:text-accent transition-colors">
              <Mail className="w-4 h-4" />
              {email}
            </a>
          )}
          {phone && (
            <a href={`tel:${phone}`} className="flex items-center gap-2 text-sm text-dark/60 hover:text-accent transition-colors">
              <Phone className="w-4 h-4" />
              {phone}
            </a>
          )}
        </div>
        <div className="flex gap-3">
          <a href="#" className="text-dark/40 hover:text-accent transition-colors">
            <FaLinkedin className="w-4 h-4" />
          </a>
        </div>
      </div>
    </Card>
  </motion.div>
);

// Value Card Component
const ValueCard = ({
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
    className="text-center"
  >
    <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
      <Icon className="w-8 h-8 text-accent" />
    </div>
    <h4 className="text-lg font-bold text-primary mb-2">{title}</h4>
    <p className="text-dark/60">{description}</p>
  </motion.div>
);

// Achievement Card Component
const AchievementCard = ({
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
        className="block text-3xl md:text-4xl font-bold text-accent mb-1"
      >
        {displayValue}
      </span>
      <span className="text-dark/60">{label}</span>
    </motion.div>
  );
};

const teamMembers = [
  {
    name: 'Muhammad Kashif Nawab',
    role: 'Founder & CEO',
    bio: 'Leading Amazon growth strategist with 8+ years of experience in e-commerce.',
    image: 'MK',
  },
  {
    name: 'Arslan Riaz',
    role: 'Head of PPC Strategy',
    bio: 'Amazon PPC specialist with expertise in campaign optimization, keyword research, bid management, and scaling profitable Amazon brands through data-driven advertising strategies.',
    image: 'AR',
    email: 'arslanriaz857@gmail.com',
    phone: '03166530577',
  },
];

const values = [
  { icon: Target, title: 'Results-Driven', description: 'We measure success by your growth metrics, not vanity numbers.' },
  { icon: Shield, title: 'Transparency', description: 'Every decision and strategy is communicated clearly to you.' },
  { icon: Users, title: 'Partnership', description: 'We work alongside you as an extension of your team.' },
  { icon: Lightbulb, title: 'Innovation', description: 'Constantly testing and implementing new strategies.' },
];

const milestones = [
  { year: '2018', title: 'Founded in Pakistan', description: 'Started with a vision to help Amazon sellers scale profitably.' },
  { year: '2019', title: 'First Major Client Success', description: 'Achieved 3x ROAS for our first enterprise client.' },
  { year: '2020', title: 'Team Expansion', description: 'Grew to 10+ Amazon advertising specialists.' },
  { year: '2021', title: '$10M Revenue Managed', description: 'Milestone reached for client revenue under management.' },
  { year: '2022', title: 'Global Reach', description: 'Expanded to serve clients in 15+ countries.' },
  { year: '2024', title: 'Industry Recognition', description: 'Recognized as a top Amazon advertising agency.' },
];

export default function About() {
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
              About Elevexa
            </span>
            <h1 className="text-white mb-6">
              Your Trusted Partner for Amazon Growth
            </h1>
            <p className="text-lg text-white/70 leading-relaxed">
              We're a team of Amazon experts passionate about helping brands achieve sustainable growth through data-driven strategies and expert campaign management.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission and Vision Section */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-accent/10 to-secondary/10 rounded-3xl p-8 md:p-10"
            >
              <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Our Mission</h3>
              <p className="text-dark/70 leading-relaxed">
                To empower Amazon brands with the tools, strategies, and expertise they need to achieve profitable growth and long-term success in the marketplace. We believe every seller deserves access to world-class advertising management, regardless of their size.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-secondary/10 to-accent/10 rounded-3xl p-8 md:p-10"
            >
              <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Our Vision</h3>
              <p className="text-dark/70 leading-relaxed">
                To become the most trusted Amazon growth partner for brands worldwide, known for delivering exceptional results through innovation, transparency, and unwavering commitment to our clients' success. We aim to set the standard for excellence in Amazon advertising.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <AchievementCard value={500} suffix="+" label="Clients Served" delay={0} />
            <AchievementCard value={10} suffix="M+" label="Revenue Managed" delay={0.1} />
            <AchievementCard value={95} suffix="%" label="Client Retention" delay={0.2} />
            <AchievementCard value={50} suffix="+" label="Team Members" delay={0.3} />
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeader
                badge="Our Story"
                title="From Passion to Purpose"
                subtitle="A journey of helping brands succeed on Amazon"
                centered={false}
              />
              <div className="space-y-4 text-dark/70 leading-relaxed">
                <p>
                  Elevexa was founded in 2018 by a team of Amazon sellers who experienced firsthand the challenges of managing profitable PPC campaigns. We saw too many brands wasting money on ineffective advertising strategies.
                </p>
                <p>
                  What started as a small team of three in Pakistan has grown into a global agency serving hundreds of brands across multiple countries and Amazon marketplaces worldwide.
                </p>
                <p>
                  Today, we're proud to have helped our clients achieve over $10M in revenue while maintaining exceptional client retention rates. Our success comes from our unwavering commitment to results, transparency, and partnership.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-white rounded-3xl shadow-premium p-8 space-y-6">
                {milestones.slice(0, 4).map((milestone, i) => (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="w-16 text-accent font-bold">{milestone.year}</div>
                    <div className="flex-1">
                      <h5 className="font-semibold text-primary">{milestone.title}</h5>
                      <p className="text-sm text-dark/60">{milestone.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <SectionHeader
            badge="Our Values"
            title="What We Stand For"
            subtitle="The principles that guide everything we do."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <ValueCard key={value.title} {...value} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <SectionHeader
            badge="Our Team"
            title="Meet the Experts Behind Elevexa"
            subtitle="A passionate team of Amazon specialists dedicated to your success."
          />

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {teamMembers.map((member, i) => (
              <TeamMember key={member.name} {...member} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <div className="bg-gradient-to-br from-primary to-accent/30 rounded-3xl p-8 md:p-10">
                <div className="space-y-6">
                  {[
                    'Certified Amazon advertising experts',
                    'Data-driven optimization approach',
                    'Dedicated account managers',
                    'Transparent communication',
                    'Proven track record of success',
                    'Custom strategies for every client',
                  ].map((item, i) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" />
                      <span className="text-white">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <SectionHeader
                badge="Why Work With Us"
                title="A Partner You Can Trust"
                subtitle="We go beyond typical agency work to become an extension of your team."
                centered={false}
              />
              <p className="text-dark/70 leading-relaxed mb-6">
                When you work with Elevexa, you're not just getting campaign management. You're getting a strategic partner invested in your long-term success. Our team brings together expertise from multiple disciplines to create comprehensive growth strategies.
              </p>
              <p className="text-dark/70 leading-relaxed mb-8">
                We believe in building lasting relationships with our clients, understanding their unique challenges, and delivering results that matter.
              </p>
              <Button to="/contact">Start Your Journey</Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-accent to-secondary">
        <div className="section-container text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white mb-6"
          >
            Ready to Accelerate Your Amazon Growth?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/80 mb-8 max-w-2xl mx-auto"
          >
            Join hundreds of brands who trust Elevexa to scale their Amazon business profitably.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Button to="/contact" variant="primary" className="bg-white text-accent hover:bg-white/90">
              Book Free Consultation
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
