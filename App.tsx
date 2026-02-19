```javascript
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import {
  ShoppingCart,
  Package,
  CreditCard,
  ShieldCheck,
  Star,
  ChevronRight,
  Menu,
  X,
  Zap,
  Rocket,
  Users,
  DollarSign,
  Check,
  Info,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from 'lucide-react';

// Utility function for combining Tailwind classes
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Animation variants
const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8 } },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

// Glassmorphism Card Component
const GlassCard = ({ children, className, ...props }) => (
  <motion.div
    className={cn(
      'bg-white/5 backdrop-blur-lg border border-white/10 shadow-lg rounded-xl p-6',
      className
    )}
    {...props}
  >
    {children}
  </motion.div>
);

// Section Wrapper for consistent padding and animation
const SectionWrapper = ({ children, className, ...props }) => (
  <motion.section
    variants={fadeIn}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
    className={cn('py-16 md:py-24 relative z-10', className)}
    {...props}
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {children}
    </div>
  </motion.section>
);

// Mock Data
const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Features', href: '#features' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Pricing', href: '#pricing' },
];

const features = [
  {
    icon: ShoppingCart,
    title: 'Intuitive Shopping',
    description: 'Effortlessly browse, search, and discover products with a user-friendly interface.',
  },
  {
    icon: Package,
    title: 'Robust Product Management',
    description: 'Admins can easily add, edit, and delete products, keeping the catalog fresh.',
  },
  {
    icon: CreditCard,
    title: 'Secure Checkout',
    description: 'Integrated with leading payment gateways for safe and reliable transactions.',
  },
  {
    icon: ShieldCheck,
    title: 'Advanced Order Tracking',
    description: 'Customers can track orders, while admins manage fulfillment with ease.',
  },
  {
    icon: Zap,
    title: 'Blazing Fast Performance',
    description: 'Optimized for speed and responsiveness, ensuring a smooth experience for everyone.',
  },
  {
    icon: Users,
    title: 'Dedicated Admin Panel',
    description: 'Powerful tools for administrators to oversee sales, inventory, and customer data.',
  },
];

const testimonials = [
  {
    quote: "OryMart transformed our online presence. The platform is incredibly intuitive, and the checkout process is seamless. Our customers love it!",
    author: "Sarah Chen",
    title: "CEO, TechGadgets Inc.",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cfdfeeab?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rating: 5,
  },
  {
    quote: "Managing products and orders used to be a headache. With OryMart's admin panel, it's a breeze. Highly recommend for any growing e-commerce business.",
    author: "Michael Lee",
    title: "Operations Manager, FashionForward",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29329?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rating: 5,
  },
  {
    quote: "The secure payment integration gave us peace of mind. Plus, the customer support is top-notch. OryMart is a game-changer!",
    author: "Jessica Kim",
    title: "Founder, Artisan Crafts",
    avatar: "https://images.unsplash.com/photo-1507003211169-e69fe1c5a3bb?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rating: 4,
  },
];

const pricingPlans = [
  {
    name: 'Starter',
    price: '$29',
    period: '/month',
    description: 'Perfect for small businesses and new ventures.',
    features: [
      'Up to 50 Products',
      'Basic Analytics',
      'Standard Support',
      '1 Admin Account',
    ],
    buttonText: 'Get Started',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$79',
    period: '/month',
    description: 'Scale your business with advanced features.',
    features: [
      'Unlimited Products',
      'Advanced Analytics',
      'Priority Support',
      '5 Admin Accounts',
      'Custom Branding',
    ],
    buttonText: 'Go Pro',
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'Tailored solutions for large-scale operations.',
    features: [
      'All Pro Features',
      'Dedicated Account Manager',
      'SLA & Uptime Guarantee',
      'On-Premise Deployment',
    ],
    buttonText: 'Contact Sales',
    highlight: false,
  },
];

// Main App Component
export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 to-black text-gray-50 font-sans antialiased relative overflow-x-hidden">
      {/* Background Gradient Blob (Assumes Tailwind config for 'animate-blob' and 'animation-delay-xxxx') */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob z-0"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000 z-0"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000 z-0"></div>

      {/* Navbar */}
      <motion.nav
        className="sticky top-0 z-50 w-full bg-gray-950/80 backdrop-blur-md border-b border-white/10 py-4"
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <motion.a href="#home" className="flex items-center space-x-2" variants={fadeInUp}>
            <ShoppingCart className="h-8 w-8 text-indigo-500" />
            <span className="text-2xl font-bold text-gray-50">OryMart</span>
          </motion.a>

          <div className="hidden md:flex space-x-8">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                className="text-gray-300 hover:text-indigo-400 transition-colors duration-300 text-lg"
                variants={fadeInUp}
                custom={index}
              >
                {link.name}
              </motion.a>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <motion.button
              className="p-2 rounded-full hover:bg-white/10 transition-colors duration-300"
              variants={fadeInUp}
              custom={navLinks.length}
            >
              <ShoppingCart className="h-6 w-6 text-gray-300" />
            </motion.button>
            <motion.button
              className="p-2 rounded-full hover:bg-white/10 transition-colors duration-300"
              variants={fadeInUp}
              custom={navLinks.length + 1}
            >
              <Users className="h-6 w-6 text-gray-300" />
            </motion.button>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-md text-gray-300 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="md:hidden absolute top-full left-0 w-full bg-gray-900/90 backdrop-blur-md border-b border-white/10 pb-4"
            >
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-indigo-400 hover:bg-white/10 transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                ))}
                <div className="pt-4 border-t border-white/10 flex justify-around">
                  <button className="p-2 rounded-full text-gray-300 hover:bg-white/10 transition-colors duration-300">
                    <ShoppingCart className="h-6 w-6" />
                  </button>
                  <button className="p-2 rounded-full text-gray-300 hover:bg-white/10 transition-colors duration-300">
                    <Users className="h-6 w-6" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Hero Section */}
      <SectionWrapper id="home" className="relative overflow-hidden min-h-[calc(100vh-80px)] flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1556740738-b67654631221?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="E-commerce background"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 to-transparent"></div>
        </div>
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <motion.h1
            className="text-5xl md:text-7xl font-extrabold leading-tight text-gray-50 mb-6 drop-shadow-lg"
            variants={fadeInUp}
          >
            Elevate Your <span className="text-indigo-400">E-commerce</span> Experience with OryMart
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto"
            variants={fadeInUp}
            transition={{ delay: 0.2 }}
          >
            Seamless shopping, secure payments, and effortless management for the modern digital marketplace.
          </motion.p>
          <motion.div
            className="flex justify-center space-x-4"
            variants={fadeInUp}
            transition={{ delay: 0.4 }}
          >
            <motion.a
              href="#features"
              className="px-8 py-4 bg-indigo-600 text-white text-lg font-semibold rounded-full hover:bg-indigo-700 transition-all duration-300 shadow-lg flex items-center group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Shopping
              <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <motion.a
              href="#pricing"
              className="px-8 py-4 bg-gray-800 text-gray-50 text-lg font-semibold rounded-full hover:bg-gray-700 transition-all duration-300 shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Pricing
            </motion.a>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Features Section */}
      <SectionWrapper id="features">
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold text-center text-gray-50 mb-12 drop-shadow-lg"
          variants={fadeInUp}
        >
          Why Choose <span className="text-indigo-400">OryMart</span>?
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {features.map((feature, index) => (
            <GlassCard
              key={index}
              className="text-center flex flex-col items-center"
              variants={fadeInUp}
            >
              <feature.icon className="h-12 w-12 text-indigo-400 mb-4" />
              <h3 className="text-2xl font-bold text-gray-50 mb-2">{feature.title}</h3>
              <p className="text-gray-300">{feature.description}</p>
            </GlassCard>
          ))}
        </motion.div>
      </SectionWrapper>

      {/* Testimonials Section */}
      <SectionWrapper id="testimonials">
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold text-center text-gray-50 mb-12 drop-shadow-lg"
          variants={fadeInUp}
        >
          What Our <span className="text-indigo-400">Users Say</span>
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {testimonials.map((testimonial, index) => (
            <GlassCard key={index} variants={fadeInUp}>
              <div className="flex items-center mb-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.author}
                  className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-indigo-500"
                />
                <div>
                  <p className="font-semibold text-gray-50">{testimonial.author}</p>
                  <p className="text-sm text-gray-400">{testimonial.title}</p>
                </div>
              </div>
              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      'h-5 w-5',
                      i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'
                    )}
                  />
                ))}
              </div>
              <p className="text-gray-300 italic">"{testimonial.quote}"</p>
            </GlassCard>
          ))}
        </motion.div>
      </SectionWrapper>

      {/* Pricing Section */}
      <SectionWrapper id="pricing">
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold text-center text-gray-50 mb-12 drop-shadow-lg"
          variants={fadeInUp}
        >
          Simple & Transparent <span className="text-indigo-400">Pricing</span>
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {pricingPlans.map((plan, index) => (
            <GlassCard
              key={index}
              className={cn(
                'flex flex-col justify-between',
                plan.highlight && 'border-indigo-500 ring-2 ring-indigo-500'
              )}
              variants={fadeInUp}
            >
              <div>
                <h3 className="text-3xl font-bold text-gray-50 mb-2">{plan.name}</h3>
                <p className="text-gray-300 mb-6">{plan.description}</p>
                <p className="text-5xl font-extrabold text-gray-50 mb-6">
                  {plan.price}
                  {plan.period && <span className="text-xl font-medium text-gray-400">{plan.period}</span>}
                </p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-gray-300">
                      <Check className="h-5 w-5 text-indigo-400 mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <motion.button
                className={cn(
                  'w-full py-3 rounded-lg text-lg font-semibold transition-all duration-300 shadow-md',
                  plan.highlight
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                    : 'bg-gray-800 text-gray-50 hover:bg-gray-700'
                )}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {plan.buttonText}
              </motion.button>
            </GlassCard>
          ))}
        </motion.div>
      </SectionWrapper>

      {/* Footer */}
      <motion.footer
        className="bg-gray-950/80 backdrop-blur-md border-t border-white/10 py-12 relative z-10"
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-gray-300">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            <div className="col-span-full md:col-span-1">
              <a href="#home" className="flex items-center space-x-2 mb-4">
                <ShoppingCart className="h-8 w-8 text-indigo-500" />
                <span className="text-2xl font-bold text-gray-50">OryMart</span>
              </a>
              <p className="text-gray-400 text-sm">
                Your ultimate platform for seamless e-commerce.
              </p>
              <div className="flex space-x-4 mt-6">
                <a href="#" className="text-gray-400 hover:text-indigo-400 transition-colors"><Facebook className="h-6 w-6" /></a>
                <a href="#" className="text-gray-400 hover:text-indigo-400 transition-colors"><Twitter className="h-6 w-6" /></a>
                <a href="#" className="text-gray-400 hover:text-indigo-400 transition-colors"><Instagram className="h-6 w-6" /></a>
                <a href="#" className="text-gray-400 hover:text-indigo-400 transition-colors"><Linkedin className="h-6 w-6" /></a>
              </div>
            </div>

            <div>
              <h4 className="text-xl font-semibold text-gray-50 mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="hover:text-indigo-400 transition-colors">
                      {link.name}
                    </a>
                  </li>
                ))}
                <li><a href="#" className="hover:text-indigo-400 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-indigo-400 transition-colors">Support</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-semibold text-gray-50 mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-indigo-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-indigo-400 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-indigo-400 transition-colors">Refund Policy</a></li>
              </ul>
            </div>

            <div className="md:col-span-1 lg:col-span-1">
              <h4 className="text-xl font-semibold text-gray-50 mb-4">Contact Us</h4>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <Mail className="h-5 w-5 text-indigo-400 mr-3" />
                  <a href="mailto:info@orymart.com" className="hover:text-indigo-400 transition-colors">info@orymart.com</a>
                </li>
                <li className="flex items-center">
                  <Phone className="h-5 w-5 text-indigo-400 mr-3" />
                  <a href="tel:+1234567890" className="hover:text-indigo-400 transition-colors">+1 (234) 567-890</a>
                </li>
                <li className="flex items-start">
                  <MapPin className="h-5 w-5 text-indigo-400 mr-3 mt-1 flex-shrink-0" />
                  <span>123 E-commerce Lane, Suite 400, Digital City, DC 90210</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 mt-10 pt-8 text-center text-sm text-gray-500">
            &copy; {new Date().getFullYear()} OryMart. All rights reserved.
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
```