import { motion } from 'motion/react';
import { Clock, DollarSign, Headphones, Network, Store, BadgeCheck } from 'lucide-react';

const features = [
  {
    icon: Clock,
    title: 'Worked With Our Partner for 20+ Years',
    description: 'Building on over two decades of trusted partnership and expertise, now expanding our services to new countries with the same commitment to excellence.',
  },
  {
    icon: DollarSign,
    title: 'Transparent & Clear Rates',
    description: 'No complicated pricing. No hidden fees. Just straightforward exchange and remittance values.',
  },
  {
    icon: Headphones,
    title: 'High-Tech, Yet Human',
    description: 'Smart digital tools supported by real people who care about your transactions.',
  },
  {
    icon: Network,
    title: 'One Ecosystem for Everyone',
    description: 'Personal → Corporate → Agents. All connected in one powerful platform.',
  },
  {
    icon: Store,
    title: 'Walk-In + Online Convenience',
    description: 'Visit us in store or use our digital platform — your choice.',
  },
  {
    icon: BadgeCheck,
    title: 'Secure & Compliant',
    description: 'Regulated in Singapore and committed to responsible financial operations.',
  },
];

export function WhyChoose() {
  return (
    <section className="relative py-32 overflow-hidden bg-gray-50">
      {/* Subtle Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,123,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,123,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
      
      {/* Soft Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#DA291C]/5 rounded-full blur-[150px]" />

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
            Why Choose Us
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the reasons behind our success and why we're the best choice for your financial needs.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white backdrop-blur-xl border border-gray-200 rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#DA291C]/10 rounded-xl flex items-center justify-center flex-shrink-0 border border-[#DA291C]/20">
                    <Icon className="w-6 h-6 text-[#DA291C]" />
                  </div>
                  <div>
                    <h3 className="text-xl text-black mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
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
