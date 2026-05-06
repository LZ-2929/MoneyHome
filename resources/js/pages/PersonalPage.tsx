import { motion } from 'motion/react';
import { Shield, Zap, Globe, DollarSign, ChevronDown, TrendingUp, Lock, Clock } from 'lucide-react';
import { Button } from '../components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import logoImage from '../../imports/Art_1.png';

export function PersonalPage() {
  const benefits = [
    {
      icon: DollarSign,
      title: 'Zero Hidden Fees',
      description: 'What you see is what you pay. No surprise charges, ever.',
      color: 'emerald'
    },
    {
      icon: Zap,
      title: 'Instant Transfers',
      description: 'Send money in seconds, not days. Real-time processing.',
      color: 'emerald'
    },
    {
      icon: TrendingUp,
      title: 'Best Exchange Rates',
      description: 'Get the most competitive rates in the market, updated live.',
      color: 'emerald'
    },
    {
      icon: Shield,
      title: 'Bank-Level Security',
      description: 'Your money is protected with enterprise-grade encryption.',
      color: 'emerald'
    },
    {
      icon: Globe,
      title: '150+ Countries',
      description: 'Send money across 150+ countries with support for 22+ major currencies.',
      color: 'emerald'
    },
    {
      icon: Lock,
      title: 'Fully Licensed',
      description: 'Regulated and compliant with international standards.',
      color: 'emerald'
    }
  ];

  const faqs = [
    {
      question: 'What identification documents are required?',
      answer: 'A valid government‑issued ID is required to comply with anti‑money laundering regulations.'
    },
    {
      question: 'What happens if the recipient details are incorrect?',
      answer: 'Incorrect details may delay or block the transfer. Our support team will help you resolve the issue quickly.'
    },
    {
      question: 'What exchange rate will I get?',
      answer: 'You get the live mid-market rate with a small transparent markup. Our rates are updated every few seconds and are locked in when you confirm your transfer.'
    },
    {
      question: 'What are your fees?',
      answer: 'We believe in transparency. Our fees vary by corridor but are always shown upfront before you confirm your transfer. Many of our routes have zero fees, and we never add hidden charges.'
    },
    {
      question: 'Is my money safe?',
      answer: 'Absolutely. We use bank-level encryption and are fully licensed and regulated. Your funds are safeguarded in segregated accounts, and we comply with international anti-money laundering standards.'
    },
    {
      question: 'How long does a transfer take?',
      answer: 'Most transfers are completed instantly or within minutes. Bank transfers may take 1-3 business days depending on the destination country and bank processing times.'
    },
    {
      question: 'How can I track my transfer?',
      answer: 'You\'ll receive real-time updates via SMS and email at every stage. You can also log into your account to see the current status of all your transfers.'
    },
    {
      question: 'Can I cancel or amend a transfer after sending?',
      answer: 'If the transfer hasn\'t been processed yet, you can request a cancellation or change. Once completed, it cannot be reversed.'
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
              <Clock className="w-4 h-4 text-[#DA291C]" />
              <span className="text-sm text-[#DA291C] font-medium">Personal Remittance</span>
            </div>
            
            <h1 className="text-6xl lg:text-7xl text-black mb-6">
              Send Money Home
              <span className="block text-[#DA291C]">
                Fast & Secure
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
              Transfer money to your loved ones across 150+ countries with the best rates,
              zero hidden fees, and lightning-fast delivery.
            </p>

            <Button 
              size="lg"
              className="bg-[#DA291C] hover:bg-[#8F0202] text-white shadow-lg shadow-[#DA291C]/20 px-12 py-7 text-lg rounded-xl"
            >
              Start Sending Money
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl text-black mb-4 flex items-center justify-center gap-3">
              Why Choose <img src={logoImage} alt="Money Home" className="h-12 inline-block" />?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience the difference with our premium personal remittance service
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white border border-gray-200 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 bg-[#DA291C]/10 rounded-2xl flex items-center justify-center mb-6 border border-[#DA291C]/20">
                  <benefit.icon className="w-7 h-7 text-[#DA291C]" />
                </div>
                <h3 className="text-2xl text-black mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl text-black mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about personal remittance
            </p>
          </motion.div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-white border border-gray-200 rounded-xl px-6 shadow-sm">
                <AccordionTrigger className="text-lg text-black hover:text-[#DA291C] py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
}