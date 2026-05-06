import { motion } from 'motion/react';

export function TrustedBy() {
  const companies = [
    'TechCorp',
    'FinanceHub',
    'GlobalPay',
    'StartupXYZ',
    'MegaBank',
    'Innovate Co'
  ];

  return (
    <section className="relative py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-950" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-gray-400 text-sm uppercase tracking-wider">Trusted by leading companies worldwide</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {companies.map((company, index) => (
            <motion.div
              key={company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex items-center justify-center"
            >
              <div className="text-2xl text-gray-500 hover:text-gray-300 transition-colors duration-300">
                {company}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
