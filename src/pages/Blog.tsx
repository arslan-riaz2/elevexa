import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Search,
  Calendar,
  Clock,
  ArrowRight,
  Tag,
  User,
} from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SectionHeader from '../components/ui/SectionHeader';

// Blog Post Card Component
const BlogCard = ({
  title,
  excerpt,
  category,
  author,
  date,
  readTime,
  featured = false,
  delay = 0,
}: {
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  featured?: boolean;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className={featured ? 'lg:col-span-2' : ''}
  >
    <Card className="overflow-hidden h-full group">
      <div className={`aspect-video bg-gradient-to-br from-accent/20 to-secondary/20 flex items-center justify-center ${featured ? 'md:aspect-[21/9]' : ''}`}>
        <span className="text-accent/40 text-4xl font-bold">Blog</span>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <span className="px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full">
            {category}
          </span>
          <span className="flex items-center gap-1 text-dark/40 text-xs">
            <Clock className="w-3 h-3" />
            {readTime}
          </span>
        </div>
        <h3 className={`${featured ? 'text-2xl' : 'text-lg'} font-bold text-primary mb-3 group-hover:text-accent transition-colors line-clamp-2`}>
          {title}
        </h3>
        <p className="text-dark/60 text-sm mb-4 line-clamp-2">{excerpt}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-dark/50">
            <Calendar className="w-4 h-4" />
            {date}
          </div>
          <Link
            to="#"
            className="text-accent font-semibold text-sm inline-flex items-center hover:gap-2 transition-all"
          >
            Read More <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
      </div>
    </Card>
  </motion.div>
);

// Category Pill Component
const CategoryPill = ({
  name,
  count,
  isActive,
  onClick,
}: {
  name: string;
  count: number;
  isActive: boolean;
  onClick: () => void;
}) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
      isActive
        ? 'bg-accent text-white'
        : 'bg-gray-100 text-dark/70 hover:bg-gray-200'
    }`}
  >
    {name} <span className={`ml-1 ${isActive ? 'text-white/80' : 'text-dark/40'}`}>({count})</span>
  </button>
);

const blogPosts = [
  {
    title: '10 Proven Strategies to Lower Your Amazon ACOS in 2024',
    excerpt: 'Discover actionable strategies that have helped our clients reduce ACOS by up to 60% while maintaining or increasing sales volume.',
    category: 'PPC Strategy',
    author: 'Sarah Johnson',
    date: 'Jan 15, 2024',
    readTime: '8 min read',
    featured: true,
  },
  {
    title: 'The Complete Guide to Amazon A+ Content in 2024',
    excerpt: 'Learn how to create compelling A+ content that converts browsers into buyers and boosts your brand presence.',
    category: 'Listing Optimization',
    author: 'Michael Chen',
    date: 'Jan 12, 2024',
    readTime: '6 min read',
  },
  {
    title: 'How to Launch a New Product Successfully on Amazon',
    excerpt: 'A step-by-step guide to launching products that gain traction from day one and establish sustainable growth.',
    category: 'Product Launch',
    author: 'Emily Williams',
    date: 'Jan 10, 2024',
    readTime: '7 min read',
  },
  {
    title: 'Understanding Amazon\'s A9 Algorithm: What Sellers Need to Know',
    excerpt: 'Deep dive into Amazon\'s search algorithm and learn how to optimize your listings for better organic rankings.',
    category: 'Amazon SEO',
    author: 'Michael Chen',
    date: 'Jan 8, 2024',
    readTime: '10 min read',
  },
  {
    title: 'Amazon DSP: Everything You Need to Get Started',
    excerpt: 'Learn how Amazon Demand-Side Platform works and how to leverage it for advanced targeting and retargeting.',
    category: 'DSP Advertising',
    author: 'Sarah Johnson',
    date: 'Jan 5, 2024',
    readTime: '9 min read',
  },
  {
    title: 'Keyword Research Strategies That Drive Amazon Sales',
    excerpt: 'Master keyword research to identify high-intent search terms that bring ready-to-buy customers to your listings.',
    category: 'Amazon SEO',
    author: 'Michael Chen',
    date: 'Jan 3, 2024',
    readTime: '7 min read',
  },
  {
    title: 'Brand Registry: Why It\'s Essential for Amazon Sellers',
    excerpt: 'Discover the benefits of Brand Registry and how it can protect your business and unlock powerful marketing tools.',
    category: 'Brand Building',
    author: 'Emily Williams',
    date: 'Jan 1, 2024',
    readTime: '5 min read',
  },
  {
    title: 'Mastering Sponsored Brands for Maximum Brand Awareness',
    excerpt: 'Learn how to create effective Sponsored Brands campaigns that build brand recognition and drive sales.',
    category: 'PPC Strategy',
    author: 'Sarah Johnson',
    date: 'Dec 28, 2023',
    readTime: '6 min read',
  },
  {
    title: 'How to Optimize Your Amazon Storefront for Conversions',
    excerpt: 'Design tips and best practices for creating an Amazon Storefront that showcases your brand and converts visitors.',
    category: 'Listing Optimization',
    author: 'Emily Williams',
    date: 'Dec 25, 2023',
    readTime: '8 min read',
  },
];

const categories = [
  { name: 'All Posts', count: 24 },
  { name: 'PPC Strategy', count: 8 },
  { name: 'Amazon SEO', count: 5 },
  { name: 'Listing Optimization', count: 4 },
  { name: 'Product Launch', count: 3 },
  { name: 'DSP Advertising', count: 2 },
  { name: 'Brand Building', count: 2 },
];

const popularPosts = [
  '10 Proven Strategies to Lower Your Amazon ACOS',
  'Complete Guide to Amazon A+ Content',
  'Amazon A9 Algorithm Deep Dive',
  'Keyword Research Masterclass',
  'Brand Registry Benefits Guide',
];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All Posts');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory =
      activeCategory === 'All Posts' || post.category === activeCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredPost = filteredPosts.find((post) => post.featured);
  const regularPosts = filteredPosts.filter((post) => !post.featured);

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
              Our Blog
            </span>
            <h1 className="text-white mb-6">
              Amazon Growth Insights & Strategies
            </h1>
            <p className="text-lg text-white/70 leading-relaxed">
              Expert tips, industry insights, and proven strategies to help you scale your Amazon business profitably.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search & Filter Section */}
      <section className="py-8 bg-white border-b border-gray-100">
        <div className="section-container">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark/40" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <CategoryPill
                  key={cat.name}
                  name={cat.name}
                  count={cat.count}
                  isActive={activeCategory === cat.name}
                  onClick={() => setActiveCategory(cat.name)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="section-padding bg-background">
        <div className="section-container">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-dark/60 mb-4">No posts found matching your criteria.</p>
              <Button
                onClick={() => {
                  setActiveCategory('All Posts');
                  setSearchQuery('');
                }}
                variant="secondary"
              >
                Clear Filters
              </Button>
            </div>
          ) : (
            <>
              {/* Featured Post */}
              {featuredPost && (
                <div className="mb-12">
                  <BlogCard {...featuredPost} delay={0} />
                </div>
              )}

              {/* Regular Posts Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {regularPosts.map((post, i) => (
                  <BlogCard key={post.title} {...post} delay={i * 0.05} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Sidebar Content */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Popular Posts */}
            <div>
              <h3 className="text-lg font-bold text-primary mb-6">Popular Posts</h3>
              <div className="space-y-4">
                {popularPosts.map((post, i) => (
                  <motion.div
                    key={post}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.1 }}
                  >
                    <Link
                      to="#"
                      className="flex items-start gap-3 group hover:bg-gray-50 p-2 rounded-lg transition-colors"
                    >
                      <span className="text-2xl font-bold text-accent/30">0{i + 1}</span>
                      <span className="text-sm text-dark/70 group-hover:text-accent transition-colors">
                        {post}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div>
              <h3 className="text-lg font-bold text-primary mb-6">Categories</h3>
              <div className="flex flex-wrap gap-2">
                {categories.slice(1).map((cat) => (
                  <Link
                    key={cat.name}
                    to="#"
                    className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 rounded-full text-sm text-dark/70 hover:bg-accent hover:text-white transition-colors"
                  >
                    <Tag className="w-3 h-3" />
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="lg:col-span-2">
              <Card className="p-8 bg-gradient-to-br from-primary to-accent/30 h-full">
                <h3 className="text-lg font-bold text-white mb-3">
                  Get Amazon Growth Tips
                </h3>
                <p className="text-white/70 mb-6">
                  Subscribe to our newsletter for weekly insights and strategies delivered to your inbox.
                </p>
                <form className="flex gap-3">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-white/50"
                  />
                  <Button className="bg-white text-accent hover:bg-white/90">Subscribe</Button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <SectionHeader
            badge="Free Resources"
            title="Tools & Templates for Amazon Sellers"
            subtitle="Download free resources to help you optimize your Amazon business."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'ACOS Calculator', description: 'Calculate your true advertising costs' },
              { title: 'Keyword Tracker', description: 'Track your keyword rankings' },
              { title: 'Profit Calculator', description: 'Analyze your profit margins' },
              { title: 'Launch Checklist', description: 'Product launch preparation guide' },
            ].map((resource, i) => (
              <motion.div
                key={resource.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
              >
                <Card className="p-6 text-center group cursor-pointer">
                  <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent transition-colors">
                    <span className="text-2xl group-hover:text-white transition-colors">📊</span>
                  </div>
                  <h4 className="font-semibold text-primary mb-2">{resource.title}</h4>
                  <p className="text-sm text-dark/60">{resource.description}</p>
                </Card>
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
            Want Personalized Amazon Growth Strategies?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/70 mb-8 max-w-2xl mx-auto"
          >
            Get expert help tailored to your specific Amazon business needs. Book a free consultation with our team.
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
