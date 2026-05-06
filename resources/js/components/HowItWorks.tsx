import { motion } from 'motion/react';
import { UserPlus, ShieldCheck, Send, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: UserPlus,
    number: '01',
    title: 'Walk-in / WhatsApp us',
    description: 'Reach out to us directly to begin',
  },
  {
    icon: ShieldCheck,
    number: '02',
    title: 'Provide your details for KYC',
    description: 'Submit your information for quick verification',
  },
  {
    icon: Send,
    number: '03',
    title: 'Share recipient & amount',
    description: 'Tell us who you\'re sending to and how much',
  },
  {
    icon: CheckCircle,
    number: '04',
    title: 'Send instantly',
    description: 'Funds delivered securely and without delay',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-32 overflow-hidden bg-white">
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,123,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,123,255,0.02)_1px,transparent_1px)] bg-[size:80px_80px] opacity-30" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl lg:text-6xl text-black mb-6">
            How It <span className="text-[#DA291C]">Works</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get started with Money Home in just four simple steps
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative group"
              >
                {/* Connecting Line (Desktop) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-20 left-[60%] w-full h-[2px] bg-gradient-to-r from-[#DA291C]/30 to-transparent" />
                )}

                {/* Card */}
                <div className="relative">
                  <div className="absolute -inset-[2px] bg-gradient-to-br from-[#DA291C]/20 to-transparent rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative bg-white border border-gray-200 rounded-3xl p-8 hover:shadow-xl transition-all duration-500">
                    {/* Step Number Badge */}
                    <div className="absolute -top-4 -right-4 w-12 h-12 rounded-xl bg-[#DA291C] flex items-center justify-center shadow-xl shadow-[#DA291C]/30 text-white font-bold">
                      {step.number}
                    </div>

                    {/* Icon */}
                    <div className="mb-6">
                      <div className="w-16 h-16 rounded-2xl bg-[#DA291C]/10 border border-[#DA291C]/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-8 h-8 text-[#DA291C]" />
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-2xl text-black mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
