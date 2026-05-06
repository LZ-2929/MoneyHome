import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

export function DestinationCountries() {
  const countries = [
    { name: 'Singapore', flag: '🇸🇬', volume: 'S$950M', popular: true },
    { name: 'Malaysia', flag: '🇲🇾', volume: 'S$850M', popular: true },
    { name: 'United States', flag: '🇺🇸', volume: 'S$820M', popular: true },
    { name: 'United Kingdom', flag: '🇬🇧', volume: 'S$620M', popular: true },
    { name: 'India', flag: '🇮🇳', volume: 'S$720M', popular: true },
    { name: 'China', flag: '🇨🇳', volume: 'S$680M', popular: true },
    { name: 'Australia', flag: '🇦🇺', volume: 'S$480M', popular: false },
    { name: 'Indonesia', flag: '🇮🇩', volume: 'S$540M', popular: false },
    { name: 'Philippines', flag: '🇵🇭', volume: 'S$450M', popular: false },
    { name: 'Thailand', flag: '🇹🇭', volume: 'S$390M', popular: false },
    { name: 'Vietnam', flag: '🇻🇳', volume: 'S$380M', popular: false },
    { name: 'Hong Kong', flag: '🇭🇰', volume: 'S$420M', popular: false }
  ];

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-purple-950/20 to-slate-950" />
      
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/3 left-1/3 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl sm:text-5xl text-white mb-4">
            Send Money Everywhere
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Transfer to 150+ countries with support for 22+ currencies. Best rates and fastest delivery times.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-12">
          {countries.map((country, index) => (
            <motion.div
              key={country.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="relative group"
            >
              {/* Popular badge */}
              {country.popular && (
                <div className="absolute -top-2 -right-2 z-10 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs px-3 py-1 rounded-full">
                  Popular
                </div>
              )}

              {/* Card */}
              <div className="relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-xl p-5 hover:border-blue-400/30 hover:from-white/10 transition-all duration-300 cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="text-4xl">{country.flag}</div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white mb-1 truncate">
                      {country.name}
                    </h3>
                    <p className="text-sm text-gray-400">
                      {country.volume} sent
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all duration-300" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <Button size="lg" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border-2 border-white/30 hover:border-white/50 text-white shadow-lg hover:shadow-xl transition-all duration-300 px-8">
            View All Countries
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}