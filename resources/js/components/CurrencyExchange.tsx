import { motion } from 'motion/react';
import { Coins, TrendingUp, Shield, Zap } from 'lucide-react';
import { Button } from './ui/button';

export function CurrencyExchange() {
  const majorCurrencies = [
    { code: 'USD', name: 'US Dollar', flag: '🇺🇸' },
    { code: 'EUR', name: 'Euro', flag: '🇪🇺' },
    { code: 'GBP', name: 'British Pound', flag: '🇬🇧' },
    { code: 'JPY', name: 'Japanese Yen', flag: '🇯🇵' },
    { code: 'CNY', name: 'Chinese Yuan', flag: '🇨🇳' },
    { code: 'AUD', name: 'Australian Dollar', flag: '🇦🇺' },
    { code: 'CAD', name: 'Canadian Dollar', flag: '🇨🇦' },
    { code: 'CHF', name: 'Swiss Franc', flag: '🇨🇭' }
  ];

  const regionalCurrencies = [
    { code: 'MYR', name: 'Malaysian Ringgit', flag: '🇲🇾' },
    { code: 'IDR', name: 'Indonesian Rupiah', flag: '🇮🇩' },
    { code: 'THB', name: 'Thai Baht', flag: '🇹🇭' },
    { code: 'PHP', name: 'Philippine Peso', flag: '🇵🇭' },
    { code: 'INR', name: 'Indian Rupee', flag: '🇮🇳' },
    { code: 'TWD', name: 'Taiwan Dollar', flag: '🇹🇼' },
    { code: 'HKD', name: 'Hong Kong Dollar', flag: '🇭🇰' },
    { code: 'KRW', name: 'Korean Won', flag: '🇰🇷' },
    { code: 'VND', name: 'Vietnamese Dong', flag: '🇻🇳' },
    { code: 'BDT', name: 'Bangladeshi Taka', flag: '🇧🇩' },
    { code: 'LKR', name: 'Sri Lankan Rupee', flag: '🇱🇰' },
    { code: 'NPR', name: 'Nepalese Rupee', flag: '🇳🇵' },
    { code: 'PKR', name: 'Pakistani Rupee', flag: '🇵🇰' },
    { code: 'NZD', name: 'New Zealand Dollar', flag: '🇳🇿' }
  ];

  const features = [
    {
      icon: TrendingUp,
      title: 'Top Market Rates',
      description: 'Always get the most competitive exchange rates in the market'
    },
    {
      icon: Shield,
      title: 'No Hidden Charges',
      description: 'Transparent pricing with no surprises—what you see is what you get'
    },
    {
      icon: Zap,
      title: 'Any Amount',
      description: 'Exchange from small to large amounts with the same great rates'
    }
  ];

  return (
    <section className="py-20 px-6 lg:px-8 bg-gradient-to-br from-[#0A0E27] via-[#0D1433] to-[#0A0E27]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-sm mb-6">
            <Coins className="w-4 h-4 text-emerald-400" />
            <span className="text-sm text-emerald-300">Currency Exchange</span>
          </div>
          
          <h2 className="text-5xl lg:text-6xl text-white mb-6">
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Best Rates
            </span>
            {' '}for All Currencies
          </h2>
          
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Exchange major and regional currencies at the most competitive rates. 
            Whether it's a small or large amount, enjoy transparent pricing with zero hidden fees.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-white/[0.08] to-white/[0.03] backdrop-blur-xl border border-white/[0.1] rounded-2xl p-8 hover:border-emerald-500/30 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-4 border border-emerald-500/20">
                <feature.icon className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-xl text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Currencies Section */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Major Currencies */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-white/[0.08] to-white/[0.03] backdrop-blur-xl border border-white/[0.1] rounded-2xl p-8"
          >
            <h3 className="text-2xl text-white mb-6 flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-500/10 rounded-lg flex items-center justify-center border border-emerald-500/20">
                <Coins className="w-5 h-5 text-emerald-400" />
              </div>
              Major Currencies
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {majorCurrencies.map((currency, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-3 p-4 bg-white/[0.03] rounded-xl border border-white/[0.05] hover:bg-white/[0.05] hover:border-emerald-500/20 transition-all duration-300"
                >
                  <span className="text-3xl">{currency.flag}</span>
                  <div>
                    <div className="text-white">{currency.code}</div>
                    <div className="text-sm text-gray-400">{currency.name}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Regional Currencies */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-white/[0.08] to-white/[0.03] backdrop-blur-xl border border-white/[0.1] rounded-2xl p-8"
          >
            <h3 className="text-2xl text-white mb-6 flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-500/10 rounded-lg flex items-center justify-center border border-emerald-500/20">
                <Coins className="w-5 h-5 text-emerald-400" />
              </div>
              Regional Currencies
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {regionalCurrencies.map((currency, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-3 p-4 bg-white/[0.03] rounded-xl border border-white/[0.05] hover:bg-white/[0.05] hover:border-emerald-500/20 transition-all duration-300"
                >
                  <span className="text-3xl">{currency.flag}</span>
                  <div>
                    <div className="text-white">{currency.code}</div>
                    <div className="text-sm text-gray-400">{currency.name}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/20 px-12 py-7 text-lg rounded-xl"
            >
              Check Exchange Rates
            </Button>
            <Button 
              size="lg" 
              className="bg-white/[0.05] hover:bg-white/[0.1] text-white border border-white/[0.1] px-12 py-7 text-lg rounded-xl"
            >
              Visit Our Counter
            </Button>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            All 22+ supported currencies displayed above. Visit us for current rates.
          </p>
        </motion.div>
      </div>
    </section>
  );
}