import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Clock,
  MessageSquare,
  User,
  Building,
  DollarSign,
} from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SectionHeader from '../components/ui/SectionHeader';

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  monthlyRevenue: string;
  message: string;
}

// Contact Info Card Component
const ContactInfoCard = ({
  icon: Icon,
  title,
  value,
  link,
  delay = 0,
}: {
  icon: React.ElementType;
  title: string;
  value: string;
  link?: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
  >
    <Card className="p-6">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
          <Icon className="w-6 h-6 text-accent" />
        </div>
        <div>
          <h4 className="text-sm text-dark/50 mb-1">{title}</h4>
          {link ? (
            <a href={link} className="text-lg font-semibold text-primary hover:text-accent transition-colors">
              {value}
            </a>
          ) : (
            <p className="text-lg font-semibold text-primary">{value}</p>
          )}
        </div>
      </div>
    </Card>
  </motion.div>
);

// Benefit Item Component
const BenefitItem = ({
  icon: Icon,
  text,
  delay = 0,
}: {
  icon: React.ElementType;
  text: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay }}
    className="flex items-center gap-3"
  >
    <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
      <Icon className="w-4 h-4 text-accent" />
    </div>
    <span className="text-dark/70">{text}</span>
  </motion.div>
);

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log('Form submitted:', data);
    setIsSubmitted(true);
    reset();
  };

  const revenueOptions = [
    'Under $10,000',
    '$10,000 - $25,000',
    '$25,000 - $50,000',
    '$50,000 - $100,000',
    '$100,000+',
  ];

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-md mx-auto p-8"
        >
          <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-success" />
          </div>
          <h2 className="text-2xl font-bold text-primary mb-4">
            Thank You!
          </h2>
          <p className="text-dark/70 mb-8">
            Your message has been received. Our team will review your request and get back to you within 24 hours.
          </p>
          <Button onClick={() => setIsSubmitted(false)} variant="secondary">
            Send Another Message
          </Button>
        </motion.div>
      </div>
    );
  }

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
              Contact Us
            </span>
            <h1 className="text-white mb-6">
              Let's Grow Your Amazon Business Together
            </h1>
            <p className="text-lg text-white/70 leading-relaxed">
              Book a free strategy session and discover how we can help you achieve sustainable growth on Amazon.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left Side - Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="p-8">
                <h3 className="text-2xl font-bold text-primary mb-2">
                  Book Your Free Audit
                </h3>
                <p className="text-dark/60 mb-8">
                  Fill out the form below and our team will get back to you within 24 hours.
                </p>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-primary mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark/40" />
                      <input
                        type="text"
                        {...register('name', { required: 'Name is required' })}
                        placeholder="Your name"
                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                      />
                    </div>
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-primary mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark/40" />
                      <input
                        type="email"
                        {...register('email', {
                          required: 'Email is required',
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: 'Invalid email address',
                          },
                        })}
                        placeholder="your@email.com"
                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                      />
                    </div>
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-primary mb-2">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark/40" />
                      <input
                        type="tel"
                        {...register('phone')}
                        placeholder="+1 (555) 000-0000"
                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                      />
                    </div>
                  </div>

                  {/* Company */}
                  <div>
                    <label className="block text-sm font-medium text-primary mb-2">
                      Company Name
                    </label>
                    <div className="relative">
                      <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark/40" />
                      <input
                        type="text"
                        {...register('company')}
                        placeholder="Your company"
                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                      />
                    </div>
                  </div>

                  {/* Monthly Revenue */}
                  <div>
                    <label className="block text-sm font-medium text-primary mb-2">
                      Monthly Amazon Revenue
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark/40" />
                      <select
                        {...register('monthlyRevenue')}
                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all appearance-none bg-white"
                      >
                        <option value="">Select revenue range</option>
                        {revenueOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-primary mb-2">
                      Message
                    </label>
                    <textarea
                      {...register('message')}
                      rows={4}
                      placeholder="Tell us about your Amazon business goals..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all resize-none"
                    />
                  </div>

                  <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="w-5 h-5" />
                        Book Free Audit
                      </span>
                    )}
                  </Button>
                </form>
              </Card>
            </motion.div>

            {/* Right Side - Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-primary mb-6">
                  Get in Touch
                </h3>
                <div className="space-y-4">
                  <ContactInfoCard
                    icon={User}
                    title="Your Account Manager"
                    value="Muhammad Kashif Nawab"
                    delay={0}
                  />
                  <ContactInfoCard
                    icon={Phone}
                    title="Phone"
                    value="03100060086"
                    link="tel:03100060086"
                    delay={0.1}
                  />
                  <ContactInfoCard
                    icon={Mail}
                    title="Email"
                    value="nawab79000@gmail.com"
                    link="mailto:nawab79000@gmail.com"
                    delay={0.2}
                  />
                  <ContactInfoCard
                    icon={MapPin}
                    title="Location"
                    value="Pakistan"
                    delay={0.3}
                  />
                </div>
              </div>

              {/* Map Placeholder */}
              <Card className="p-0 overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-accent mx-auto mb-3" />
                    <p className="text-dark/60">Map Location</p>
                    <p className="text-sm text-dark/40">Pakistan</p>
                  </div>
                </div>
              </Card>

              {/* Business Hours */}
              <Card className="mt-6 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-5 h-5 text-accent" />
                  <h4 className="font-semibold text-primary">Business Hours</h4>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-dark/60">Monday - Friday</span>
                    <span className="text-dark/80 font-medium">9:00 AM - 6:00 PM PKT</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-dark/60">Saturday</span>
                    <span className="text-dark/80 font-medium">10:00 AM - 4:00 PM PKT</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-dark/60">Sunday</span>
                    <span className="text-dark/40">Closed</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Contact Us Section */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeader
                badge="Why Book a Call"
                title="What You'll Get From Your Free Audit"
                subtitle="A comprehensive analysis of your Amazon business with actionable recommendations."
                centered={false}
              />
              <div className="space-y-4">
                <BenefitItem icon={CheckCircle2} text="Complete account health analysis" delay={0} />
                <BenefitItem icon={CheckCircle2} text="Campaign performance review" delay={0.1} />
                <BenefitItem icon={CheckCircle2} text="Competitor analysis and insights" delay={0.2} />
                <BenefitItem icon={CheckCircle2} text="Custom growth roadmap" delay={0.3} />
                <BenefitItem icon={CheckCircle2} text="No obligation, no pressure" delay={0.4} />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-primary to-accent/30 rounded-3xl p-8"
            >
              <div className="text-center text-white">
                <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-80" />
                <h4 className="text-xl font-bold mb-3">Quick Response Guaranteed</h4>
                <p className="text-white/70 mb-6">
                  Our team responds to all inquiries within 24 hours during business days.
                </p>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-2xl font-bold">24h</p>
                    <p className="text-sm text-white/60">Response Time</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold">95%</p>
                    <p className="text-sm text-white/60">Satisfaction</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold">500+</p>
                    <p className="text-sm text-white/60">Audits Done</p>
                  </div>
                </div>
              </div>
            </motion.div>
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
            Ready to Scale Your Amazon Business?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/70 mb-8 max-w-2xl mx-auto"
          >
            Don't wait. Let's start your journey to Amazon success today.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Button to="#" className="scroll-smooth">
              Book Free Audit Now
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
