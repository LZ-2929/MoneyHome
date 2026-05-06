import { motion } from 'motion/react';
import { HelpCircle, Search } from 'lucide-react';
import { Input } from '../components/ui/input';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import { Button } from '../components/ui/button';
import { useState } from 'react';

interface FAQPageProps {
  onNavigate?: (page: string) => void;
}

export function FAQPage({ onNavigate }: FAQPageProps) {
  const faqCategories = [
    {
      category: 'Getting Started',
      faqs: [
        {
          question: 'How do I create an account with Money Home?',
          answer: 'Creating an account is simple. Click on "Sign Up" and provide your basic information including your name, email, and phone number. You\'ll need to verify your identity with a valid ID document to comply with regulatory requirements.'
        },
        {
          question: 'What documents do I need to send money?',
          answer: 'You\'ll need a valid government-issued ID (passport, NRIC, or driver\'s license) and proof of address. For business accounts, additional documents like business registration certificates may be required.'
        },
        {
          question: 'Is my money safe with Money Home?',
          answer: 'Yes, your money is completely safe. We are licensed by the Monetary Authority of Singapore (MAS) and follow strict regulatory guidelines. Your funds are held in segregated accounts and protected by advanced security measures.'
        }
      ]
    },
    {
      category: 'Transfers & Payments',
      faqs: [
        {
          question: 'How long does a transfer take?',
          answer: 'Most transfers are completed within minutes to a few hours. Bank transfers typically take 1-2 business days, while cash pickup is usually available within minutes. Exact timing depends on the destination country and payment method.'
        },
        {
          question: 'What are your transfer fees?',
          answer: 'Our fees vary by destination, transfer amount, and payment method. We offer some of the most competitive rates in Singapore. You can see the exact fee and exchange rate before confirming your transfer using our calculator.'
        },
        {
          question: 'What\'s the maximum amount I can send?',
          answer: 'For personal transfers, you can send up to SGD 50,000 per transaction. For higher amounts or business transfers, please contact our team for customized solutions. Limits may vary based on destination and your verification level.'
        },
        {
          question: 'Can I cancel a transfer?',
          answer: 'Yes, you can cancel a transfer before it\'s processed. Once the transfer is sent to the recipient, cancellation is not possible. Contact us immediately if you need to cancel a pending transfer.'
        }
      ]
    },
    {
      category: 'Currency Exchange',
      faqs: [
        {
          question: 'Do you offer currency exchange services?',
          answer: 'Yes! We offer currency exchange for 22+ currencies with competitive rates. You can exchange currency at our City Plaza location or use our online platform for larger transactions.'
        },
        {
          question: 'How are your exchange rates determined?',
          answer: 'Our rates are based on live market rates with a small margin added for our service. We update our rates regularly throughout the day to ensure you get competitive pricing.'
        },
        {
          question: 'Can I lock in an exchange rate?',
          answer: 'Yes, for business clients with forward contracts, we can lock in rates for future transactions. This helps protect your business from currency fluctuations. Contact our business team to learn more.'
        }
      ]
    },
    {
      category: 'Business Services',
      faqs: [
        {
          question: 'Do you offer services for businesses?',
          answer: 'Yes! We offer specialized services for businesses including bulk payments, forward contracts, multi-currency accounts, and dedicated account managers. Visit our Business page or contact admin@moneyhomeexc.com for more information.'
        },
        {
          question: 'What are bulk payment services?',
          answer: 'Our bulk payment service allows you to pay multiple recipients in one transaction. Simply upload a CSV file with payment details, and we\'ll process all payments efficiently. Perfect for payroll and supplier payments.'
        },
        {
          question: 'Do you provide API integration?',
          answer: 'Yes, we offer API integration for businesses that need to automate their payment processes. Our RESTful API supports real-time transfers, rate quotes, and transaction tracking. Contact our business team for API documentation.'
        }
      ]
    }
  ];

  const [searchQuery, setSearchQuery] = useState('');

  const filteredCategories = faqCategories.map(category => ({
    ...category,
    faqs: category.faqs.filter(faq =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.faqs.length > 0);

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
              <HelpCircle className="w-4 h-4 text-[#DA291C]" />
              <span className="text-sm text-[#DA291C] font-medium">Frequently Asked Questions</span>
            </div>

            <h1 className="text-6xl lg:text-7xl text-black mb-6">
              How Can We
              <span className="block text-[#DA291C]">
                Help You?
              </span>
            </h1>

            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
              Find answers to common questions about our services, fees, and processes
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search for answers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 bg-white border-gray-300 text-black placeholder:text-gray-400 rounded-xl"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-20 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto space-y-12">
          {filteredCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
              className="bg-white border border-gray-200 rounded-3xl p-8 shadow-md"
            >
              <h2 className="text-3xl text-black mb-6">{category.category}</h2>

              <Accordion type="single" collapsible className="space-y-4">
                {category.faqs.map((faq, faqIndex) => (
                  <AccordionItem
                    key={faqIndex}
                    value={`item-${categoryIndex}-${faqIndex}`}
                    className="bg-gray-50 border border-gray-200 rounded-xl px-6"
                  >
                    <AccordionTrigger className="text-left text-black hover:text-[#DA291C] py-6">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-700 pb-6 leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white border border-gray-200 rounded-3xl p-12 shadow-xl"
          >
            <h2 className="text-4xl text-black mb-4">Still Have Questions?</h2>
            <p className="text-xl text-gray-700 mb-8">
              Our support team is here to help you with any inquiries
            </p>
            <Button 
              size="lg" 
              className="bg-[#DA291C] hover:bg-[#8F0202] text-white shadow-xl shadow-[#DA291C]/25 px-12 py-7 text-lg rounded-xl"
            >
              Contact Support
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}