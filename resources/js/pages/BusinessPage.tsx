import { motion } from 'motion/react';
import { TrendingUp, Users, Building2, Zap, Globe, Shield, ArrowRight, Factory, Ship, UserCheck, Mail, MessageCircle, FileSpreadsheet, Calendar, Plug, BarChart3, Handshake, Gem } from 'lucide-react';
import { Button } from '../components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import logoImage from '../../imports/Art_1.png';

interface BusinessPageProps {
  onNavigate?: (page: string) => void;
}

export function BusinessPage({ onNavigate }: BusinessPageProps) {
  const fxAdvantages = [
    {
      icon: TrendingUp,
      title: 'Competitive FX Rates',
      description: 'Benefit from strong, market-aligned exchange rates that help your business reduce costs on every transaction.',
      stat: '0.5%'
    },
    {
      icon: Zap,
      title: 'Instant Real-Time Rate Lock',
      description: 'Secure favorable rates the moment you need them and protect your business from market volatility with immediate rate confirmation.',
      stat: 'Instant'
    },
    {
      icon: Shield,
      title: 'Forward Contract Protection',
      description: 'Manage currency risk confidently by locking in future exchange rates for enhanced stability and predictable financial planning.',
      stat: '12mo'
    },
    {
      icon: Globe,
      title: 'Global Multi-Currency Support',
      description: 'Trade effortlessly across a wide range of currencies with seamless conversion and settlement, enabling smooth international operations.',
      stat: '22+'
    }
  ];

  const bulkFeatures = [
    {
      title: 'Batch Payments',
      description: 'Upload CSV files and pay hundreds of recipients in one go. Save hours of manual work.',
      icon: FileSpreadsheet
    },
    {
      title: 'Scheduled Transfers',
      description: 'Set up recurring payments for salaries, vendor payments, and regular transfers.',
      icon: Calendar
    },
    {
      title: 'API Integration',
      description: 'Integrate our payment API directly into your ERP or accounting system.',
      icon: Plug
    },
    {
      title: 'Precisely tailored reports',
      description: 'Access detailed transaction reports and analytics for reconciliation.',
      icon: BarChart3
    },
    {
      title: 'Priority Processing',
      description: 'Bulk transfers receive priority processing for faster delivery.',
      icon: Zap
    }
  ];

  const industries = [
    {
      icon: Factory,
      name: 'Manufacturing',
      description: 'Pay suppliers across borders with competitive rates and fast settlement',
      useCases: ['Supplier Payments', 'Import/Export', 'Raw Materials']
    },
    {
      icon: Building2,
      name: 'E-Commerce',
      description: 'Manage international sales, marketplace payouts, and vendor payments',
      useCases: ['Marketplace Payouts', 'Vendor Payments', 'Refunds']
    },
    {
      icon: UserCheck,
      name: 'Maids Agencies',
      description: 'Streamline remittance services for domestic workers with secure, reliable cross-border transfers. Our platform ensures timely salary disbursements and competitive exchange rates that your clients and their families can trust.',
      useCases: ['Salary Remittances', 'Agency Settlements', 'Family Support']
    },
    {
      icon: Ship,
      name: 'Marine Industries',
      description: 'Navigate global maritime operations with confidence through specialized payment solutions for crew salaries, port fees, and supplier settlements. We understand the unique demands of the maritime sector and deliver fast, compliant international transfers.',
      useCases: ['Crew Salaries', 'Port Fees', 'Supplier Payments']
    },
    {
      icon: Users,
      name: 'BPO & Outsourcing',
      description: 'Pay remote teams, freelancers, and contractors globally',
      useCases: ['Payroll', 'Contractor Payments', 'Bonuses']
    }
  ];

  const faqs = [
    {
      question: 'What reporting tools are available for businesses?',
      answer: 'You\'ll have access to detailed transaction reports, downloadable statements, and analytics dashboards.'
    },
    {
      question: 'What industries or sectors do you specialize in serving?',
      answer: 'We work with a wide range of industries, including retail, logistics, finance, and professional services.'
    },
    {
      question: 'How do you handle large‑value transactions securely?',
      answer: 'We use multi‑layer authentication, encrypted channels, and compliance checks to safeguard high‑value transfers.'
    },
    {
      question: 'How do you ensure compliance with financial regulations?',
      answer: 'We adhere to strict KYC and AML policies, and all transactions meet international regulatory standards.'
    },
    {
      question: 'Do you provide dedicated account managers for corporate clients?',
      answer: 'Larger business accounts are assigned a dedicated manager to ensure personalized support.'
    },
    {
      question: 'Do you offer special rates for bulk or recurring transfers?',
      answer: 'Yes. Businesses benefit from discounted rates and tailored packages for high‑volume or regular transfers.'
    },
    {
      question: 'Can multiple team members access the same business account?',
      answer: 'Yes. You can set up role‑based access so different team members have the right permissions.'
    },
    {
      question: 'Can I set up automated payments for suppliers or employees?',
      answer: 'Yes. Our platform supports scheduled and automated payments to streamline your operations.'
    },
    {
      question: 'Can I integrate your services with my company\'s accounting system?',
      answer: 'We provide API and reporting tools that integrate smoothly with most accounting and ERP platforms.'
    },
    {
      question: 'Are there limits on daily or monthly transfers for businesses?',
      answer: 'Limits are flexible and can be adjusted based on your business profile and compliance requirements.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#DA291C]/10 border border-[#DA291C]/20 backdrop-blur-sm mb-8">
              <Building2 className="w-4 h-4 text-[#DA291C]" />
              <span className="text-sm text-[#DA291C] font-medium">Business Remittance</span>
            </div>

            <h1 className="text-6xl lg:text-7xl text-black mb-6">
              Global Payments for
              <span className="block text-[#DA291C]">
                Growing Businesses
              </span>
            </h1>

            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
              Streamline international payments with competitive FX rates, bulk transfers,
              and dedicated support built for businesses.
            </p>

            <Button 
              size="lg"
              className="bg-[#DA291C] hover:bg-[#8F0202] text-white shadow-lg shadow-[#DA291C]/20 px-12 py-7 text-lg rounded-xl"
            >
              Get Started for Business
            </Button>
          </motion.div>
        </div>
      </section>

      {/* FX Advantages Section */}
      <section className="py-20 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl text-black mb-4">Foreign Exchange Advantages</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Access institutional-grade FX services designed to maximize your savings
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {fxAdvantages.map((advantage, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white border border-gray-200 rounded-2xl p-8 text-center hover:border-[#DA291C]/30 transition-all shadow-md"
              >
                <div className="w-16 h-16 bg-[#DA291C]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-[#DA291C]/20">
                  <advantage.icon className="w-8 h-8 text-[#DA291C]" />
                </div>
                <h3 className="text-xl text-black mb-4">{advantage.title}</h3>
                <p className="text-gray-600 text-sm">{advantage.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl text-black mb-4">Industries We Serve</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tailored solutions for diverse business sectors
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white border border-gray-200 rounded-2xl p-8 hover:border-[#DA291C]/30 transition-all shadow-md"
              >
                <div className="w-14 h-14 bg-[#DA291C]/10 rounded-2xl flex items-center justify-center mb-6 border border-[#DA291C]/20">
                  <industry.icon className="w-7 h-7 text-[#DA291C]" />
                </div>
                <h3 className="text-2xl text-black mb-3">{industry.name}</h3>
                <p className="text-gray-600 mb-4">{industry.description}</p>
                <div className="space-y-2">
                  {industry.useCases.map((useCase, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#DA291C]" />
                      <span className="text-sm text-gray-700">{useCase}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner With Us Section */}
      <section className="py-20 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative bg-white border border-gray-200 rounded-3xl p-16 text-center overflow-hidden shadow-xl"
          >
            {/* Accent decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#DA291C]/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#DA291C]/3 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#DA291C]/10 border border-[#DA291C]/20 backdrop-blur-sm mb-8">
                <span className="text-sm text-[#DA291C] font-medium">Premium Partnership</span>
              </div>

              <h2 className="text-5xl lg:text-6xl text-black mb-6">
                Partner With
                <span className="block">
                  <img src={logoImage} alt="Money Home" className="h-16 mx-auto mt-4" />
                </span>
              </h2>
              
              <p className="text-2xl text-gray-700 mb-12 max-w-2xl mx-auto">
                Work with us to deliver trusted, high-class financial solutions together.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  size="lg"
                  onClick={() => {
                    onNavigate?.('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-[#DA291C] hover:bg-[#8F0202] text-white shadow-xl shadow-[#DA291C]/25 px-12 py-7 text-lg rounded-xl"
                >
                  <UserCheck className="mr-3 w-5 h-5" />
                  Join Us Now!
                </Button>
              </div>

              <div className="mt-12 grid md:grid-cols-3 gap-6">
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                  <div className="w-16 h-16 bg-[#DA291C]/10 rounded-2xl flex items-center justify-center mb-4 border border-[#DA291C]/20">
                    <Handshake className="w-8 h-8 text-[#DA291C]" />
                  </div>
                  <h4 className="text-lg text-black mb-2">Trusted Network</h4>
                  <p className="text-sm text-gray-600">Join our growing network of partners</p>
                </div>
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                  <div className="w-16 h-16 bg-[#DA291C]/10 rounded-2xl flex items-center justify-center mb-4 border border-[#DA291C]/20">
                    <Gem className="w-8 h-8 text-[#DA291C]" />
                  </div>
                  <h4 className="text-lg text-black mb-2">Premium Support</h4>
                  <p className="text-sm text-gray-600">Dedicated partnership management</p>
                </div>
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                  <div className="w-16 h-16 bg-[#DA291C]/10 rounded-2xl flex items-center justify-center mb-4 border border-[#DA291C]/20">
                    <TrendingUp className="w-8 h-8 text-[#DA291C]" />
                  </div>
                  <h4 className="text-lg text-black mb-2">Growth Together</h4>
                  <p className="text-sm text-gray-600">Scale your business with us</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}